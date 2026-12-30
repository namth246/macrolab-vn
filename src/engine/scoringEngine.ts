import { CHECKLIST_ITEMS } from '../data/checklistAtoZ';
import type {
  ChecklistAnswerMap,
  CorridorSignal,
  EconomicSeason,
  HistoricalPoint,
  MacroIndicator,
  PresetScenario,
  RegulatorKpiFocus,
  StepId,
  WorkbenchDraft,
  YieldCurveSignal,
} from '../types/macro';

export interface SeasonProfile {
  id: EconomicSeason;
  label: string;
  shortLabel: string;
  posture: string;
  equilibriumNote: string;
  defaultEquityRange: string;
  defaultMarginRule: string;
  summary: string;
  accentVar: string;
}

export const SEASON_PROFILES: Record<EconomicSeason, SeasonProfile> = {
  spring: {
    id: 'spring',
    label: 'Mùa Xuân — Tăng trưởng ổn định',
    shortLabel: 'Mùa Xuân',
    posture: 'Tấn công có chọn lọc',
    equilibriumNote: 'Điểm cân bằng E tiến sát sản lượng tiềm năng (Y ≈ LRAS)',
    defaultEquityRange: '65% – 80% Cổ phiếu',
    defaultMarginRule: 'Có thể dùng margin nhẹ có kiểm soát trên mã đầu ngành',
    summary:
      'GDP tăng ổn định, CPI nằm êm trong vùng 2%–4%, PMI > 50 và lãi suất dễ chịu. Giai đoạn sức khỏe vàng cho cổ phiếu tăng trưởng và nhóm chu kỳ.',
    accentVar: 'var(--season-spring)',
  },
  summer: {
    id: 'summer',
    label: 'Mùa Hạ — Tăng trưởng quá nóng',
    shortLabel: 'Mùa Hạ',
    posture: 'Vừa công vừa thủ',
    equilibriumNote: 'Tổng cầu kéo sản lượng vượt tiềm năng (Y > LRAS)',
    defaultEquityRange: '45% – 60% Cổ phiếu',
    defaultMarginRule: 'Hạ dần margin, thu gọn đầu cơ, ưu tiên thanh khoản cao',
    summary:
      'GDP vượt xu hướng, CPI vượt 4%–5%, tín dụng nóng và NHTW bắt đầu nâng lãi suất hạ nhiệt. Dễ hình thành bong bóng tài sản.',
    accentVar: 'var(--season-summer)',
  },
  autumn: {
    id: 'autumn',
    label: 'Mùa Thu — Chậm lại, lãi suất cao',
    shortLabel: 'Mùa Thu',
    posture: 'Phòng thủ',
    equilibriumNote: 'Tổng cầu suy yếu, sản lượng tụt dưới tiềm năng (Y < LRAS)',
    defaultEquityRange: '30% – 50% Cổ phiếu',
    defaultMarginRule: 'Không dùng margin; ưu tiên tiền mặt, trái phiếu và cổ phiếu phòng thủ',
    summary:
      'GDP giảm tốc 2–3 quý, PMI dưới 50, chi phí vốn đắt đỏ kìm hãm đầu tư và tiêu dùng. Giảm cổ phiếu nợ cao, ưu tiên bảo toàn vốn.',
    accentVar: 'var(--season-autumn)',
  },
  winter: {
    id: 'winter',
    label: 'Mùa Đông — Suy giảm & Nới lỏng tạo đáy',
    shortLabel: 'Mùa Đông',
    posture: 'Chuyển dần từ Thủ sang Công',
    equilibriumNote: 'Y < LRAS với nhiều công suất nhàn rỗi, cần bàn tay hữu hình kích cầu',
    defaultEquityRange: '45% – 65% Cổ phiếu (giải ngân theo phần)',
    defaultMarginRule: 'Chưa dùng margin bắt đáy sớm; gom dần tài sản chất lượng giá chiết khấu',
    summary:
      'GDP đi ngang/suy giảm nhưng CPI đã hạ nhiệt rõ rệt, NHTW hạ lãi suất và tín dụng bắt đầu đổi chiều dương. Giá trái phiếu dài hạn tăng sớm.',
    accentVar: 'var(--season-winter)',
  },
  stagflation: {
    id: 'stagflation',
    label: 'Đình lạm (Stagflation) — Cú sốc cung',
    shortLabel: 'Đình lạm',
    posture: 'Thận trọng tối đa (Tiến thoái lưỡng nan)',
    equilibriumNote: 'Đường SRAS dịch sang trái: giá cả leo thang trong khi sản lượng thu hẹp',
    defaultEquityRange: '25% – 40% Cổ phiếu (nghiêng Năng lượng & Phòng thủ)',
    defaultMarginRule: 'Tuyệt đối hạ margin về 0%; ưu tiên giữ vốn và hàng rào phòng hộ',
    summary:
      'NHTW bị kẹt giữa lạm phát chi phí đẩy và tăng trưởng yếu. Cắt nhóm vận tải/sản xuất biên mỏng, ưu tiên năng lượng, hàng hóa cơ bản và phòng thủ.',
    accentVar: 'var(--season-stagflation)',
  },
};

export interface StepProgress {
  step: StepId;
  total: number;
  done: number;
  netScore: number;
}

export interface ChecklistSummary {
  totalItems: number;
  completedCount: number;
  completionRate: number;
  positiveCount: number;
  neutralCount: number;
  negativeCount: number;
  netScore: number;
  byStep: StepProgress[];
}

export function createEmptyAnswers(): ChecklistAnswerMap {
  const map: ChecklistAnswerMap = {};
  for (const item of CHECKLIST_ITEMS) {
    map[item.code] = {
      status: 'pending',
      signal: 'neutral',
      note: '',
    };
  }
  return map;
}

export function createBlankDraft(): WorkbenchDraft {
  const today = new Date().toISOString().slice(0, 10);
  return {
    id: `draft-${Date.now()}`,
    date: today,
    inputType: 'Tin tức bất ngờ',
    eventTitle: '',
    eventSummary: '',
    macroAxis: 'AD',
    shifts: { adShift: 0, srasShift: 0, lrasShift: 0 },
    regulatorPriority: 'growth',
    corridorSignal: 'neutral',
    yieldCurveState: 'normal',
    seasonOverride: 'auto',
    policyDirection: '',
    beneficiarySectors: [],
    riskSectors: [],
    equityAllocation: 55,
    defensiveAllocation: 45,
    marginGuidance:
      'Giữ kỷ luật phân bổ theo phần, kiểm soát margin an toàn theo tín hiệu vĩ mô.',
    clientStatus: 'Nháp',
    answers: createEmptyAnswers(),
  };
}

export function createDraftFromScenario(scenario: PresetScenario): WorkbenchDraft {
  const answers = createEmptyAnswers();
  for (const [code, patch] of Object.entries(scenario.prefilledAnswers)) {
    if (answers[code] && patch) {
      answers[code] = {
        status: patch.status ?? 'done',
        signal: patch.signal ?? 'neutral',
        note: patch.note ?? '',
      };
    }
  }
  return {
    id: `draft-${scenario.id}-${Date.now()}`,
    date: scenario.date,
    inputType: scenario.inputType,
    eventTitle: scenario.title,
    eventSummary: scenario.eventSummary,
    macroAxis: scenario.macroAxis,
    shifts: { ...scenario.shifts },
    regulatorPriority: scenario.regulatorPriority ?? 'growth',
    corridorSignal: scenario.corridorSignal ?? 'neutral',
    yieldCurveState: scenario.yieldCurveState ?? 'normal',
    seasonOverride: 'auto',
    policyDirection: scenario.policyDirection,
    beneficiarySectors: [...scenario.beneficiarySectors],
    riskSectors: [...scenario.riskSectors],
    equityAllocation: scenario.equityAllocation,
    defensiveAllocation: scenario.defensiveAllocation,
    marginGuidance: scenario.marginGuidance,
    clientStatus: 'Chờ rà soát',
    answers,
  };
}

export function evaluateChecklist(answers: ChecklistAnswerMap): ChecklistSummary {
  let completedCount = 0;
  let positiveCount = 0;
  let neutralCount = 0;
  let negativeCount = 0;

  const stepOrder: StepId[] = ['A', 'B', 'C', 'D', 'E', 'F'];
  const stepStats: Record<StepId, StepProgress> = {
    A: { step: 'A', total: 0, done: 0, netScore: 0 },
    B: { step: 'B', total: 0, done: 0, netScore: 0 },
    C: { step: 'C', total: 0, done: 0, netScore: 0 },
    D: { step: 'D', total: 0, done: 0, netScore: 0 },
    E: { step: 'E', total: 0, done: 0, netScore: 0 },
    F: { step: 'F', total: 0, done: 0, netScore: 0 },
  };

  for (const item of CHECKLIST_ITEMS) {
    const ans = answers[item.code] ?? {
      status: 'pending',
      signal: 'neutral',
      note: '',
    };
    const bucket = stepStats[item.step];
    bucket.total += 1;

    if (ans.status === 'done') {
      completedCount += 1;
      bucket.done += 1;
    }

    if (ans.signal === 'positive') {
      positiveCount += 1;
      bucket.netScore += 1;
    } else if (ans.signal === 'negative') {
      negativeCount += 1;
      bucket.netScore -= 1;
    } else {
      neutralCount += 1;
    }
  }

  const totalItems = CHECKLIST_ITEMS.length;
  return {
    totalItems,
    completedCount,
    completionRate: totalItems > 0 ? completedCount / totalItems : 0,
    positiveCount,
    neutralCount,
    negativeCount,
    netScore: positiveCount - negativeCount,
    byStep: stepOrder.map((s) => stepStats[s]),
  };
}

export function diagnoseSeason(
  draft: WorkbenchDraft,
  summary: ChecklistSummary
): EconomicSeason {
  if (draft.seasonOverride !== 'auto') {
    return draft.seasonOverride;
  }

  const { adShift, srasShift } = draft.shifts;
  const cpiSignal = draft.answers.B2?.signal ?? 'neutral';
  const monetarySignal = draft.answers.C1?.signal ?? 'neutral';
  const gdpSignal = draft.answers.B1?.signal ?? 'neutral';

  // Cost-push supply shock -> Stagflation risk
  if (srasShift === -1 && (adShift <= 0 || cpiSignal === 'negative')) {
    return 'stagflation';
  }

  // Overheating summer: demand expanding strongly while inflation & rates flash warning
  if (
    adShift === 1 &&
    cpiSignal === 'negative' &&
    (monetarySignal === 'negative' || gdpSignal === 'positive')
  ) {
    return 'summer';
  }

  // Bottoming winter: weak demand / output but policy easing clearly positive
  if (adShift === -1 && monetarySignal === 'positive' && cpiSignal !== 'negative') {
    return 'winter';
  }

  // Healthy spring
  if (adShift === 1 || summary.netScore >= 3) {
    return 'spring';
  }

  // Slowdown autumn
  if (adShift === -1 || summary.netScore <= -2) {
    return 'autumn';
  }

  // Default balanced / cautious spring or autumn depending on netScore
  return summary.netScore >= 0 ? 'spring' : 'autumn';
}

export type TrendKind =
  | 'rising-streak'
  | 'falling-streak'
  | 'turning-up'
  | 'turning-down'
  | 'flat';

export interface SeriesTrendInfo {
  kind: TrendKind;
  direction: 'up' | 'down' | 'flat';
  shortLabel: string;
  streakCount: number;
  latestDelta: number;
  multiPeriodDelta: number;
}

export function analyzeSeriesTrend(
  history: HistoricalPoint[]
): SeriesTrendInfo {
  if (history.length < 2) {
    return {
      kind: 'flat',
      direction: 'flat',
      shortLabel: 'Chưa đủ kỳ',
      streakCount: 0,
      latestDelta: 0,
      multiPeriodDelta: 0,
    };
  }

  const last = history[history.length - 1].value;
  const prev = history[history.length - 2].value;
  const baseIdx = Math.max(0, history.length - 4);
  const baseVal = history[baseIdx].value;

  const latestDelta = Number((last - prev).toFixed(2));
  const multiPeriodDelta = Number((last - baseVal).toFixed(2));

  // Scale-aware flat epsilon (0.5% of magnitude or 0.05 minimum)
  const eps = Math.max(0.05, Math.abs(prev) * 0.004);
  const signOf = (diff: number): -1 | 0 | 1 =>
    diff > eps ? 1 : diff < -eps ? -1 : 0;

  const lastSign = signOf(last - prev);
  if (lastSign === 0) {
    return {
      kind: 'flat',
      direction: 'flat',
      shortLabel: 'Đi ngang ổn định',
      streakCount: 0,
      latestDelta,
      multiPeriodDelta,
    };
  }

  let streak = 1;
  for (let i = history.length - 2; i >= 1; i -= 1) {
    const s = signOf(history[i].value - history[i - 1].value);
    if (s === lastSign) {
      streak += 1;
    } else {
      break;
    }
  }

  if (streak >= 2) {
    const capped = Math.min(streak, 4);
    return {
      kind: lastSign === 1 ? 'rising-streak' : 'falling-streak',
      direction: lastSign === 1 ? 'up' : 'down',
      shortLabel:
        lastSign === 1
          ? `Tăng ${capped} kỳ liền`
          : `Giảm ${capped} kỳ liền`,
      streakCount: streak,
      latestDelta,
      multiPeriodDelta,
    };
  }

  return {
    kind: lastSign === 1 ? 'turning-up' : 'turning-down',
    direction: lastSign === 1 ? 'up' : 'down',
    shortLabel: lastSign === 1 ? 'Đảo chiều tăng' : 'Đảo chiều giảm',
    streakCount: 1,
    latestDelta,
    multiPeriodDelta,
  };
}

export function buildRealRateHistory(
  indicators: MacroIndicator[]
): HistoricalPoint[] {
  const rateSeries =
    indicators.find((x) => x.id === 'vn-policy-rate')?.history ?? [];
  const cpiSeries = indicators.find((x) => x.id === 'vn-cpi')?.history ?? [];
  const len = Math.min(rateSeries.length, cpiSeries.length);
  const result: HistoricalPoint[] = [];
  for (let i = 0; i < len; i += 1) {
    result.push({
      period: cpiSeries[i].period,
      value: Number((rateSeries[i].value - cpiSeries[i].value).toFixed(2)),
    });
  }
  return result;
}

export function classifyMacroSnapshotSeason(
  gdp: number,
  cpi: number,
  pmi: number,
  rate: number,
  gdpSlowingStreak = false
): EconomicSeason {
  if (cpi >= 4.5 && pmi < 50 && gdp < 5.5) {
    return 'stagflation';
  }
  if (gdp >= 8.0 && cpi >= 4.0) {
    return 'summer';
  }
  if (gdp < 4.5 && cpi <= 3.5 && rate <= 5.0) {
    return 'winter';
  }
  if (
    pmi < 50 ||
    (rate >= 5.5 && gdp < 6.0) ||
    (gdpSlowingStreak && gdp < 5.8 && rate >= 5.0)
  ) {
    return 'autumn';
  }
  return 'spring';
}

export interface SeasonTimelinePoint {
  period: string;
  season: EconomicSeason;
  gdp: number;
  cpi: number;
  pmi: number;
  rate: number;
}

export interface TrendSignalSummary {
  id: string;
  label: string;
  trendText: string;
  direction: 'up' | 'down' | 'flat';
}

export interface MacroPulseDiagnosis {
  season: EconomicSeason;
  rationale: string;
  transitionNote: string;
  trendSignals: TrendSignalSummary[];
  seasonTimeline: SeasonTimelinePoint[];
}

export function diagnoseMacroPulseSeason(
  indicators: MacroIndicator[]
): MacroPulseDiagnosis {
  const findInd = (id: string) => indicators.find((x) => x.id === id);
  const gdpInd = findInd('vn-gdp');
  const cpiInd = findInd('vn-cpi');
  const pmiInd = findInd('vn-pmi');
  const rateInd = findInd('vn-policy-rate');

  const gdp = gdpInd?.value ?? 6.5;
  const cpi = cpiInd?.value ?? 3.6;
  const pmi = pmiInd?.value ?? 50;
  const rate = rateInd?.value ?? 4.5;

  const gdpTrend = analyzeSeriesTrend(gdpInd?.history ?? []);
  const cpiTrend = analyzeSeriesTrend(cpiInd?.history ?? []);
  const pmiTrend = analyzeSeriesTrend(pmiInd?.history ?? []);
  const rateTrend = analyzeSeriesTrend(rateInd?.history ?? []);

  // Build historical Season timeline across aligned quarterly history
  const gdpHist = gdpInd?.history ?? [];
  const cpiHist = cpiInd?.history ?? [];
  const pmiHist = pmiInd?.history ?? [];
  const rateHist = rateInd?.history ?? [];
  const len = Math.min(
    gdpHist.length,
    cpiHist.length,
    pmiHist.length,
    rateHist.length
  );

  const seasonTimeline: SeasonTimelinePoint[] = [];
  for (let i = 0; i < len; i += 1) {
    const g = gdpHist[i].value;
    const c = cpiHist[i].value;
    const p = pmiHist[i].value;
    const r = rateHist[i].value;
    const slowing2 =
      i >= 2 && gdpHist[i].value < gdpHist[i - 1].value && gdpHist[i - 1].value < gdpHist[i - 2].value;
    seasonTimeline.push({
      period: gdpHist[i].period,
      season: classifyMacroSnapshotSeason(g, c, p, r, slowing2),
      gdp: g,
      cpi: c,
      pmi: p,
      rate: r,
    });
  }

  const gdpSlowingStreak = gdpTrend.kind === 'falling-streak';
  const season = classifyMacroSnapshotSeason(
    gdp,
    cpi,
    pmi,
    rate,
    gdpSlowingStreak
  );

  let rationale = '';
  if (season === 'stagflation') {
    rationale = `CPI ở mức cao (${cpi}%, ${cpiTrend.shortLabel.toLowerCase()}) trong khi PMI (${pmi}) dưới 50 và tăng trưởng chậm (${gdp}%) — dấu hiệu rủi ro Đình lạm.`;
  } else if (season === 'summer') {
    rationale = `GDP tăng nóng (${gdp}%, ${gdpTrend.shortLabel.toLowerCase()}) kèm áp lực lạm phát vượt ngưỡng 4% (${cpi}%) — nền kinh tế nghiêng về Mùa Hạ quá nhiệt.`;
  } else if (season === 'winter') {
    rationale = `Tăng trưởng thấp (${gdp}%, ${gdpTrend.shortLabel.toLowerCase()}) nhưng CPI đã hạ nhiệt (${cpi}%) và mặt bằng lãi suất hỗ trợ (${rate}%) — pha Mùa Đông tạo đáy & nới lỏng.`;
  } else if (season === 'autumn') {
    rationale = `PMI (${pmi}, ${pmiTrend.shortLabel.toLowerCase()}) đang dưới ranh giới 50 điểm (GDP ${gdp}%, CPI ${cpi}%, LS ${rate}%) — nghiêng về vùng Mùa Thu thận trọng, cần chọn lọc ngành.`;
  } else {
    rationale = `GDP ổn định (${gdp}%, ${gdpTrend.shortLabel.toLowerCase()}), CPI trong ngưỡng kiểm soát (${cpi}%), PMI đạt ${pmi} và lãi suất ${rate}% — trạng thái thuận lợi của Mùa Xuân.`;
  }

  let transitionNote = 'Đang theo dõi pha kinh tế hiện hành.';
  if (seasonTimeline.length >= 2) {
    const latest = seasonTimeline[seasonTimeline.length - 1];
    const prev = seasonTimeline[seasonTimeline.length - 2];
    if (latest.season !== prev.season) {
      transitionNote = `Vừa chuyển pha từ ${SEASON_PROFILES[prev.season].shortLabel} (${prev.period}) sang ${SEASON_PROFILES[latest.season].shortLabel} (${latest.period}).`;
    } else {
      let sameCount = 1;
      for (let i = seasonTimeline.length - 2; i >= 0; i -= 1) {
        if (seasonTimeline[i].season === latest.season) sameCount += 1;
        else break;
      }
      transitionNote = `Duy trì trạng thái ${SEASON_PROFILES[latest.season].shortLabel} trong ${sameCount} kỳ gần nhất (tới ${latest.period}).`;
    }
  }

  const trendSignals: TrendSignalSummary[] = [
    {
      id: 'vn-gdp',
      label: 'GDP thực',
      trendText: `${gdp}% (${gdpTrend.shortLabel})`,
      direction: gdpTrend.direction,
    },
    {
      id: 'vn-cpi',
      label: 'CPI',
      trendText: `${cpi}% (${cpiTrend.shortLabel})`,
      direction: cpiTrend.direction,
    },
    {
      id: 'vn-pmi',
      label: 'PMI',
      trendText: `${pmi} (${pmiTrend.shortLabel})`,
      direction: pmiTrend.direction,
    },
    {
      id: 'vn-policy-rate',
      label: 'LS điều hành',
      trendText: `${rate}% (${rateTrend.shortLabel})`,
      direction: rateTrend.direction,
    },
  ];

  return {
    season,
    rationale,
    transitionNote,
    trendSignals,
    seasonTimeline,
  };
}

export function formatMacroImpact(draft: WorkbenchDraft): string {
  const parts: string[] = [];
  if (draft.shifts.adShift === 1) parts.push('AD dịch phải (mở rộng cầu)');
  if (draft.shifts.adShift === -1) parts.push('AD dịch trái (thu hẹp cầu)');
  if (draft.shifts.srasShift === 1) parts.push('SRAS dịch phải (giảm chi phí)');
  if (draft.shifts.srasShift === -1) parts.push('SRAS dịch trái (sốc chi phí)');
  if (draft.shifts.lrasShift === 1) parts.push('LRAS dịch phải (tăng năng lực dài hạn)');
  if (draft.shifts.lrasShift === -1) parts.push('LRAS suy giảm');

  if (parts.length === 0) {
    return `Tác động trục ${draft.macroAxis} (trung tính / cần theo dõi thêm)`;
  }
  return parts.join(' + ');
}

export interface MonetarySignalAssessment {
  kpiLabel: string;
  corridorLabel: string;
  yieldCurveLabel: string;
  alerts: string[];
  briefParagraph: string;
}

export function evaluateMonetarySignals(
  draft: WorkbenchDraft
): MonetarySignalAssessment {
  const kpi: RegulatorKpiFocus = draft.regulatorPriority ?? 'growth';
  const corridor: CorridorSignal = draft.corridorSignal ?? 'neutral';
  const curve: YieldCurveSignal = draft.yieldCurveState ?? 'normal';

  const kpiMap: Record<RegulatorKpiFocus, string> = {
    growth: 'Ưu tiên Sức khỏe kinh tế (hỗ trợ tăng trưởng & tín dụng)',
    inflation: 'Lo ngại Lạm phát (ưu tiên kiểm soát CPI dưới ngưỡng 4%–4,5%)',
    fx: 'Lo ngại Tỷ giá & Bộ ba bất khả thi (bảo vệ VND quanh biên độ ±5% và mốc FX ≥ 3 tháng NK)',
  };

  const corridorMap: Record<CorridorSignal, string> = {
    'sbv-bill': 'Hút thanh khoản qua Sàn mềm Tín phiếu NHNN (SBV-bill) trên Thị trường 2',
    neutral: 'Hành lang lãi suất Thị trường 2 vận hành cân bằng, chưa siết/nới đột biến',
    'omo-inject': 'Bơm thanh khoản hỗ trợ qua Trần linh hoạt OMO / Repo hằng ngày',
    'refinance-stress':
      'Căng thẳng thanh khoản cục bộ / kích hoạt Tái cấp vốn (hoặc bơm MB cứu thanh khoản)',
  };

  const curveMap: Record<YieldCurveSignal, string> = {
    normal: 'Đường cong lợi suất Bình thường (dốc lên — kỳ vọng kinh tế khỏe)',
    flat: 'Đường cong lợi suất Phẳng (đi ngang — tín hiệu sớm nghi ngờ đà tăng trưởng)',
    inverted:
      'Đường cong lợi suất Đảo ngược (cảnh báo đỏ suy thoái — dòng tiền cược NHTW sắp hạ mạnh lãi suất)',
  };

  const alerts: string[] = [];
  if (kpi === 'fx' && corridor === 'sbv-bill') {
    alerts.push(
      'Cảnh báo Bộ ba bất khả thi: NHNN hút VND qua SBV-bill để ghìm tỷ giá ±5% -> lãi suất TT2 nhích lên, định giá P/E chứng khoán chịu áp lực nén ngắn hạn, cần hạ margin và lọc DN vay nợ USD.'
    );
  } else if (kpi === 'fx') {
    alerts.push(
      'KPI Tỷ giá đang chịu áp lực: theo sát dự trữ ngoại hối quanh ngưỡng cảnh báo đỏ 80–90 tỷ USD (3 tháng NK) và đà bán ròng khối ngoại FII.'
    );
  } else if (kpi === 'inflation') {
    alerts.push(
      'KPI Lạm phát nóng: dư địa nới lỏng tiền tệ & tài khóa thu hẹp, tránh nhóm đòn bẩy cao và ưu tiên doanh nghiệp có quyền định giá.'
    );
  }

  if (corridor === 'refinance-stress') {
    alerts.push(
      'Lưu ý MB vs. M2: nếu NHNN bơm thanh khoản khẩn cấp xử lý rút tiền cục bộ (bank run), MB tăng để bù dự trữ R nhưng M2 và vòng quay tín dụng chưa phình to — không tự động gây lạm phát ngay.'
    );
  }

  if (curve === 'inverted') {
    alerts.push(
      'Cảnh báo Đường cong lợi suất Đảo ngược: ưu tiên phòng thủ, nâng tỷ trọng Trái phiếu chính phủ kỳ hạn dài (giá trái phiếu tăng mạnh ngược chiều khi lãi suất hạ) và một phần Vàng trú ẩn.'
    );
  } else if (curve === 'flat') {
    alerts.push(
      'Đường cong lợi suất Phẳng: hạn chế dùng margin mua đuổi nhóm chu kỳ, bắt đầu chuẩn bị kịch bản chuyển pha từ Hạ sang Thu.'
    );
  }

  const briefParagraph = `Trọng tâm 3 KPI điều hành: ${kpiMap[kpi]}. Tín hiệu tiền tệ TT2: ${corridorMap[corridor]}. Thị trường trái phiếu: ${curveMap[curve]}.`;

  return {
    kpiLabel: kpiMap[kpi],
    corridorLabel: corridorMap[corridor],
    yieldCurveLabel: curveMap[curve],
    alerts,
    briefParagraph,
  };
}

export interface RegulatorKpiCard {
  id: RegulatorKpiFocus;
  title: string;
  metricSummary: string;
  level: 'safe' | 'watch' | 'alert';
  levelLabel: string;
  reading: string;
}

export interface RegulatorKpiBoard {
  cards: RegulatorKpiCard[];
  topConcern: RegulatorKpiFocus;
  sbvOutlook: string;
}

/**
 * Translates live VN macro indicators into the 3 Regulator KPIs from PDF Page 2
 * (Economic Health, Inflation, Exchange Rate) to forecast SBV's next corridor move.
 */
export function evaluateRegulatorKpis(
  indicators: MacroIndicator[]
): RegulatorKpiBoard {
  const getVal = (id: string, fallback: number) =>
    indicators.find((i) => i.id === id)?.value ?? fallback;

  const gdp = getVal('vn-gdp', 7.5);
  const pmi = getVal('vn-pmi', 50);
  const cpi = getVal('vn-cpi', 3.5);
  const usdvnd = getVal('vn-usdvnd', 25500);
  const fxMonths = getVal('vn-fx-months', 3.0);

  // KPI 1: Economic Health
  let growthLevel: 'safe' | 'watch' | 'alert' = 'safe';
  let growthReading = 'Tăng trưởng & PMI ở vùng khỏe, chưa cần kích cầu khẩn cấp.';
  if (gdp < 5.0 || pmi < 48.5) {
    growthLevel = 'alert';
    growthReading = 'Tăng trưởng/sản xuất yếu rõ rệt -> áp lực nới lỏng hỗ trợ cầu.';
  } else if (pmi < 50 || gdp >= 8.5) {
    growthLevel = 'watch';
    growthReading =
      gdp >= 8.5
        ? 'GDP tăng rất nóng (> 8,5%) -> cần theo dõi chất lượng tín dụng và nguy cơ quá nhiệt.'
        : 'PMI dưới mốc 50 -> sức cầu sản xuất cần theo dõi thêm.';
  }

  // KPI 2: Inflation
  let cpiLevel: 'safe' | 'watch' | 'alert' = 'safe';
  let cpiReading = 'CPI nằm êm trong vùng mục tiêu 2%–4%/năm.';
  if (cpi >= 4.5) {
    cpiLevel = 'alert';
    cpiReading = 'CPI vượt trần cảnh báo 4,5% -> thu hẹp mạnh dư địa giữ lãi suất thấp.';
  } else if (cpi >= 3.8) {
    cpiLevel = 'watch';
    cpiReading = 'CPI áp sát ngưỡng trên 4%–4,5% -> hạn chế bơm tiền mạnh tay.';
  }

  // KPI 3: Exchange Rate & FX Buffer
  let fxLevel: 'safe' | 'watch' | 'alert' = 'safe';
  let fxReading = 'Tỷ giá và bộ đệm dự trữ ngoại hối (≥ 3 tháng NK) nằm trong vùng an toàn.';
  if (usdvnd >= 26000 || fxMonths < 2.8) {
    fxLevel = 'alert';
    fxReading =
      'Tỷ giá áp sát vùng cao & Dự trữ FX dưới chuẩn IMF 3 tháng NK -> Bộ ba bất khả thi ép NHNN giữ chặt thanh khoản TT2.';
  } else if (usdvnd >= 25400 || fxMonths < 3.2) {
    fxLevel = 'watch';
    fxReading = 'Tỷ giá nhạy cảm quanh biên độ ±5% và FX sát mốc 3 tháng NK.';
  }

  const scoreOf = (lvl: 'safe' | 'watch' | 'alert') =>
    lvl === 'alert' ? 2 : lvl === 'watch' ? 1 : 0;

  let topConcern: RegulatorKpiFocus = 'growth';
  let sbvOutlook =
    'Cả 3 KPI tương đối cân bằng: NHNN có dư địa giữ ổn định lãi suất OMO và hỗ trợ tăng trưởng có chọn lọc.';

  // Prioritize FX & Inflation when under pressure (Impossible Trinity reality in VN)
  const fxScore = scoreOf(fxLevel);
  const cpiScore = scoreOf(cpiLevel);
  const growthScore = scoreOf(growthLevel);

  if (fxScore >= cpiScore && fxScore >= growthScore && fxScore > 0) {
    topConcern = 'fx';
    sbvOutlook =
      'KPI chịu áp lực lớn nhất là TỶ GIÁ: NHNN nhiều khả năng dùng Sàn mềm Tín phiếu (SBV-bill) hút bớt VND dư thừa trên Thị trường 2, hạn chế hạ thêm lãi suất điều hành và theo dõi sát biên độ ±5%.';
  } else if (cpiScore >= growthScore && cpiScore > 0) {
    topConcern = 'inflation';
    sbvOutlook =
      'KPI chịu áp lực lớn nhất là LẠM PHÁT: NHNN khó nới lỏng thêm, Chính phủ cần phối hợp tài khóa nghịch chu kỳ và kiểm soát chuỗi giá pha nhanh–pha chậm.';
  } else if (growthScore > 0) {
    topConcern = 'growth';
    sbvOutlook =
      gdp >= 8.5
        ? 'Kinh tế tăng tốc mạnh (GDP > 8,5%): NHNN chú trọng kiểm soát chất lượng tín dụng, tránh thổi bong bóng tài sản ở Đường ống 2.'
        : 'KPI ưu tiên là SỨC KHỎE KINH TẾ: NHNN duy trì bơm OMO linh hoạt giữ lãi suất thấp, kết hợp đẩy mạnh giải ngân đầu tư công (G).';
  }

  const labelFor = (lvl: 'safe' | 'watch' | 'alert') =>
    lvl === 'safe' ? 'Ổn định' : lvl === 'watch' ? 'Theo dõi sát' : 'Áp lực cao';

  return {
    topConcern,
    sbvOutlook,
    cards: [
      {
        id: 'growth',
        title: 'KPI 1: Sức khỏe kinh tế',
        metricSummary: `GDP ${gdp}% · PMI ${pmi}`,
        level: growthLevel,
        levelLabel: labelFor(growthLevel),
        reading: growthReading,
      },
      {
        id: 'inflation',
        title: 'KPI 2: Lạm phát (CPI)',
        metricSummary: `CPI ${cpi}% (ngưỡng 2–4%)`,
        level: cpiLevel,
        levelLabel: labelFor(cpiLevel),
        reading: cpiReading,
      },
      {
        id: 'fx',
        title: 'KPI 3: Tỷ giá & Dự trữ FX',
        metricSummary: `${usdvnd.toLocaleString('vi-VN')} · FX ${fxMonths}T NK`,
        level: fxLevel,
        levelLabel: labelFor(fxLevel),
        reading: fxReading,
      },
    ],
  };
}
