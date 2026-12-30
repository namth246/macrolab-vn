import { MACRO_AXES, POLICY_REGIMES, TRANSMISSION_VARIABLES } from '../data/macroFrameworkData';
import { requestAiFeedback } from './aiAdvisorClient';
import { createBlankDraft, SEASON_PROFILES } from './scoringEngine';
import type {
  AiConfig,
  EconomicSeason,
  MacroAxis,
  MacroIndicator as PulseIndicator,
  WorkbenchDraft,
} from '../types/macro';
import type {
  MacroAxisId,
  MacroThesisRecord,
  PolicyRegimeId,
} from '../types/macroFramework';
import type {
  FetchedArticle,
  NewsAnalysisResult,
  NewsHorizon,
  NewsImportance,
  NewsSentiment,
  NewsTransmissionItem,
} from '../types/newsAnalyzer';

export interface FetchNewsResponse {
  ok: boolean;
  article?: FetchedArticle;
  provider?: string;
  error?: string;
  blocked?: boolean;
}

export interface SearchNewsResponse {
  ok: boolean;
  missingKey?: boolean;
  provider: string;
  message?: string;
  results: FetchedArticle[];
}

export async function searchMacroNewsViaApi(
  query: string,
  topic: 'all' | 'vn' | 'fed' = 'all',
  limit = 6
): Promise<SearchNewsResponse> {
  try {
    const params = new URLSearchParams({
      q: query.trim(),
      topic,
      limit: String(limit),
    });
    const res = await fetch(`/api/search-news?${params.toString()}`);
    const contentType = res.headers.get('content-type') ?? '';
    if (!contentType.includes('application/json')) {
      return {
        ok: false,
        missingKey: true,
        provider: 'exa',
        message:
          'Môi trường Vite dev cục bộ chưa chạy Vercel API (/api/search-news). Hãy deploy Vercel hoặc chọn các bài tin nổi bật đã đồng bộ sẵn bên dưới.',
        results: [],
      };
    }
    const payload = (await res.json()) as Partial<SearchNewsResponse>;
    return {
      ok: Boolean(payload.ok),
      missingKey: Boolean(payload.missingKey),
      provider: payload.provider || 'exa',
      message: payload.message,
      results: Array.isArray(payload.results) ? payload.results : [],
    };
  } catch (err) {
    return {
      ok: false,
      provider: 'exa',
      message: `Không gọi được API tìm tin: ${
        err instanceof Error ? err.message : 'lỗi mạng'
      }.`,
      results: [],
    };
  }
}

export async function fetchArticleViaApi(url: string): Promise<FetchNewsResponse> {
  try {
    const res = await fetch(`/api/fetch-news?url=${encodeURIComponent(url.trim())}`);
    const contentType = res.headers.get('content-type') ?? '';
    if (!contentType.includes('application/json')) {
      return {
        ok: false,
        blocked: true,
        error:
          'Không gọi được API đọc báo tự động (môi trường local dev không chạy Vercel API). Hãy dán nội dung bài viết vào chế độ "Dán nội dung thủ công" hoặc chạy trên bản Vercel.',
      };
    }
    const payload = (await res.json()) as Partial<FetchedArticle> & {
      provider?: string;
      error?: string;
      blocked?: boolean;
    };
    if (!res.ok || payload.error) {
      return {
        ok: false,
        blocked: Boolean(payload.blocked),
        error:
          payload.error ||
          `Không thể tải nội dung từ đường dẫn (HTTP ${res.status}).`,
      };
    }
    return {
      ok: true,
      provider: payload.provider,
      article: {
        url: payload.url || url.trim(),
        title: payload.title || 'Bài viết vĩ mô',
        source: payload.source || 'Nguồn web',
        publishedAt: payload.publishedAt || '',
        description: payload.description || '',
        content: payload.content || '',
        wordCount: payload.wordCount ?? 0,
      },
    };
  } catch (err) {
    return {
      ok: false,
      blocked: true,
      error: `Không kết nối được tới dịch vụ tải bài báo: ${
        err instanceof Error ? err.message : 'lỗi mạng'
      }. Hãy dán văn bản trực tiếp vào ô thủ công.`,
    };
  }
}

function normalizeForMatch(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

function hasAny(normText: string, keywords: string[]): boolean {
  return keywords.some((kw) => normText.includes(kw));
}

function extractKeyMetrics(rawText: string): string[] {
  const matches = new Set<string>();
  const patterns = [
    /\b\d{1,3}(?:[.,]\d{1,2})?\s*%(?:\s*(?:yoy|qoq|ytd|\/nam|nam))?/gi,
    /\b(?:dxy|pmi)\s*(?:dat|o muc|vuot|len|giam|quanh|la|:)?\s*\d{2,3}(?:[.,]\d{1,2})?/gi,
    /\b2[3-7][.,]\d{3}\s*(?:vnd|dong|vnd\/usd)?/gi,
    /\b\d{1,4}(?:[.,]\d{1,2})?\s*(?:ty usd|ty do|nghin ty|diem co ban|bps|thang nhap khau)/gi,
  ];

  for (const regex of patterns) {
    let m: RegExpExecArray | null;
    while ((m = regex.exec(rawText)) !== null) {
      const cleaned = m[0].replace(/\s+/g, ' ').trim();
      if (cleaned.length >= 2) {
        matches.add(cleaned);
      }
      if (matches.size >= 8) break;
    }
    if (matches.size >= 8) break;
  }

  return Array.from(matches);
}

function addUnique(target: string[], items: string[]) {
  for (const item of items) {
    if (item && !target.includes(item)) {
      target.push(item);
    }
  }
}

export function analyzeNewsLocally(
  article: FetchedArticle,
  currentIndicators?: PulseIndicator[]
): NewsAnalysisResult {
  const fullText = `${article.title}\n${article.description}\n${article.content}`.trim();
  const norm = normalizeForMatch(fullText);

  const axesImpacted: MacroAxisId[] = [];
  const indicatorIdsImpacted: string[] = [];
  const redFlagsTriggered: string[] = [];
  const transmissionIds: string[] = [];
  const transmissionDetails: NewsTransmissionItem[] = [];
  const prioritySectors: string[] = [];
  const selectiveSectors: string[] = [];
  const cautiousSectors: string[] = [];

  let positiveScore = 0;
  let negativeScore = 0;
  let adShift: -1 | 0 | 1 = 0;
  let srasShift: -1 | 0 | 1 = 0;
  let lrasShift: -1 | 0 | 1 = 0;

  // --- Signal detection ---
  const isHawkishWord = hasAny(norm, [
    'dieu hau',
    'hawkish',
    'cao lau hon',
    'higher for longer',
    'higher interest rates',
    'somewhat higher rates',
    'tighter monetary policy',
    'more restrictive',
    'rate hike',
    'another hike',
    'raise rates',
    'raise the central bank',
    'tang lai suat',
    'nang lai suat',
    'that chat',
    'hut rong',
    'tin phieu',
    'tri hoan ha lai suat',
    'can trong voi lo trinh ha',
    'ap sat 5%',
    'vuot 5%',
    'cang thang',
  ]);
  const isDovishWord = hasAny(norm, [
    'cat giam lai suat',
    'ha lai suat',
    'noi long',
    'bom rong',
    'kich thich',
    'giam thue',
    'giam vat',
    'ha nhiet',
    'suy yeu cua dxy',
    'dxy giam',
  ]);

  // 1. Axis 1: External (Fed, DXY, US10Y, Tariff)
  const hitFed = hasAny(norm, ['fed', 'fomc', 'dot plot', 'cuc du tru lien bang', 'federal reserve']);
  const hitDxy = hasAny(norm, ['dxy', 'chi so dong usd', 'dong usd manh', 'dong bac xanh']);
  const hitUs10y = hasAny(norm, ['us10y', 'loi suat trai phieu chinh phu my', 'loi suat tpcp my', 'treasury 10']);
  const hitTariff = hasAny(norm, ['thue quan', 'tariff', 'thue doi ung', 'thuong chien', 'xuat xu hang hoa']);

  if (hitFed || hitDxy || hitUs10y || hitTariff) {
    addUnique(axesImpacted, ['external']);
  }
  if (hitFed) {
    addUnique(indicatorIdsImpacted, ['ext-fed']);
    if (isHawkishWord && !isDovishWord) {
      negativeScore += 2;
      addUnique(redFlagsTriggered, ['Fed duy trì lập trường diều hâu / lãi suất USD cao lâu hơn']);
      addUnique(transmissionIds, ['tr-us10y-fed-hawkish']);
      transmissionDetails.push({
        channelLabel: 'Định giá P/E & Dòng vốn ngoại',
        detail: 'Lãi suất USD neo cao làm thu hẹp phần bù rủi ro cổ phiếu (ERP) và kích thích khối ngoại bán ròng nhóm vốn hóa lớn.',
      });
      if (
        hasAny(norm, ['inflation', 'lam phat', 'demand shock', 'overheating']) &&
        (/3[.,]\d\s*%/.test(norm) || hasAny(norm, ['above the fed', '2% target', 'vuot muc tieu']))
      ) {
        negativeScore += 1;
        addUnique(redFlagsTriggered, ['Lạm phát Mỹ duy trì cao vượt mục tiêu 2%, gia tăng rủi ro thắt chặt tiếp']);
      }
      addUnique(cautiousSectors, ['Chứng khoán', 'Vốn hóa lớn có tỷ lệ sở hữu ngoại cao']);
      addUnique(prioritySectors, ['Nhóm phòng thủ cổ tức tiền mặt cao']);
    } else if (isDovishWord) {
      positiveScore += 2;
      adShift = 1;
      transmissionDetails.push({
        channelLabel: 'Định giá P/E & Dòng vốn ngoại',
        detail: 'Kỳ vọng Fed nới lỏng giúp hạ nhiệt lợi suất toàn cầu, giảm áp lực rút vốn ngoại và hỗ trợ mở rộng P/E.',
      });
      addUnique(prioritySectors, ['Chứng khoán', 'Ngân hàng', 'Vốn hóa lớn đầu ngành']);
    }
  }
  if (hitDxy) {
    addUnique(indicatorIdsImpacted, ['ext-dxy']);
    const dxyHigh =
      /10[4-9](?:[.,]\d+)?|11\d(?:[.,]\d+)?/.test(norm) ||
      hasAny(norm, ['dxy tang', 'dxy bat tang', 'dxy vuot', 'usd tang manh']);
    if (dxyHigh) {
      negativeScore += 2;
      addUnique(redFlagsTriggered, ['DXY neo cao vượt vùng cảnh báo 104–105']);
      addUnique(transmissionIds, ['tr-us10y-fed-hawkish', 'tr-usdvnd-surge']);
    } else if (hasAny(norm, ['dxy giam', 'dxy ha nhiet'])) {
      positiveScore += 1;
    }
  }
  if (hitUs10y) {
    addUnique(indicatorIdsImpacted, ['ext-us10y']);
    const us10yHigh =
      /4[.,][7-9]\d?\s*%|5[.,]\d?\s*%/.test(norm) ||
      hasAny(norm, ['us10y tang', 'us10y vot', 'ap sat 5%', 'vuot 5%']);
    if (us10yHigh) {
      negativeScore += 2;
      addUnique(redFlagsTriggered, ['Lợi suất US10Y áp sát / vượt mốc cảnh báo 5%']);
      addUnique(transmissionIds, ['tr-us10y-fed-hawkish']);
      addUnique(cautiousSectors, ['Chứng khoán', 'Bất động sản dân cư']);
    }
  }
  if (hitTariff) {
    addUnique(indicatorIdsImpacted, ['ext-tariff']);
    negativeScore += 1;
    addUnique(redFlagsTriggered, ['Rủi ro thuế quan / kiểm tra xuất xứ làm phân hóa nhóm xuất khẩu']);
    addUnique(selectiveSectors, ['Xuất khẩu (lọc DN nội địa hóa cao, tránh hàng trung chuyển)']);
    addUnique(prioritySectors, ['Bất động sản Khu công nghiệp (KCN)', 'Bán lẻ & Tiêu dùng nội địa']);
  }

  // 2. Axis 2: Domestic Monetary VN
  const hitFx = hasAny(norm, ['ty gia', 'usd/vnd', 'usdvnd', 'du tru ngoai hoi', 'ban ngoai te']);
  const hitOmo = hasAny(norm, ['omo', 'tin phieu', 'lien ngan hang', 'hut thanh khoan', 'hut rong', 'bom rong']);
  const hitCreditDep = hasAny(norm, ['tin dung', 'huy dong von', 'ldr', 'room tin dung']);
  const hitDepRate = hasAny(norm, ['lai suat huy dong', 'lai suat dieu hanh', 'tai cap von', 'lai suat 12 thang', 'chi phi von', 'nim']);

  if (hitFx || hitOmo || hitCreditDep || hitDepRate) {
    addUnique(axesImpacted, ['monetary']);
  }
  if (hitFx) {
    addUnique(indicatorIdsImpacted, ['mon-usdvnd']);
    const fxStress =
      hasAny(norm, ['ap sat', 'cham 26', 'vuot 26', 'tang manh', 'ap luc ty gia', 'mat gia']) ||
      /26[.,]\d{3}/.test(norm);
    if (fxStress) {
      negativeScore += 2;
      addUnique(redFlagsTriggered, ['Tỷ giá USD/VND chịu áp lực áp sát ngưỡng can thiệp NHNN']);
      addUnique(transmissionIds, ['tr-usdvnd-surge']);
      transmissionDetails.push({
        channelLabel: 'Chi phí tài chính & Biên gộp (Tỷ giá)',
        detail: 'Biến động USD/VND gây rủi ro lỗ tỷ giá cho DN vay nợ USD/nhập khẩu nguyên liệu, đồng thời hỗ trợ biên gộp xuất khẩu nội địa hóa cao.',
      });
      addUnique(selectiveSectors, ['Xuất khẩu (Thủy sản, Gỗ, Phần mềm nội địa hóa cao)']);
      addUnique(cautiousSectors, ['DN vay nợ USD lớn / Nhập khẩu nguyên liệu (Điện khí, Hàng không)']);
    }
  }
  if (hitOmo) {
    addUnique(indicatorIdsImpacted, ['mon-interbank-omo']);
    if (hasAny(norm, ['hut rong', 'phat hanh tin phieu', 'hut thanh khoan', 'lien ngan hang tang'])) {
      negativeScore += 1;
      adShift = adShift === 1 ? 0 : -1;
      addUnique(redFlagsTriggered, ['NHNN chủ động hút thanh khoản / ghìm lãi suất liên ngân hàng cao để giữ tỷ giá']);
      addUnique(transmissionIds, ['tr-deposit-rates']);
      transmissionDetails.push({
        channelLabel: 'Thanh khoản & Định giá P/E',
        detail: 'Kênh OMO/tín phiếu hút thanh khoản thu hẹp dư địa nới lỏng tiền tệ, khiến P/E thị trường khó mở rộng diện rộng.',
      });
      addUnique(cautiousSectors, ['Chứng khoán', 'Bất động sản dân cư']);
    } else if (hasAny(norm, ['bom rong', 'ha lai suat omo', 'ngung phat hanh tin phieu'])) {
      positiveScore += 1;
      adShift = 1;
    }
  }
  if (hitCreditDep) {
    addUnique(indicatorIdsImpacted, ['mon-credit-deposit']);
    const gapStress = hasAny(norm, [
      'nhanh hon huy dong',
      'vuot xa',
      'ldr',
      'cang thanh khoan',
      'ap luc thanh khoan',
      'chenh lech',
    ]);
    if (gapStress) {
      negativeScore += 2;
      addUnique(redFlagsTriggered, ['Tín dụng tăng nhanh hơn huy động kéo dài (áp lực LDR & lãi suất)']);
      addUnique(transmissionIds, ['tr-deposit-rates']);
      addUnique(selectiveSectors, ['Ngân hàng (chọn lọc CASA cao, LLR dày; tránh NH nhỏ)']);
    } else if (hasAny(norm, ['tin dung tang manh', 'day manh tin dung', 'noi room'])) {
      positiveScore += 1;
      adShift = 1;
      addUnique(selectiveSectors, ['Ngân hàng']);
    }
  }
  if (hitDepRate) {
    addUnique(indicatorIdsImpacted, ['mon-deposit12m']);
    if (hasAny(norm, ['tang lai suat huy dong', 'nhich tang', 'dieu chinh tang', 'kho giam'])) {
      negativeScore += 1;
      addUnique(transmissionIds, ['tr-deposit-rates']);
      transmissionDetails.push({
        channelLabel: 'Biên lợi nhuận (Margin / NIM) & Chi phí lãi vay',
        detail: 'Mặt bằng lãi suất huy động 12M nhích lên làm tăng chi phí vốn (COF), phân hóa NIM ngân hàng và gây áp lực lên DN đòn bẩy nợ cao.',
      });
      addUnique(selectiveSectors, ['Ngân hàng CASA cao', 'DN tiền mặt ròng lớn']);
      addUnique(cautiousSectors, ['Bất động sản dân cư', 'Xây dựng đòn bẩy nợ cao']);
    } else if (hasAny(norm, ['giam lai suat huy dong', 'ha lai suat dieu hanh'])) {
      positiveScore += 2;
      adShift = 1;
      addUnique(prioritySectors, ['Ngân hàng', 'Chứng khoán', 'Bất động sản dân cư']);
    }
  }

  // 3. Axis 3: Real Economy VN & Cost Shock
  const hitPublicInv = hasAny(norm, ['dau tu cong', 'giai ngan', 'cao toc', 'san bay long thanh', 'ha tang']);
  const hitRetail = hasAny(norm, ['ban le', 'tieu dung', 'suc mua', 'du lich', 'giam thue vat', 'thue vat']);
  const hitTrade = hasAny(norm, ['xuat sieu', 'nhap sieu', 'can can thuong mai', 'kim ngach xuat khau']);
  const hitFdiPmi = hasAny(norm, ['fdi', 'pmi', 'san xuat cong nghiep', 'iip', 'khu cong nghiep']);
  const hitCostShock = hasAny(norm, ['gia dau tang', 'cu soc cung', 'cpi tang manh', 'lam phat nong', 'gia dien tang', 'xung dot']);

  if (hitPublicInv || hitRetail || hitTrade || hitFdiPmi || hitCostShock) {
    addUnique(axesImpacted, ['real']);
  }
  if (hitPublicInv) {
    addUnique(indicatorIdsImpacted, ['real-public-inv']);
    if (hasAny(norm, ['cham giai ngan', 'tac nghen', 'thap hon ke hoach'])) {
      negativeScore += 1;
      addUnique(redFlagsTriggered, ['Giải ngân đầu tư công chậm tiến độ so với kế hoạch']);
      addUnique(cautiousSectors, ['Xây dựng Hạ tầng & Vật liệu']);
    } else {
      positiveScore += 2;
      adShift = 1;
      lrasShift = 1;
      addUnique(transmissionIds, ['tr-public-investment']);
      transmissionDetails.push({
        channelLabel: 'Doanh thu & Backlog (Tài khóa)',
        detail: 'Giải ngân đầu tư công tăng tốc chuyển hóa trực tiếp thành doanh thu nghiệm thu và backlog cho nhóm hạ tầng, đá, thép, xi măng.',
      });
      addUnique(prioritySectors, ['Xây dựng Hạ tầng & Vật liệu (Thép, Đá, Xi măng)']);
    }
  }
  if (hitRetail) {
    addUnique(indicatorIdsImpacted, ['real-retail']);
    if (hasAny(norm, ['suy giam', 'cham lai', 'yeu di'])) {
      negativeScore += 1;
      adShift = -1;
      addUnique(cautiousSectors, ['Bán lẻ & Tiêu dùng không thiết yếu']);
    } else {
      positiveScore += 2;
      adShift = 1;
      addUnique(transmissionIds, ['tr-domestic-retail']);
      transmissionDetails.push({
        channelLabel: 'Doanh thu & Vòng quay tồn kho',
        detail: 'Tổng mức bán lẻ và sức mua nội địa cải thiện thúc đẩy doanh thu trên mỗi cửa hàng (SSSG) và mở rộng biên ròng bán lẻ.',
      });
      addUnique(prioritySectors, ['Bán lẻ & Tiêu dùng nội địa']);
    }
  }
  if (hitTrade) {
    addUnique(indicatorIdsImpacted, ['real-trade']);
    if (hasAny(norm, ['nhap sieu', 'xuat sieu thu hep'])) {
      negativeScore += 1;
      addUnique(redFlagsTriggered, ['Cán cân thương mại suy yếu làm giảm bộ đệm cung ngoại tệ']);
    } else if (hasAny(norm, ['xuat sieu', 'xuat khau tang'])) {
      positiveScore += 1;
      addUnique(selectiveSectors, ['Xuất khẩu & Cảng biển – Logistics']);
    }
  }
  if (hitFdiPmi) {
    addUnique(indicatorIdsImpacted, ['real-fdi-pmi']);
    const pmiWeak = hasAny(norm, ['pmi duoi 50', 'thu hep san xuat', 'fdi giam']);
    if (pmiWeak) {
      negativeScore += 2;
      adShift = -1;
      addUnique(redFlagsTriggered, ['PMI sản xuất thu hẹp dưới mốc 50 hoặc FDI chững lại']);
      addUnique(cautiousSectors, ['Bất động sản Khu công nghiệp (KCN)', 'Xuất khẩu']);
    } else {
      positiveScore += 2;
      adShift = 1;
      lrasShift = 1;
      addUnique(transmissionIds, ['tr-fdi-inflow']);
      transmissionDetails.push({
        channelLabel: 'Doanh thu dài hạn (FDI & Sản xuất)',
        detail: 'Dòng vốn FDI giải ngân cao và PMI > 50 củng cố giá thuê đất KCN và sản lượng thông quan cảng biển – logistics.',
      });
      addUnique(prioritySectors, ['Bất động sản Khu công nghiệp (KCN)', 'Cảng biển & Logistics']);
    }
  }
  if (hitCostShock) {
    srasShift = -1;
    negativeScore += 2;
    addUnique(redFlagsTriggered, ['Rủi ro cú sốc chi phí đẩy / lạm phát tăng làm dịch trái đường SRAS']);
    transmissionDetails.push({
      channelLabel: 'Biên lợi nhuận gộp (Chi phí đầu vào)',
      detail: 'Giá năng lượng/đầu vào tăng làm nén biên lợi nhuận doanh nghiệp sản xuất – vận tải và thu hẹp dư địa nới lỏng của NHTW.',
    });
    addUnique(prioritySectors, ['Năng lượng & Dầu khí thượng nguồn', 'Nhóm phòng thủ thiết yếu']);
    addUnique(cautiousSectors, ['Vận tải – Hàng không', 'Doanh nghiệp thâm dụng năng lượng']);
  }

  // Fallback defaults if news is broad/unmatched
  if (axesImpacted.length === 0) {
    axesImpacted.push('real');
    transmissionDetails.push({
      channelLabel: 'Tâm lý & Kỳ vọng thị trường',
      detail: 'Tin tức chưa gắn trực tiếp với ngưỡng định lượng của 12 chỉ báo lõi — cần đối chiếu thêm với số liệu quý chính thức từ NSO/NHNN.',
    });
  }
  if (prioritySectors.length === 0) {
    prioritySectors.push('Nhóm phòng thủ dòng tiền ổn định / Tiền mặt ròng lớn');
  }
  if (selectiveSectors.length === 0) {
    selectiveSectors.push('Ngân hàng đầu ngành (CASA cao) & Doanh nghiệp tăng trưởng EPS thực');
  }
  if (cautiousSectors.length === 0) {
    cautiousSectors.push('Doanh nghiệp đòn bẩy nợ cao & Định giá P/E đã phản ánh trước kỳ vọng');
  }

  // Determine overall sentiment, importance, horizon
  const net = positiveScore - negativeScore;
  const sentiment: NewsSentiment =
    net >= 2 ? 'positive' : net <= -2 ? 'negative' : 'neutral';

  const signalIntensity = positiveScore + negativeScore + redFlagsTriggered.length;
  const importance: NewsImportance =
    redFlagsTriggered.length >= 2 || signalIntensity >= 6
      ? 'inflection'
      : signalIntensity >= 3
        ? 'watch'
        : 'noise';

  const horizon: NewsHorizon =
    hitPublicInv || hitFdiPmi || hitTariff
      ? 'structural'
      : hitFed || hitCreditDep || hitDepRate
        ? 'medium_term'
        : 'short_term';

  // AD-AS axis & 4 Seasons diagnosis
  const macroAxis: MacroAxis =
    srasShift !== 0 && adShift !== 0
      ? 'AD+SRAS'
      : srasShift !== 0
        ? 'SRAS'
        : lrasShift !== 0 && adShift === 0
          ? 'LRAS'
          : 'AD';

  let suggestedSeason: EconomicSeason = 'summer';
  if (srasShift === -1) {
    suggestedSeason = 'stagflation';
  } else if (net >= 2 && redFlagsTriggered.length === 0) {
    suggestedSeason = 'spring';
  } else if (negativeScore >= 3 && positiveScore === 0) {
    suggestedSeason = 'autumn';
  } else if (hitFed && isDovishWord && positiveScore >= 2) {
    suggestedSeason = 'winter';
  } else {
    suggestedSeason = 'summer';
  }

  // Policy Regime suggestion
  let suggestedRegime: PolicyRegimeId = 'narrow_balance_fiscal';
  if (redFlagsTriggered.length >= 2 && positiveScore === 0 && (hitFx || hitUs10y || hitOmo)) {
    suggestedRegime = 'tightening';
  } else if (isDovishWord && redFlagsTriggered.length === 0) {
    suggestedRegime = 'easing';
  } else if (suggestedSeason === 'winter') {
    suggestedRegime = 'defensive_bottom';
  } else {
    suggestedRegime = 'narrow_balance_fiscal';
  }

  const regimeObj =
    POLICY_REGIMES.find((r) => r.id === suggestedRegime) ?? POLICY_REGIMES[1];
  const seasonObj = SEASON_PROFILES[suggestedSeason];

  const epsImpact =
    axesImpacted.includes('real') && positiveScore >= negativeScore
      ? 'Tích cực / Hỗ trợ tăng trưởng EPS thực ở nhóm hưởng lợi trực tiếp.'
      : srasShift === -1 || negativeScore >= 3
        ? 'Chịu áp lực chi phí vốn hoặc chi phí đầu vào làm phân hóa biên lợi nhuận.'
        : 'Tác động lên EPS mang tính chọn lọc theo cấu trúc tài chính từng doanh nghiệp.';

  const peImpact =
    redFlagsTriggered.length > 0 &&
    (axesImpacted.includes('external') || axesImpacted.includes('monetary'))
      ? 'Hạn chế mở rộng P/E đại trà do mặt bằng lãi suất USD/tỷ giá ghìm định giá.'
      : isDovishWord && redFlagsTriggered.length === 0
        ? 'Hỗ trợ mở rộng hệ số định giá P/E nhờ chi phí vốn và chiết khấu giảm.'
        : 'P/E đi ngang phân hóa, ưu tiên câu chuyện tăng trưởng EPS thực chất.';

  const currentBaselineHint =
    currentIndicators && currentIndicators.length > 0
      ? (() => {
          const gdp = currentIndicators.find((i) => i.id === 'vn-gdp')?.value;
          const cpi = currentIndicators.find((i) => i.id === 'vn-cpi')?.value;
          const fx = currentIndicators.find((i) => i.id === 'vn-usdvnd')?.value;
          return gdp && cpi && fx
            ? ` (Đối chiếu nền hiện hành trên app: GDP ${gdp}%, CPI ${cpi}%, USD/VND ${fx.toLocaleString('vi-VN')}).`
            : '';
        })()
      : '';

  const axisNames = axesImpacted
    .map((id) => MACRO_AXES.find((a) => a.id === id)?.title.split('—')[0].trim() ?? id)
    .join(', ');

  const headlineSummary =
    article.description.trim() ||
    `Tin tức tác động chủ yếu vào ${axisNames}, mang sắc thái ${
      sentiment === 'positive'
        ? 'tích cực cho tăng trưởng'
        : sentiment === 'negative'
          ? 'tạo áp lực lên định giá / chi phí vốn'
          : 'phân hóa hai chiều'
    } ở tầm nhìn ${
      horizon === 'structural'
        ? 'trung – dài hạn'
        : horizon === 'medium_term'
          ? 'trung hạn (1–2 quý)'
          : 'ngắn hạn'
    }.${currentBaselineHint}`;

  const adExplanation =
    srasShift === -1
      ? 'Cú sốc chi phí đầu vào làm dịch trái đường Tổng cung ngắn hạn (SRAS), kéo rủi ro lạm phát lên và nén biên lợi nhuận.'
      : adShift === 1
        ? 'Thông tin kích thích thành phần Tổng cầu (G, C hoặc đầu tư I/FDI), dịch phải đường AD và nâng triển vọng doanh thu.'
        : adShift === -1
          ? 'Điều kiện tiền tệ thắt chặt hơn hoặc cầu yếu làm kìm hãm đường Tổng cầu (AD), giảm áp lực quá nóng nhưng thử thách định giá.'
          : 'Tác động chủ yếu qua kênh kỳ vọng lãi suất/tỷ giá (P/E) hơn là thay đổi đột ngột đường Tổng cầu ngắn hạn.';

  const actionConclusion =
    sentiment === 'positive'
      ? `Ưu tiên tích lũy có chọn lọc ở nhóm ${prioritySectors[0]} khi định giá chưa chạy quá xa; duy trì kỷ luật không mua đuổi bằng margin cao.`
      : sentiment === 'negative'
        ? `Giữ kỷ luật quản trị rủi ro, hạ tỷ trọng nhóm nhạy cảm lãi suất/tỷ giá (${cautiousSectors[0]}) và chỉ giữ cổ phiếu có nền tảng EPS thực hoặc tiền mặt ròng lớn.`
        : `Tránh phản ứng cảm tính theo biến động ngắn hạn; giữ tỷ trọng cân bằng, tập trung vào câu chuyện EPS phân hóa ở ${prioritySectors[0]}.`;

  return {
    id: `news-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    analyzedAt: new Date().toISOString(),
    engineMode: 'local',
    article,
    headlineSummary,
    importance,
    sentiment,
    horizon,
    axesImpacted,
    indicatorIdsImpacted,
    redFlagsTriggered,
    keyMetricsExtracted: extractKeyMetrics(fullText),
    adAsAssessment: {
      macroAxis,
      shifts: { adShift, srasShift, lrasShift },
      suggestedSeason,
      seasonImplication: `${seasonObj.label} — ${seasonObj.summary}`,
      explanation: adExplanation,
    },
    policyRegimeAssessment: {
      suggestedRegime,
      epsImpact,
      peImpact,
      policyNote: `${regimeObj.title}: ${regimeObj.tools}${currentBaselineHint}`,
    },
    transmissionIds,
    transmissionDetails,
    sectorImpact: {
      priority: prioritySectors,
      selective: selectiveSectors,
      cautious: cautiousSectors,
    },
    devilsAdvocate: {
      pricedInQuestion:
        'Thông tin này là bất ngờ mới hoàn toàn hay đã được thị trường/CTCK phản ánh vào giá cổ phiếu trong 2–4 tuần qua?',
      nextTrigger:
        redFlagsTriggered.length > 0
          ? 'Theo dõi xác nhận từ phản ứng của US10Y (mốc 5%), USD/VND (ngưỡng can thiệp NHNN) và khối lượng OMO/tín phiếu trong 5–10 phiên tới.'
          : 'Kiểm chứng lại bằng số liệu thực tế hàng tháng (NSO, PMI, tiến độ giải ngân và KQKD quý gần nhất) để tránh bẫy kỳ vọng trên giấy.',
    },
    actionConclusion,
  };
}

function parseJsonFromAi(raw: string): Record<string, unknown> | null {
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  try {
    return JSON.parse(cleaned) as Record<string, unknown>;
  } catch {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(cleaned.slice(start, end + 1)) as Record<string, unknown>;
      } catch {
        return null;
      }
    }
    return null;
  }
}

export async function analyzeNewsHybrid(
  article: FetchedArticle,
  aiConfig: AiConfig,
  currentIndicators: PulseIndicator[]
): Promise<NewsAnalysisResult> {
  const baseline = analyzeNewsLocally(article, currentIndicators);

  if (!aiConfig.apiKey.trim()) {
    return baseline;
  }

  const macroSnapshot = currentIndicators
    .map((ind) => `${ind.shortName}: ${ind.value}${ind.unit} (${ind.period})`)
    .join('; ');

  const systemPrompt = `Bạn là Giám đốc Phân tích Vĩ mô tại CTCK Việt Nam. Hãy phân tích bài báo theo ĐÚNG 2 khung lý thuyết của MacroLab VN:
1) Khung AD-AS & 4 Mùa kinh tế (spring/summer/autumn/winter/stagflation)
2) Khung Top-down 4 Bước: 3 Trục (external/monetary/real), 4 Chế độ Chính sách (easing/narrow_balance_fiscal/tightening/defensive_bottom), phương trình Giá CP = EPS x P/E, Ma trận Truyền dẫn (Doanh thu/Biên LN/Định giá P/E), 3 Giỏ Ngành & Tự Phản biện (Priced-in, Trigger).

CHỈ TRẢ VỀ DUY NHẤT 1 JSON OBJECT HỢP LỆ (không thêm giải thích ngoài JSON) theo cấu trúc:
{
  "headlineSummary": "2-3 câu tiếng Việt súc tích nêu bản chất tin tức & độ lệch so với kỳ vọng",
  "importance": "noise" | "watch" | "inflection",
  "sentiment": "positive" | "neutral" | "negative",
  "horizon": "short_term" | "medium_term" | "structural",
  "axesImpacted": ["external" | "monetary" | "real"],
  "redFlagsTriggered": ["chuỗi cảnh báo Red Flag cụ thể nếu có, rỗng [] nếu không"],
  "adAsExplanation": "giải thích ngắn dịch chuyển AD/SRAS/LRAS và hàm ý 4 Mùa",
  "suggestedSeason": "spring" | "summer" | "autumn" | "winter" | "stagflation",
  "suggestedRegime": "easing" | "narrow_balance_fiscal" | "tightening" | "defensive_bottom",
  "epsImpact": "tác động tới EPS",
  "peImpact": "tác động tới P/E",
  "policyNote": "dự báo phản ứng chính sách NHNN / Chính phủ / Fed",
  "transmissionDetails": [{"channelLabel": "Doanh thu / Biên LN / Định giá P/E", "detail": "cơ chế truyền dẫn cụ thể vào BCTC"}],
  "sectorImpact": {
    "priority": ["ngành ưu tiên"],
    "selective": ["ngành chọn lọc"],
    "cautious": ["ngành thận trọng"]
  },
  "pricedInQuestion": "đánh giá rủi ro tin đã phản ánh vào giá chưa",
  "nextTrigger": "mốc số liệu cụ thể cần theo dõi để xác nhận hoặc bác bỏ",
  "actionConclusion": "kết luận hành động danh mục thực tế, kỷ luật (2-3 câu)"
}`;

  const userContent = [
    `BỐI CẢNH VĨ MÔ HIỆN HÀNH TRÊN APP: ${macroSnapshot}`,
    `TIÊU ĐỀ BÀI BÁO: ${article.title}`,
    `NGUỒN: ${article.source}${article.publishedAt ? ` (${article.publishedAt})` : ''}`,
    `NỘI DUNG:\n${article.content.slice(0, 6500)}`,
  ].join('\n\n');

  try {
    const raw = await requestAiFeedback(aiConfig, systemPrompt, userContent);
    const parsed = parseJsonFromAi(raw);
    if (!parsed) {
      return {
        ...baseline,
        fallbackReason:
          'AI trả về định dạng chưa chuẩn JSON nên hệ thống đã tự động dùng Bộ phân tích quy tắc cục bộ.',
      };
    }

    const validImportance = new Set(['noise', 'watch', 'inflection']);
    const validSentiment = new Set(['positive', 'neutral', 'negative']);
    const validHorizon = new Set(['short_term', 'medium_term', 'structural']);
    const validAxes = new Set(['external', 'monetary', 'real']);
    const validSeasons = new Set(['spring', 'summer', 'autumn', 'winter', 'stagflation']);
    const validRegimes = new Set([
      'easing',
      'narrow_balance_fiscal',
      'tightening',
      'defensive_bottom',
    ]);

    const asStringArray = (val: unknown, fallback: string[]) =>
      Array.isArray(val) && val.every((x) => typeof x === 'string') && val.length > 0
        ? (val as string[])
        : fallback;

    const suggestedSeason = validSeasons.has(String(parsed.suggestedSeason))
      ? (parsed.suggestedSeason as EconomicSeason)
      : baseline.adAsAssessment.suggestedSeason;

    const suggestedRegime = validRegimes.has(String(parsed.suggestedRegime))
      ? (parsed.suggestedRegime as PolicyRegimeId)
      : baseline.policyRegimeAssessment.suggestedRegime;

    const parsedAxes = Array.isArray(parsed.axesImpacted)
      ? (parsed.axesImpacted.filter((x) => validAxes.has(String(x))) as MacroAxisId[])
      : [];

    const parsedTrans =
      Array.isArray(parsed.transmissionDetails) && parsed.transmissionDetails.length > 0
        ? (parsed.transmissionDetails as { channelLabel?: string; detail?: string }[])
            .filter((t) => t?.channelLabel && t?.detail)
            .map((t) => ({
              channelLabel: String(t.channelLabel),
              detail: String(t.detail),
            }))
        : baseline.transmissionDetails;

    const parsedSector =
      parsed.sectorImpact && typeof parsed.sectorImpact === 'object'
        ? (parsed.sectorImpact as Record<string, unknown>)
        : {};

    const seasonObj = SEASON_PROFILES[suggestedSeason];

    return {
      ...baseline,
      engineMode: 'ai',
      aiModelUsed: `${aiConfig.provider === 'gemini' ? 'Gemini' : 'OpenAI'} (${aiConfig.model})`,
      headlineSummary:
        typeof parsed.headlineSummary === 'string' && parsed.headlineSummary.trim()
          ? parsed.headlineSummary.trim()
          : baseline.headlineSummary,
      importance: validImportance.has(String(parsed.importance))
        ? (parsed.importance as NewsImportance)
        : baseline.importance,
      sentiment: validSentiment.has(String(parsed.sentiment))
        ? (parsed.sentiment as NewsSentiment)
        : baseline.sentiment,
      horizon: validHorizon.has(String(parsed.horizon))
        ? (parsed.horizon as NewsHorizon)
        : baseline.horizon,
      axesImpacted: parsedAxes.length > 0 ? parsedAxes : baseline.axesImpacted,
      redFlagsTriggered: Array.isArray(parsed.redFlagsTriggered)
        ? (parsed.redFlagsTriggered.filter((x) => typeof x === 'string') as string[])
        : baseline.redFlagsTriggered,
      adAsAssessment: {
        ...baseline.adAsAssessment,
        suggestedSeason,
        seasonImplication: `${seasonObj.label} — ${seasonObj.summary}`,
        explanation:
          typeof parsed.adAsExplanation === 'string' && parsed.adAsExplanation.trim()
            ? parsed.adAsExplanation.trim()
            : baseline.adAsAssessment.explanation,
      },
      policyRegimeAssessment: {
        suggestedRegime,
        epsImpact:
          typeof parsed.epsImpact === 'string' && parsed.epsImpact.trim()
            ? parsed.epsImpact.trim()
            : baseline.policyRegimeAssessment.epsImpact,
        peImpact:
          typeof parsed.peImpact === 'string' && parsed.peImpact.trim()
            ? parsed.peImpact.trim()
            : baseline.policyRegimeAssessment.peImpact,
        policyNote:
          typeof parsed.policyNote === 'string' && parsed.policyNote.trim()
            ? parsed.policyNote.trim()
            : baseline.policyRegimeAssessment.policyNote,
      },
      transmissionDetails: parsedTrans,
      sectorImpact: {
        priority: asStringArray(parsedSector.priority, baseline.sectorImpact.priority),
        selective: asStringArray(parsedSector.selective, baseline.sectorImpact.selective),
        cautious: asStringArray(parsedSector.cautious, baseline.sectorImpact.cautious),
      },
      devilsAdvocate: {
        pricedInQuestion:
          typeof parsed.pricedInQuestion === 'string' && parsed.pricedInQuestion.trim()
            ? parsed.pricedInQuestion.trim()
            : baseline.devilsAdvocate.pricedInQuestion,
        nextTrigger:
          typeof parsed.nextTrigger === 'string' && parsed.nextTrigger.trim()
            ? parsed.nextTrigger.trim()
            : baseline.devilsAdvocate.nextTrigger,
      },
      actionConclusion:
        typeof parsed.actionConclusion === 'string' && parsed.actionConclusion.trim()
          ? parsed.actionConclusion.trim()
          : baseline.actionConclusion,
    };
  } catch (err) {
    return {
      ...baseline,
      fallbackReason: `Không gọi được AI (${
        err instanceof Error ? err.message : 'lỗi kết nối'
      }) — đã tự động chuyển sang Bộ phân tích quy tắc cục bộ.`,
    };
  }
}

export function buildNewsAnalysisMarkdown(result: NewsAnalysisResult): string {
  const regime =
    POLICY_REGIMES.find((r) => r.id === result.policyRegimeAssessment.suggestedRegime) ??
    POLICY_REGIMES[1];
  const importanceText =
    result.importance === 'inflection'
      ? 'Sự kiện bước ngoặt'
      : result.importance === 'watch'
        ? 'Cần theo dõi chặt'
        : 'Nhiễu ngắn hạn';
  const sentimentText =
    result.sentiment === 'positive'
      ? 'Tích cực'
      : result.sentiment === 'negative'
        ? 'Tiêu cực / Áp lực'
        : 'Trung tính / Phân hóa';

  return [
    `# PHÂN TÍCH TIN TỨC VĨ MÔ: ${result.article.title}`,
    `> Nguồn: ${result.article.source}${
      result.article.url ? ` (${result.article.url})` : ''
    } · Chế độ: ${
      result.engineMode === 'ai' ? result.aiModelUsed || 'AI' : 'Quy tắc cục bộ'
    }`,
    '',
    '## 1. Đánh giá nhanh & Cảnh báo',
    `- **Mức độ:** ${importanceText} | **Tín hiệu:** ${sentimentText}`,
    `- **Tóm tắt bản chất:** ${result.headlineSummary}`,
    `- **Red Flag kích hoạt:** ${
      result.redFlagsTriggered.length > 0
        ? result.redFlagsTriggered.join('; ')
        : 'Chưa có Red Flag'
    }`,
    '',
    '## 2. Giải mã theo Khung AD–AS & 4 Bước Top-down',
    `- **AD–AS & 4 Mùa:** ${result.adAsAssessment.macroAxis} · ${result.adAsAssessment.seasonImplication}`,
    `  - ${result.adAsAssessment.explanation}`,
    `- **Chế độ Chính sách:** ${regime.title}`,
    `  - **Tác động EPS:** ${result.policyRegimeAssessment.epsImpact}`,
    `  - **Tác động P/E:** ${result.policyRegimeAssessment.peImpact}`,
    `  - **Hàm ý điều hành:** ${result.policyRegimeAssessment.policyNote}`,
    '',
    '## 3. Truyền dẫn BCTC & Phân hóa 3 Giỏ Ngành',
    ...result.transmissionDetails.map(
      (t) => `- **${t.channelLabel}:** ${t.detail}`
    ),
    `- **Ưu tiên / Hưởng lợi:** ${result.sectorImpact.priority.join(', ')}`,
    `- **Chọn lọc / Phân hóa:** ${result.sectorImpact.selective.join(', ')}`,
    `- **Thận trọng / Chịu áp lực:** ${result.sectorImpact.cautious.join(', ')}`,
    '',
    '## 4. Tự Phản biện & Kết luận Hành động',
    `- **Kiểm tra Priced-in:** ${result.devilsAdvocate.pricedInQuestion}`,
    `- **Mốc theo dõi tiếp theo (Trigger):** ${result.devilsAdvocate.nextTrigger}`,
    `- **Kết luận hành động:** ${result.actionConclusion}`,
  ].join('\n');
}

export function buildWorkbenchDraftFromNews(
  result: NewsAnalysisResult
): WorkbenchDraft {
  const draft = createBlankDraft();
  draft.inputType = 'Tin tức bất ngờ';
  draft.eventTitle = result.article.title;
  draft.eventSummary = `${result.headlineSummary}\n(Nguồn: ${result.article.source}${
    result.article.url ? ` — ${result.article.url}` : ''
  })`;
  draft.macroAxis = result.adAsAssessment.macroAxis;
  draft.shifts = { ...result.adAsAssessment.shifts };
  draft.seasonOverride = result.adAsAssessment.suggestedSeason;
  draft.policyDirection = result.policyRegimeAssessment.policyNote;
  draft.beneficiarySectors = [...result.sectorImpact.priority];
  draft.riskSectors = [...result.sectorImpact.cautious];

  const rating =
    result.sentiment === 'positive'
      ? 'positive'
      : result.sentiment === 'negative'
        ? 'negative'
        : 'neutral';

  draft.answers.A1 = {
    status: 'done',
    signal: rating,
    note: `Tin tức từ ${result.article.source}: ${result.headlineSummary}`,
  };
  draft.answers.A2 = {
    status: 'done',
    signal: rating,
    note: result.adAsAssessment.explanation,
  };
  draft.answers.C1 = {
    status: 'done',
    signal: result.redFlagsTriggered.length > 0 ? 'negative' : rating,
    note: result.policyRegimeAssessment.policyNote,
  };

  return draft;
}

export function mergeNewsIntoFrameworkRecord(
  current: MacroThesisRecord,
  result: NewsAnalysisResult
): { updated: MacroThesisRecord; updatedIndicatorCount: number; activatedTransmissionCount: number } {
  const shortTag = `[Tin ${new Date(result.analyzedAt).toLocaleDateString('vi-VN')}] ${result.article.title}`;
  let updatedIndicatorCount = 0;

  const nextIndicators = current.indicators.map((ind) => {
    if (!result.indicatorIdsImpacted.includes(ind.id)) {
      return ind;
    }
    updatedIndicatorCount += 1;
    const nextStatus =
      result.redFlagsTriggered.length > 0 && result.sentiment === 'negative'
        ? 'red_flag'
        : result.sentiment === 'positive'
          ? 'positive'
          : ind.status;

    const existingGap = ind.expectationGap.trim();
    const appendedGap = existingGap.includes(result.article.title.slice(0, 28))
      ? existingGap
      : existingGap
        ? `${existingGap} | ${shortTag}`
        : shortTag;

    return {
      ...ind,
      status: nextStatus,
      expectationGap: appendedGap,
    };
  });

  const validTransmissionIds = result.transmissionIds.filter((id) =>
    TRANSMISSION_VARIABLES.some((v) => v.id === id)
  );
  const nextActiveTransmissionIds = Array.from(
    new Set([...current.activeTransmissionIds, ...validTransmissionIds])
  );
  const activatedTransmissionCount = validTransmissionIds.length;

  const nextTransmissionNotes = { ...current.transmissionNotes };
  for (const id of validTransmissionIds) {
    const prevNote = (nextTransmissionNotes[id] ?? '').trim();
    if (!prevNote.includes(result.article.title.slice(0, 28))) {
      nextTransmissionNotes[id] = prevNote
        ? `${prevNote} | ${shortTag}`
        : `${shortTag}: ${result.headlineSummary}`;
    }
  }

  return {
    updated: {
      ...current,
      updatedAt: new Date().toISOString(),
      indicators: nextIndicators,
      activeTransmissionIds: nextActiveTransmissionIds,
      transmissionNotes: nextTransmissionNotes,
    },
    updatedIndicatorCount,
    activatedTransmissionCount,
  };
}
