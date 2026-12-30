import type {
  MacroAxisId,
  MacroIndicator,
  MacroThesisRecord,
  PolicyRegimeDef,
  SectorAllocation,
  SectorBucket,
  TransmissionChannel,
  TransmissionVariableDef,
} from '../types/macroFramework';

export interface AxisMeta {
  id: MacroAxisId;
  order: number;
  title: string;
  subtitle: string;
  focusLabel: string;
}

export const MACRO_AXES: AxisMeta[] = [
  {
    id: 'external',
    order: 1,
    title: 'Trục 1 — Bên ngoài (Mỹ & Dòng vốn)',
    subtitle: 'Áp lực lãi suất USD, tỷ giá toàn cầu và chính sách thương mại',
    focusLabel: 'Biên an toàn dòng vốn ngoại & định giá P/E',
  },
  {
    id: 'monetary',
    order: 2,
    title: 'Trục 2 — Tiền tệ trong nước (VN)',
    subtitle: 'Thanh khoản hệ thống, chênh lệch tín dụng – huy động và áp lực tỷ giá',
    focusLabel: 'Chi phí vốn & dư địa điều hành của NHNN',
  },
  {
    id: 'real',
    order: 3,
    title: 'Trục 3 — Kinh tế thực trong nước (VN)',
    subtitle: 'Động lực tài khóa, tiêu dùng nội địa, thương mại và sản xuất',
    focusLabel: 'Nền tảng tăng trưởng doanh thu & EPS doanh nghiệp',
  },
];

export const DEFAULT_INDICATORS: MacroIndicator[] = [
  // Trục 1 — Bên ngoài
  {
    id: 'ext-fed',
    axis: 'external',
    name: 'Lãi suất Fed & kỳ vọng Dot Plot',
    value: '',
    status: 'neutral',
    expectationGap: '',
    redFlagHint: 'Fed trì hoãn hạ lãi suất hoặc nâng kỳ vọng lãi suất trung hạn (Higher for Longer)',
  },
  {
    id: 'ext-dxy',
    axis: 'external',
    name: 'Chỉ số DXY',
    value: '',
    status: 'neutral',
    expectationGap: '',
    redFlagHint: 'Red Flag: neo trên 104–105 kéo dài',
  },
  {
    id: 'ext-us10y',
    axis: 'external',
    name: 'Lợi suất TPCP Mỹ 10 năm (US10Y)',
    value: '',
    status: 'neutral',
    expectationGap: '',
    redFlagHint: 'Red Flag: áp sát / vượt 5%',
  },
  {
    id: 'ext-tariff',
    axis: 'external',
    name: 'Chính sách thương mại / Thuế quan',
    value: '',
    status: 'neutral',
    expectationGap: '',
    redFlagHint: 'Red Flag: rủi ro điều tra xuất xứ hoặc áp thuế diện rộng vào nhóm xuất khẩu chủ lực',
  },
  // Trục 2 — Tiền tệ trong nước
  {
    id: 'mon-credit-deposit',
    axis: 'monetary',
    name: 'Tăng trưởng Tín dụng vs. Huy động',
    value: '',
    status: 'neutral',
    expectationGap: '',
    redFlagHint: 'Red Flag: tín dụng chạy nhanh hơn huy động kéo dài gây căng thanh khoản / LDR',
  },
  {
    id: 'mon-interbank-omo',
    axis: 'monetary',
    name: 'Lãi suất liên ngân hàng qua đêm & OMO/Tín phiếu',
    value: '',
    status: 'neutral',
    expectationGap: '',
    redFlagHint: 'Red Flag: lãi suất qua đêm vượt 5% hoặc NHNN hút ròng tín phiếu liên tục quy mô lớn',
  },
  {
    id: 'mon-usdvnd',
    axis: 'monetary',
    name: 'Tỷ giá USD/VND',
    value: '',
    status: 'neutral',
    expectationGap: '',
    redFlagHint: 'Red Flag: áp sát hoặc xuyên ngưỡng can thiệp của NHNN',
  },
  {
    id: 'mon-deposit12m',
    axis: 'monetary',
    name: 'Lãi suất huy động 12M',
    value: '',
    status: 'neutral',
    expectationGap: '',
    redFlagHint: 'Red Flag: mặt bằng lãi suất 12M nhích tăng diện rộng ở cả nhóm Big4',
  },
  // Trục 3 — Kinh tế thực trong nước
  {
    id: 'real-public-inv',
    axis: 'real',
    name: 'Giải ngân Đầu tư công (% kế hoạch & quy mô)',
    value: '',
    status: 'neutral',
    expectationGap: '',
    redFlagHint: 'Red Flag: giải ngân dưới 60% kế hoạch vào quý IV hoặc tắc nghẽn mặt bằng/vật liệu',
  },
  {
    id: 'real-retail',
    axis: 'real',
    name: 'Tổng mức bán lẻ hàng hóa & dịch vụ (YoY)',
    value: '',
    status: 'neutral',
    expectationGap: '',
    redFlagHint: 'Red Flag: tăng trưởng thực (loại trừ giá) dưới 5% YoY',
  },
  {
    id: 'real-trade',
    axis: 'real',
    name: 'Cán cân thương mại (Xuất/Nhập siêu)',
    value: '',
    status: 'neutral',
    expectationGap: '',
    redFlagHint: 'Red Flag: xuất siêu thu hẹp mạnh hoặc chuyển sang nhập siêu kéo dài',
  },
  {
    id: 'real-fdi-pmi',
    axis: 'real',
    name: 'Vốn FDI đăng ký & thực hiện / PMI sản xuất',
    value: '',
    status: 'neutral',
    expectationGap: '',
    redFlagHint: 'Red Flag: PMI dưới 50 liên tiếp 2–3 tháng kèm FDI giải ngân chững lại',
  },
];

export const POLICY_REGIMES: PolicyRegimeDef[] = [
  {
    id: 'easing',
    order: 1,
    title: 'Chế độ 1: Nới lỏng đồng bộ',
    shortTitle: 'Nới lỏng đồng bộ',
    signals: 'Lạm phát thấp, DXY yếu, tỷ giá êm, tăng trưởng cần kích thích.',
    tools: 'Hạ lãi suất điều hành, bơm OMO, đẩy mạnh đầu tư công.',
    epsPeImpact: 'Mở rộng cả EPS lẫn P/E.',
    tone: 'spring',
  },
  {
    id: 'narrow_balance_fiscal',
    order: 2,
    title: 'Chế độ 2: Tiền tệ cân bằng hẹp – Tài khóa dẫn dắt',
    shortTitle: 'Tiền tệ cân bằng hẹp – Tài khóa dẫn dắt',
    signals:
      'Kinh tế thực tốt nhưng tỷ giá căng, lãi suất Mỹ neo cao, tín dụng sát trần.',
    tools:
      'Ghìm lãi suất ổn định (hết dư địa giảm thêm), điều tiết OMO linh hoạt, dồn lực giải ngân đầu tư công.',
    epsPeImpact:
      'Phân hóa mạnh theo câu chuyện EPS từng ngành; P/E khó mở rộng đại trà.',
    tone: 'summer',
  },
  {
    id: 'tightening',
    order: 3,
    title: 'Chế độ 3: Thắt chặt kiểm soát tỷ giá / lạm phát',
    shortTitle: 'Thắt chặt kiểm soát tỷ giá / lạm phát',
    signals:
      'USD/VND vượt ngưỡng chịu đựng, lạm phát nóng, chênh lệch lãi suất VND–USD âm sâu.',
    tools:
      'Hút ròng tín phiếu quy mô lớn, bán dự trữ ngoại hối, nâng mặt bằng lãi suất huy động.',
    epsPeImpact: 'Co hẹp mạnh P/E và gây áp lực lên nhóm đòn bẩy nợ cao.',
    tone: 'stagflation',
  },
  {
    id: 'defensive_bottom',
    order: 4,
    title: 'Chế độ 4: Phòng thủ / Tạo đáy chu kỳ',
    shortTitle: 'Phòng thủ / Tạo đáy chu kỳ',
    signals:
      'Tăng trưởng suy yếu rõ, nợ xấu tăng, nhưng áp lực tỷ giá bắt đầu hạ nhiệt.',
    tools: 'Giãn nợ, hỗ trợ pháp lý, phát tín hiệu hạ lãi suất đợt đầu.',
    epsPeImpact:
      'Cổ phiếu tạo đáy trước số liệu thực; tích lũy nhóm tài chính vững.',
    tone: 'winter',
  },
];

export const CHANNEL_LABELS: Record<
  TransmissionChannel,
  { label: string; shortLabel: string; toneClass: string }
> = {
  top_line: {
    label: 'Doanh thu (Top-line)',
    shortLabel: 'Doanh thu',
    toneClass: 'pill-spring',
  },
  margin: {
    label: 'Biên lợi nhuận (Margin)',
    shortLabel: 'Biên LN',
    toneClass: 'pill-summer',
  },
  valuation: {
    label: 'Định giá (P/E)',
    shortLabel: 'Định giá P/E',
    toneClass: 'pill-winter',
  },
};

export const TRANSMISSION_VARIABLES: TransmissionVariableDef[] = [
  {
    id: 'tr-public-investment',
    name: 'Đầu tư công giải ngân mạnh',
    channels: ['top_line'],
    channelSummary: 'Doanh thu & Backlog',
    beneficiaries: 'Xây dựng hạ tầng, Đá, Thép, Xi măng',
    pressured: 'Không đáng kể (lưu ý doanh nghiệp yếu dòng tiền khi phải ứng vốn thi công)',
    defaultNote:
      'Tăng mạnh khối lượng nghiệm thu & backlog dự án hạ tầng trọng điểm giai đoạn cuối năm và đầu năm mới.',
  },
  {
    id: 'tr-deposit-rates',
    name: 'Lãi suất huy động khó giảm / nhích tăng',
    channels: ['margin', 'valuation'],
    channelSummary: 'Biên LN/NIM & Chi phí lãi vay',
    beneficiaries: 'Ngân hàng CASA cao, DN tiền mặt ròng lớn',
    pressured: 'BĐS dân cư, Xây dựng nợ cao, Ngân hàng nhỏ',
    defaultNote:
      'Chi phí vốn (COF) tạo đáy và nhích lên khiến NIM nhóm ngân hàng quy mô nhỏ và biên ròng DN đòn bẩy cao bị thử thách.',
  },
  {
    id: 'tr-usdvnd-surge',
    name: 'Tỷ giá USD/VND tăng mạnh',
    channels: ['margin'],
    channelSummary: 'Chi phí tài chính & Biên gộp',
    beneficiaries: 'Xuất khẩu nội địa hóa cao (Thủy sản, Gỗ, Phần mềm)',
    pressured: 'DN vay nợ USD lớn, DN nhập khẩu nguyên liệu',
    defaultNote:
      'Tạo chênh lệch tỷ giá hối đoái trên BCTC đối với DN nợ ngoại tệ, đồng thời nới biên gộp cho nhóm thu USD chi VND.',
  },
  {
    id: 'tr-domestic-retail',
    name: 'Tiêu dùng nội địa & Bán lẻ phục hồi',
    channels: ['top_line', 'margin'],
    channelSummary: 'Doanh thu & Vòng quay tồn kho',
    beneficiaries: 'Bán lẻ hiện đại, Tiêu dùng thiết yếu',
    pressured: 'Chuỗi bán lẻ truyền thống kém tối ưu chi phí mặt bằng',
    defaultNote:
      'Sức mua cải thiện giúp tăng doanh thu trên mỗi cửa hàng (SSSG) và giảm áp lực chiết khấu hàng tồn kho.',
  },
  {
    id: 'tr-fdi-inflow',
    name: 'FDI tăng mạnh',
    channels: ['top_line'],
    channelSummary: 'Doanh thu dài hạn',
    beneficiaries: 'BĐS KCN, Logistics, Cảng biển',
    pressured: 'Khu công nghiệp thiếu quỹ đất sạch sẵn sàng bàn giao',
    defaultNote:
      'Duy trì giá cho thuê đất KCN tích cực và gia tăng sản lượng hàng container thông qua cảng biển.',
  },
  {
    id: 'tr-us10y-fed-hawkish',
    name: 'US10Y neo cao & Fed diều hâu',
    channels: ['valuation'],
    channelSummary: 'Định giá P/E & Dòng vốn ngoại',
    beneficiaries: 'Nhóm phòng thủ cổ tức tiền mặt cao',
    pressured: 'Chứng khoán, Vốn hóa lớn có tỷ lệ ngoại cao',
    defaultNote:
      'Thu hẹp phần bù rủi ro cổ phiếu (ERP), kích thích khối ngoại bán ròng trên nhóm VN30 và kìm hãm mở rộng P/E thị trường.',
  },
];

export const BUCKET_META: Record<
  SectorBucket,
  { title: string; badge: string; desc: string; tone: 'spring' | 'summer' | 'stagflation' }
> = {
  priority: {
    title: 'Giỏ 1: Ưu tiên (Tăng tỷ trọng)',
    badge: 'Ưu tiên',
    desc: 'Hưởng lợi trực tiếp, ít nhạy cảm rủi ro tỷ giá/lãi suất.',
    tone: 'spring',
  },
  selective: {
    title: 'Giỏ 2: Phân hóa / Chọn lọc kỹ',
    badge: 'Chọn lọc',
    desc: 'Có động lực quy mô nhưng biên lợi nhuận bị thử thách.',
    tone: 'summer',
  },
  cautious: {
    title: 'Giỏ 3: Thận trọng / Giảm tỷ trọng',
    badge: 'Thận trọng',
    desc: 'Chịu áp lực kép từ lãi suất và định giá.',
    tone: 'stagflation',
  },
};

export const DEFAULT_SECTORS: SectorAllocation[] = [
  {
    id: 'sec-infra-materials',
    name: 'Xây dựng Hạ tầng & Vật liệu (Thép, Đá, Xi măng)',
    bucket: 'priority',
    transmissionNote: '',
    stockCriteria: '',
  },
  {
    id: 'sec-retail-consumer',
    name: 'Bán lẻ & Tiêu dùng nội địa',
    bucket: 'priority',
    transmissionNote: '',
    stockCriteria: '',
  },
  {
    id: 'sec-industrial-re',
    name: 'Bất động sản Khu công nghiệp (KCN)',
    bucket: 'priority',
    transmissionNote: '',
    stockCriteria: '',
  },
  {
    id: 'sec-banking',
    name: 'Ngân hàng',
    bucket: 'selective',
    transmissionNote: '',
    stockCriteria: '',
  },
  {
    id: 'sec-export',
    name: 'Xuất khẩu (Dệt may, Thủy sản, Gỗ, Điện tử)',
    bucket: 'selective',
    transmissionNote: '',
    stockCriteria: '',
  },
  {
    id: 'sec-residential-re',
    name: 'Bất động sản dân cư',
    bucket: 'cautious',
    transmissionNote: '',
    stockCriteria: '',
  },
  {
    id: 'sec-securities',
    name: 'Chứng khoán',
    bucket: 'cautious',
    transmissionNote: '',
    stockCriteria: '',
  },
];

export function formatCurrentMonthPeriod(date = new Date()): string {
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${mm}/${yyyy}`;
}

export function createBlankThesis(period = formatCurrentMonthPeriod()): MacroThesisRecord {
  return {
    id: `thesis-${period.replace('/', '-')}-${Date.now()}`,
    period,
    updatedAt: new Date().toISOString(),
    indicators: DEFAULT_INDICATORS.map((item) => ({ ...item })),
    keyDriver: '',
    keyBottleneck: '',
    policyRegime: 'narrow_balance_fiscal',
    policyForecast: '',
    activeTransmissionIds: [],
    transmissionNotes: {},
    sectors: DEFAULT_SECTORS.map((sec) => ({ ...sec })),
    devilsAdvocate: {
      pricedInCheck: '',
      sellVsBuyGap: '',
      invalidationTrigger: '',
    },
    baseScenarioNote: '',
    riskScenarioNote: '',
  };
}

export function createSampleThesis122026(): MacroThesisRecord {
  return {
    id: 'thesis-12-2026-sample',
    period: '12/2026',
    updatedAt: '2026-12-16T09:00:00.000Z',
    indicators: [
      {
        id: 'ext-fed',
        axis: 'external',
        name: 'Lãi suất Fed & kỳ vọng Dot Plot',
        value: '4,00% – 4,25% (Dot Plot giữ thận trọng 2027)',
        status: 'red_flag',
        expectationGap:
          'Diều hâu hơn kỳ vọng đầu năm do CPI/PCE Mỹ bật lại vùng 3,5%–3,7%; thị trường phải lùi mốc hạ lãi suất.',
        redFlagHint: 'Fed trì hoãn hạ lãi suất hoặc nâng kỳ vọng lãi suất trung hạn (Higher for Longer)',
      },
      {
        id: 'ext-dxy',
        axis: 'external',
        name: 'Chỉ số DXY',
        value: '105,6 điểm',
        status: 'red_flag',
        expectationGap:
          'Neo trên ngưỡng cảnh báo 104–105 kéo dài, gây áp lực trực tiếp lên rổ tiền tệ châu Á và VND.',
        redFlagHint: 'Red Flag: neo trên 104–105 kéo dài',
      },
      {
        id: 'ext-us10y',
        axis: 'external',
        name: 'Lợi suất TPCP Mỹ 10 năm (US10Y)',
        value: '4,82%',
        status: 'red_flag',
        expectationGap:
          'Áp sát vùng 5%, đẩy chi phí vốn toàn cầu lên cao và kích hoạt áp lực rút vốn ngoại trên các thị trường cận biên/mới nổi.',
        redFlagHint: 'Red Flag: áp sát / vượt 5%',
      },
      {
        id: 'ext-tariff',
        axis: 'external',
        name: 'Chính sách thương mại / Thuế quan',
        value: 'Siết kiểm tra xuất xứ & cảnh báo thuế đối ứng theo ngành',
        status: 'neutral',
        expectationGap:
          'Chưa áp thuế diện rộng lên Việt Nam nhưng tạo độ phân hóa lớn giữa DN nội địa hóa cao và DN gia công trung chuyển.',
        redFlagHint: 'Red Flag: rủi ro điều tra xuất xứ hoặc áp thuế diện rộng vào nhóm xuất khẩu chủ lực',
      },
      {
        id: 'mon-credit-deposit',
        axis: 'monetary',
        name: 'Tăng trưởng Tín dụng vs. Huy động',
        value: 'Tín dụng +15,8% vs. Huy động +10,9% YTD',
        status: 'red_flag',
        expectationGap:
          'Khoảng cách tăng trưởng ~4,9 điểm % kéo dài từ Q2, đẩy tỷ lệ LDR toàn hệ thống lên sát vùng căng thanh khoản.',
        redFlagHint: 'Red Flag: tín dụng chạy nhanh hơn huy động kéo dài gây căng thanh khoản / LDR',
      },
      {
        id: 'mon-interbank-omo',
        axis: 'monetary',
        name: 'Lãi suất liên ngân hàng qua đêm & OMO/Tín phiếu',
        value: 'Qua đêm 4,45% · NHNN bơm/hút OMO linh hoạt hai chiều',
        status: 'neutral',
        expectationGap:
          'Duy trì mặt bằng đủ cao để thu hẹp chênh lệch lãi suất VND–USD mà chưa phải tăng lãi suất điều hành chính thức.',
        redFlagHint: 'Red Flag: lãi suất qua đêm vượt 5% hoặc NHNN hút ròng tín phiếu liên tục quy mô lớn',
      },
      {
        id: 'mon-usdvnd',
        axis: 'monetary',
        name: 'Tỷ giá USD/VND',
        value: '26.150 VND (+2,8% YoY, sát ngưỡng can thiệp)',
        status: 'red_flag',
        expectationGap:
          'Áp sát vùng can thiệp trong bối cảnh dự trữ ngoại hối mỏng (~2,2 tháng NK), thu hẹp tối đa dư địa nới lỏng tiền tệ.',
        redFlagHint: 'Red Flag: áp sát hoặc xuyên ngưỡng can thiệp của NHNN',
      },
      {
        id: 'mon-deposit12m',
        axis: 'monetary',
        name: 'Lãi suất huy động 12M',
        value: 'Big4: 4,9%–5,1% · NHTMCP: 5,6%–6,1%',
        status: 'neutral',
        expectationGap:
          'Đã tạo đáy và nhích tăng 30–50 bps tại nhóm NHTMCP nhỏ để bù đắp thanh khoản cuối năm, khó giảm thêm.',
        redFlagHint: 'Red Flag: mặt bằng lãi suất 12M nhích tăng diện rộng ở cả nhóm Big4',
      },
      {
        id: 'real-public-inv',
        axis: 'real',
        name: 'Giải ngân Đầu tư công (% kế hoạch & quy mô)',
        value: 'Đạt ~84% kế hoạch năm · Quy mô kỷ lục > 790 nghìn tỷ VND',
        status: 'positive',
        expectationGap:
          'Bứt tốc rõ trong Q4 nhờ tháo gỡ nguồn vật liệu và đẩy nhanh các đại dự án cao tốc Bắc–Nam, sân bay Long Thành.',
        redFlagHint: 'Red Flag: giải ngân dưới 60% kế hoạch vào quý IV hoặc tắc nghẽn mặt bằng/vật liệu',
      },
      {
        id: 'real-retail',
        axis: 'real',
        name: 'Tổng mức bán lẻ hàng hóa & dịch vụ (YoY)',
        value: '+9,2% YoY (Loại trừ giá +6,1%)',
        status: 'positive',
        expectationGap:
          'Cải thiện đều từ Q3 nhờ du lịch quốc tế tăng trưởng mạnh và thu nhập lao động khu vực sản xuất hồi phục.',
        redFlagHint: 'Red Flag: tăng trưởng thực (loại trừ giá) dưới 5% YoY',
      },
      {
        id: 'real-trade',
        axis: 'real',
        name: 'Cán cân thương mại (Xuất/Nhập siêu)',
        value: 'Xuất siêu ~23,5 tỷ USD (11T/2026)',
        status: 'positive',
        expectationGap:
          'Tạo bộ đệm cung ngoại tệ thực quan trọng giúp giảm bớt áp lực cho dự trữ ngoại hối trước sóng DXY mạnh.',
        redFlagHint: 'Red Flag: xuất siêu thu hẹp mạnh hoặc chuyển sang nhập siêu kéo dài',
      },
      {
        id: 'real-fdi-pmi',
        axis: 'real',
        name: 'Vốn FDI đăng ký & thực hiện / PMI sản xuất',
        value: 'FDI thực hiện 25,8 tỷ USD (+8,4%) · PMI 52,1 điểm',
        status: 'positive',
        expectationGap:
          'PMI giữ vững trên mốc 50 suốt 4 quý liên tiếp và FDI giải ngân lập đỉnh mới, củng cố tăng trưởng GDP thực.',
        redFlagHint: 'Red Flag: PMI dưới 50 liên tiếp 2–3 tháng kèm FDI giải ngân chững lại',
      },
    ],
    keyDriver:
      'Kinh tế thực bứt tốc nhờ Đầu tư công giải ngân quy mô kỷ lục (>790 nghìn tỷ), FDI thực hiện lập đỉnh và bán lẻ nội địa hồi phục rõ nét.',
    keyBottleneck:
      'Nút thắt kép từ bên ngoài & tiền tệ: DXY neo >105, US10Y áp sát 5%, USD/VND chạm 26.150 kèm khoảng cách Tín dụng – Huy động gần 5 điểm % khiến NHNN hết dư địa nới lỏng.',
    policyRegime: 'narrow_balance_fiscal',
    policyForecast:
      'Trong 1–2 quý tới (Q1–Q2/2027), NHNN nhiều khả năng giữ nguyên lãi suất điều hành 4,5%, ưu tiên điều tiết thanh khoản linh hoạt qua kênh OMO và giữ lãi suất liên ngân hàng vùng 4,0%–4,8% để bảo vệ tỷ giá thay vì nâng lãi suất điều hành sớm. Trong khi đó, Chính phủ tiếp tục dùng Tài khóa làm mũi nhọn (nợ công chỉ ~30,5% GDP) bằng việc đẩy mạnh giải ngân đầu tư công ngay từ đầu năm và gia hạn hỗ trợ thuế phí.',
    activeTransmissionIds: [
      'tr-public-investment',
      'tr-deposit-rates',
      'tr-usdvnd-surge',
      'tr-domestic-retail',
      'tr-fdi-inflow',
      'tr-us10y-fed-hawkish',
    ],
    transmissionNotes: {
      'tr-public-investment':
        'Tập trung nghiệm thu cao tốc, vành đai và hạ tầng hàng không; ưu tiên nhóm mỏ đá gần đại công trình và thép xây dựng nội địa.',
      'tr-deposit-rates':
        'Lãi suất 12M nhích nhẹ tại NHTMCP nhỏ làm NIM phân hóa; ưu tiên ngân hàng CASA >25% và DN tiền mặt ròng cao.',
      'tr-usdvnd-surge':
        'Tránh DN vay nợ USD không phòng hộ; chọn lọc nhóm xuất khẩu có tỷ lệ nguyên liệu nội địa cao.',
      'tr-domestic-retail':
        'Biên ròng chuỗi bán lẻ hiện đại mở rộng khi đã đóng xong điểm bán kém hiệu quả và vòng quay tồn kho nhanh hơn.',
      'tr-fdi-inflow':
        'Giá thuê đất KCN phía Nam & Bắc duy trì tăng 6%–9%/năm; chú ý các chủ đầu tư có sẵn quỹ đất sạch pháp lý.',
      'tr-us10y-fed-hawkish':
        'Khối ngoại tiếp tục chọn lọc/bán ròng nhóm vốn hóa lớn định giá cao -> hạn chế mua đuổi P/E mở rộng ở nhóm Chứng khoán.',
    },
    sectors: [
      {
        id: 'sec-infra-materials',
        name: 'Xây dựng Hạ tầng & Vật liệu (Thép, Đá, Xi măng)',
        bucket: 'priority',
        transmissionNote:
          'Hưởng lợi trực tiếp từ tăng tốc giải ngân đầu tư công Q4/2026 – H1/2027, ít chịu tác động trực tiếp từ dòng vốn ngoại.',
        stockCriteria:
          'Backlog thực tế > 2 năm doanh thu, tỷ lệ nợ ròng/VCSH < 0,6x, sở hữu mỏ đá/vị thế đầu ngành thép nội địa.',
      },
      {
        id: 'sec-retail-consumer',
        name: 'Bán lẻ & Tiêu dùng nội địa',
        bucket: 'priority',
        transmissionNote:
          'Sức mua nội địa phục hồi +9,2% YoY, vòng quay tồn kho cải thiện giúp đòn bẩy hoạt động mở rộng biên ròng.',
        stockCriteria:
          'SSSG dương liên tiếp 2 quý, tồn kho sạch, chuỗi cửa hàng đã qua điểm hòa vốn mở rộng, nợ vay ngoại tệ thấp.',
      },
      {
        id: 'sec-industrial-re',
        name: 'Bất động sản Khu công nghiệp (KCN)',
        bucket: 'priority',
        transmissionNote:
          'FDI thực hiện lập kỷ lục 25,8 tỷ USD tạo dòng tiền người mua trả trước dồi dào và bảng cân đối nhiều tiền mặt.',
        stockCriteria:
          'Quỹ đất thương phẩm sẵn sàng bàn giao > 200 ha, tiền mặt ròng dương, không vướng đền bù kéo dài.',
      },
      {
        id: 'sec-banking',
        name: 'Ngân hàng',
        bucket: 'selective',
        transmissionNote:
          'Tăng trưởng tín dụng cao (+15,8%) hỗ trợ quy mô thu nhập lãi, nhưng COF nhích tăng gây áp lực phân hóa NIM rõ rệt.',
        stockCriteria:
          'CASA > 22%, tỷ lệ bao phủ nợ xấu LLR > 100%, LDR trong vùng an toàn, P/B hợp lý so với ROE > 17%.',
      },
      {
        id: 'sec-export',
        name: 'Xuất khẩu (Dệt may, Thủy sản, Gỗ, Điện tử)',
        bucket: 'selective',
        transmissionNote:
          'Tỷ giá USD/VND cao hỗ trợ doanh thu xuất khẩu, nhưng cần lọc chặt rủi ro thuế quan và xuất xứ nguyên liệu.',
        stockCriteria:
          'Tỷ lệ nội địa hóa > 65%, đa dạng thị trường (EU/Nhật bên cạnh Mỹ), đơn hàng đã lấp đầy ít nhất 2 quý.',
      },
      {
        id: 'sec-residential-re',
        name: 'Bất động sản dân cư',
        bucket: 'cautious',
        transmissionNote:
          'Mặt bằng lãi suất huy động khó giảm làm chi phí tài chính và lãi suất vay mua nhà khó hạ sâu hơn trong ngắn hạn.',
        stockCriteria:
          'Chỉ theo dõi DN pháp lý sạch tại trung tâm đô thị, đòn bẩy nợ thấp và có dòng tiền bàn giao thực ngay trong năm.',
      },
      {
        id: 'sec-securities',
        name: 'Chứng khoán',
        bucket: 'cautious',
        transmissionNote:
          'Nhạy cảm cao với US10Y neo sát 5% và áp lực P/E toàn thị trường khó mở rộng đại trà khi thanh khoản tiền tệ bị ghìm.',
        stockCriteria:
          'Chỉ cân nhắc khi định giá P/B chiết khấu về vùng hấp dẫn hoặc có dấu hiệu DXY/US10Y tạo đỉnh đảo chiều.',
      },
    ],
    devilsAdvocate: {
      pricedInCheck:
        'Câu chuyện Đầu tư công và Bán lẻ phục hồi đã được nhiều CTCK nhắc từ Q3/2026 nên một số cổ phiếu đầu ngành đã tăng 20%–30%. Do đó tuyệt đối không mua đuổi khi P/E vượt xa trung bình 5 năm; chỉ giải ngân tại các nhịp rung lắc theo tin tỷ giá/Fed khi EPS thực tế xác nhận tăng trưởng.',
      sellVsBuyGap:
        'Sell-side (CTCK trong nước) đang lạc quan mạnh vào mục tiêu tăng trưởng GDP >8,5%–9% và kỳ vọng tín dụng cao kéo lợi nhuận toàn sàn tăng 18%–20%. Ngược lại, Buy-side (Quỹ ngoại & tổ chức quốc tế) cảnh báo bộ đệm dự trữ FX mỏng (~2,2 tháng NK) và rủi ro NIM/tỷ giá nếu US10Y phá 5%. Quan điểm cá nhân: nghiêng về kịch bản thận trọng có chọn lọc của Buy-side về mặt định giá P/E, nhưng tận dụng câu chuyện EPS thực ở nhóm hưởng lợi tài khóa nội địa.',
      invalidationTrigger:
        'Đổi ngay sang Chế độ 3 (Thắt chặt) và hạ mạnh tỷ trọng cổ phiếu nếu xảy ra 1 trong 3 mốc: (1) US10Y vượt bền vững 5,1% kèm DXY > 107; (2) USD/VND xuyên mốc 26.500 buộc NHNN bán lượng lớn FX hoặc nâng lãi suất điều hành; (3) Lãi suất huy động 12M nhóm Big4 đồng loạt tăng thêm > 75 bps.',
    },
    baseScenarioNote:
      'Kịch bản cơ sở (65%): NHNN giữ ổn định lãi suất điều hành, điều tiết linh hoạt qua OMO; giải ngân đầu tư công & tiêu dùng nội địa kéo EPS nhóm ngành dẫn dắt tăng 15%–22% trong khi VN-Index đi ngang tích lũy phân hóa.',
    riskScenarioNote:
      'Kịch bản rủi ro (35%): Lạm phát Mỹ dai dẳng đẩy US10Y vượt 5,1% và USD/VND chịu áp lực mạnh -> NHNN hút ròng tín phiếu mạnh tay, mặt bằng lãi suất huy động tăng nhanh làm P/E thị trường chiết khấu 10%–15%.',
  };
}
