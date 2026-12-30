import type { MacroIndicator } from '../types/macro';

/**
 * Latest verified macroeconomic baseline through 18–19 Dec 2026
 * Synced from Algolab MCP (SBV, GSO, HOSE) & FRED MCP (BLS, BEA, Federal Reserve, US Treasury).
 */
export const INITIAL_MACRO_INDICATORS: MacroIndicator[] = [
  {
    id: 'vn-gdp',
    region: 'VN',
    name: 'Tăng trưởng GDP thực (VN)',
    shortName: 'GDP thực VN',
    value: 9.95,
    previousValue: 8.39,
    unit: '% YoY',
    period: 'Q3/26 (GSO/Algolab: 9,948% · Q2/26: 8,39%)',
    source: 'Cục Thống kê (NSO/GSO) · Algolab',
    thresholdNote:
      'Ổn định 6%–7,5% là nền Mùa Xuân; vượt 8,5% kèm CPI > 4,5% cảnh báo kinh tế quá nóng.',
    worldBankCountry: 'VNM',
    worldBankIndicator: 'NY.GDP.MKTP.KD.ZG',
    status: 'watch',
    history: [
      { period: 'Q1/24', value: 5.66 },
      { period: 'Q2/24', value: 6.93 },
      { period: 'Q3/24', value: 7.4 },
      { period: 'Q4/24', value: 7.55 },
      { period: 'Q1/25', value: 7.05 },
      { period: 'Q2/25', value: 8.19 },
      { period: 'Q3/25', value: 8.25 },
      { period: 'Q4/25', value: 8.46 },
      { period: 'Q1/26', value: 7.83 },
      { period: 'Q2/26', value: 8.39 },
      { period: 'Q3/26', value: 9.95 },
    ],
    annualHistory: [
      { period: '2019', value: 7.36 },
      { period: '2020', value: 2.87 },
      { period: '2021', value: 2.55 },
      { period: '2022', value: 8.12 },
      { period: '2023', value: 5.05 },
      { period: '2024', value: 7.09 },
      { period: '2025', value: 8.02 },
    ],
    thresholds: [
      { label: 'Vùng tăng trưởng ổn định (6%–7,5%)', min: 6.0, max: 7.5, tone: 'safe' },
      { label: 'Ngưỡng tăng trưởng nóng (8,5%)', line: 8.5, tone: 'watch' },
    ],
  },
  {
    id: 'vn-cpi',
    region: 'VN',
    name: 'Lạm phát CPI bình quân (VN)',
    shortName: 'CPI VN',
    value: 4.44,
    previousValue: 4.25,
    unit: '% YoY',
    period: '11T/26 (T11 YoY: 3,14% · T10 YoY: 5,09%)',
    source: 'Cục Thống kê (NSO/GSO) · Algolab',
    thresholdNote:
      'Ngưỡng an toàn VN: 2%–4%/năm. Vượt 4,5%–5% làm tăng rủi ro siết tiền tệ và nén P/E.',
    worldBankCountry: 'VNM',
    worldBankIndicator: 'FP.CPI.TOTL.ZG',
    status: 'watch',
    history: [
      { period: 'Q1/24', value: 3.77 },
      { period: 'Q2/24', value: 4.39 },
      { period: 'Q3/24', value: 3.48 },
      { period: 'Q4/24', value: 3.63 },
      { period: 'Q1/25', value: 3.22 },
      { period: 'Q2/25', value: 3.31 },
      { period: 'Q3/25', value: 3.28 },
      { period: 'Q4/25', value: 3.31 },
      { period: 'Q1/26', value: 3.95 },
      { period: 'Q2/26', value: 4.25 },
      { period: '11T/26', value: 4.44 },
    ],
    annualHistory: [
      { period: '2019', value: 2.8 },
      { period: '2020', value: 3.22 },
      { period: '2021', value: 1.84 },
      { period: '2022', value: 3.16 },
      { period: '2023', value: 3.25 },
      { period: '2024', value: 3.63 },
      { period: '2025', value: 3.31 },
    ],
    thresholds: [
      { label: 'Vùng ổn định CPI (2%–4%)', min: 2.0, max: 4.0, tone: 'safe' },
      { label: 'Ngưỡng cảnh báo (4,5%)', line: 4.5, tone: 'alert' },
    ],
  },
  {
    id: 'vn-pmi',
    region: 'VN',
    name: 'Chỉ số PMI Sản xuất (VN)',
    shortName: 'PMI VN',
    value: 52.1,
    previousValue: 52.3,
    unit: 'điểm',
    period: 'T11/26 (T9: 51,9 · T10: 52,3)',
    source: 'S&P Global',
    thresholdNote:
      'Mốc 50 điểm là ranh giới: > 50 mở rộng, < 50 thu hẹp sản xuất.',
    status: 'safe',
    history: [
      { period: 'Q1/24', value: 49.9 },
      { period: 'Q2/24', value: 54.7 },
      { period: 'Q3/24', value: 47.3 },
      { period: 'Q4/24', value: 49.8 },
      { period: 'Q1/25', value: 50.5 },
      { period: 'Q2/25', value: 49.8 },
      { period: 'Q3/25', value: 50.4 },
      { period: 'Q4/25', value: 51.2 },
      { period: 'Q1/26', value: 51.6 },
      { period: 'T10/26', value: 52.3 },
      { period: 'T11/26', value: 52.1 },
    ],
    thresholds: [
      { label: 'Ranh giới mở rộng / thu hẹp (50 điểm)', line: 50, tone: 'watch' },
    ],
  },
  {
    id: 'vn-policy-rate',
    region: 'VN',
    name: 'Lãi suất tái cấp vốn (NHNN)',
    shortName: 'LS Điều hành VN',
    value: 4.5,
    previousValue: 4.5,
    unit: '%/năm',
    period: 'T12/26 (Giữ ổn định)',
    source: 'NHNN (SBV)',
    thresholdNote:
      'Mặt bằng thấp hỗ trợ tăng trưởng & P/E; cảnh giác nếu lạm phát/tỷ giá buộc NHNN thắt chặt.',
    status: 'safe',
    history: [
      { period: 'Q1/24', value: 4.5 },
      { period: 'Q2/24', value: 4.5 },
      { period: 'Q3/24', value: 4.5 },
      { period: 'Q4/24', value: 4.5 },
      { period: 'Q1/25', value: 4.5 },
      { period: 'Q2/25', value: 4.5 },
      { period: 'Q3/25', value: 4.5 },
      { period: 'Q4/25', value: 4.5 },
      { period: 'Q1/26', value: 4.5 },
      { period: 'Q3/26', value: 4.5 },
      { period: 'T12/26', value: 4.5 },
    ],
    thresholds: [
      { label: 'Vùng nới lỏng hỗ trợ (≤ 4,5%)', line: 4.5, tone: 'safe' },
      { label: 'Vùng siết thanh khoản (≥ 5,5%)', line: 5.5, tone: 'alert' },
    ],
  },
  {
    id: 'vn-usdvnd',
    region: 'VN',
    name: 'Tỷ giá USD/VND',
    shortName: 'USD/VND',
    value: 26250,
    previousValue: 26020,
    unit: 'VND',
    period: '18/12/26 (VCB bán: 26.250 · SBV trung tâm: 25.725)',
    source: 'Vietcombank / SBV / Algolab',
    thresholdNote:
      'Nội tệ mất giá kéo dài qua vùng 26.000 gây áp lực dòng vốn FII và thu hẹp dư địa tiền tệ.',
    status: 'alert',
    history: [
      { period: 'Q1/24', value: 24790 },
      { period: 'Q2/24', value: 25450 },
      { period: 'Q3/24', value: 24570 },
      { period: 'Q4/24', value: 25450 },
      { period: 'Q1/25', value: 25560 },
      { period: 'Q2/25', value: 25950 },
      { period: 'Q3/25', value: 25880 },
      { period: 'Q4/25', value: 25980 },
      { period: 'Q1/26', value: 26010 },
      { period: 'Q3/26', value: 26020 },
      { period: '18/12', value: 26250 },
    ],
    thresholds: [
      { label: 'Vùng áp lực tỷ giá (26.000)', line: 26000, tone: 'alert' },
    ],
  },
  {
    id: 'vn-fx-months',
    region: 'VN',
    name: 'Dự trữ ngoại hối (tháng NK)',
    shortName: 'Dự trữ FX',
    value: 2.2,
    previousValue: 2.5,
    unit: 'tháng NK',
    period: 'Cuối 2026 (~83–87 tỷ USD)',
    source: 'SBV / IMF / CEIC ước tính',
    thresholdNote:
      'Chuẩn an toàn: 3–6 tháng nhập khẩu. Mức dưới 3 tháng là tín hiệu cảnh báo cần theo sát tỷ giá.',
    status: 'alert',
    history: [
      { period: 'Q1/24', value: 3.4 },
      { period: 'Q2/24', value: 3.1 },
      { period: 'Q3/24', value: 3.0 },
      { period: 'Q4/24', value: 2.9 },
      { period: 'Q1/25', value: 2.8 },
      { period: 'Q2/25', value: 2.7 },
      { period: 'Q3/25', value: 2.6 },
      { period: 'Q4/25', value: 2.6 },
      { period: 'Q1/26', value: 2.5 },
      { period: 'Q3/26', value: 2.5 },
      { period: 'Q4/26', value: 2.2 },
    ],
    thresholds: [
      { label: 'Chuẩn an toàn FX (3–6 tháng NK)', min: 3.0, max: 6.0, tone: 'safe' },
      { label: 'Ngưỡng tối thiểu (3,0 tháng)', line: 3.0, tone: 'alert' },
    ],
  },
  {
    id: 'vn-public-debt',
    region: 'VN',
    name: 'Tỷ lệ Nợ công / GDP (VN)',
    shortName: 'Nợ công VN',
    value: 30.5,
    previousValue: 33.6,
    unit: '% GDP',
    period: '2025–2026 (IMF WEO dự báo ~28,3%)',
    source: 'Bộ Tài chính / IMF WEO',
    thresholdNote:
      'Trần Quốc hội 60% GDP -> dư địa tài khóa & giải ngân đầu tư công (G) rất rộng.',
    status: 'safe',
    history: [
      { period: 'Q1/24', value: 36.8 },
      { period: 'Q2/24', value: 36.4 },
      { period: 'Q3/24', value: 35.8 },
      { period: 'Q4/24', value: 35.2 },
      { period: 'Q1/25', value: 34.5 },
      { period: 'Q2/25', value: 34.0 },
      { period: 'Q3/25', value: 33.8 },
      { period: 'Q4/25', value: 33.6 },
      { period: 'Q1/26', value: 32.0 },
      { period: 'Q2/26', value: 31.2 },
      { period: 'Q3/26', value: 30.5 },
    ],
    annualHistory: [
      { period: '2019', value: 43.4 },
      { period: '2020', value: 44.3 },
      { period: '2021', value: 42.7 },
      { period: '2022', value: 38.0 },
      { period: '2023', value: 37.0 },
      { period: '2024', value: 35.2 },
      { period: '2025', value: 33.6 },
      { period: '2026E', value: 28.3 },
    ],
    thresholds: [
      { label: 'Trần nợ công Quốc hội (60% GDP)', line: 60, tone: 'alert' },
    ],
  },
  {
    id: 'vn-bank-npl',
    region: 'VN',
    name: 'Nợ xấu nội bảng Hệ thống NH (NPL)',
    shortName: 'NPL Ngân hàng',
    value: 1.9,
    previousValue: 1.95,
    unit: '%',
    period: 'Cuối 2026 (Lưu ý bộ đệm dự phòng LLR)',
    source: 'NHNN / FiinRatings',
    thresholdNote:
      'Ngưỡng an toàn NPL < 3%; chú ý nợ tái cơ cấu, trích lập nhóm 5 và áp lực NIM.',
    status: 'safe',
    history: [
      { period: 'Q1/24', value: 2.15 },
      { period: 'Q2/24', value: 2.22 },
      { period: 'Q3/24', value: 2.18 },
      { period: 'Q4/24', value: 2.1 },
      { period: 'Q1/25', value: 2.08 },
      { period: 'Q2/25', value: 2.05 },
      { period: 'Q3/25', value: 2.0 },
      { period: 'Q4/25', value: 1.98 },
      { period: 'Q1/26', value: 1.96 },
      { period: 'Q2/26', value: 1.95 },
      { period: 'Q3/26', value: 1.9 },
    ],
    thresholds: [
      { label: 'Ngưỡng cảnh báo NPL (3,0%)', line: 3.0, tone: 'alert' },
    ],
  },
  {
    id: 'vn-iip',
    region: 'VN',
    name: 'Chỉ số Sản xuất Công nghiệp (IIP VN)',
    shortName: 'IIP VN',
    value: 18.55,
    previousValue: 14.98,
    unit: '% YoY',
    period: 'T11/26 (GSO/Algolab — 11T/26: +13,0%)',
    source: 'Cục Thống kê (GSO) · Algolab',
    thresholdNote:
      'IIP tăng 2 chữ số xác nhận động lực công nghiệp chế biến – chế tạo và đơn hàng xuất khẩu mạnh.',
    status: 'safe',
    history: [
      { period: 'T06/26', value: 12.71 },
      { period: 'T07/26', value: 14.47 },
      { period: 'T08/26', value: 14.41 },
      { period: 'T09/26', value: 16.65 },
      { period: 'T10/26', value: 14.98 },
      { period: 'T11/26', value: 18.55 },
    ],
    thresholds: [
      { label: 'Mục tiêu tăng trưởng công nghiệp (12%)', line: 12, tone: 'safe' },
    ],
  },
  {
    id: 'vn-retail',
    region: 'VN',
    name: 'Tổng mức bán lẻ HH & DV (VN)',
    shortName: 'Bán lẻ VN',
    value: 718.01,
    previousValue: 695.47,
    unit: 'nghìn tỷ VND',
    period: 'T11/26 (+16,7% YoY · GSO/Algolab)',
    source: 'Cục Thống kê (GSO) · Algolab',
    thresholdNote:
      'Sức mua nội địa phục hồi liên tiếp nửa cuối 2026 hỗ trợ doanh thu ngành bán lẻ & tiêu dùng.',
    status: 'safe',
    history: [
      { period: 'T06/26', value: 665.65 },
      { period: 'T07/26', value: 669.09 },
      { period: 'T08/26', value: 679.81 },
      { period: 'T09/26', value: 690.62 },
      { period: 'T10/26', value: 695.47 },
      { period: 'T11/26', value: 718.01 },
    ],
  },
  {
    id: 'us-gdp',
    region: 'US',
    name: 'Tăng trưởng GDP thực (Mỹ)',
    shortName: 'GDP thực Mỹ',
    value: 2.9,
    previousValue: 2.6,
    unit: '% YoY',
    period: 'Cuối 2026 (FOMC / BEA)',
    source: 'BEA / FRED / World Bank',
    thresholdNote:
      'Mỹ chiếm 30%–40% xuất khẩu VN; tăng trưởng Mỹ khỏe hỗ trợ đơn hàng NX nhưng giữ Fed cứng rắn.',
    worldBankCountry: 'USA',
    worldBankIndicator: 'NY.GDP.MKTP.KD.ZG',
    status: 'safe',
    history: [
      { period: 'Q1/24', value: 2.9 },
      { period: 'Q2/24', value: 3.0 },
      { period: 'Q3/24', value: 2.7 },
      { period: 'Q4/24', value: 2.5 },
      { period: 'Q1/25', value: 2.1 },
      { period: 'Q2/25', value: 2.4 },
      { period: 'Q3/25', value: 2.5 },
      { period: 'Q4/25', value: 2.5 },
      { period: 'Q1/26', value: 2.4 },
      { period: 'Q2/26', value: 2.6 },
      { period: 'Q3/26', value: 2.9 },
    ],
    annualHistory: [
      { period: '2019', value: 2.58 },
      { period: '2020', value: -2.16 },
      { period: '2021', value: 6.06 },
      { period: '2022', value: 2.51 },
      { period: '2023', value: 2.89 },
      { period: '2024', value: 2.8 },
      { period: '2025', value: 2.4 },
    ],
    thresholds: [
      { label: 'Mốc suy thoái (0%)', line: 0, tone: 'alert' },
    ],
  },
  {
    id: 'us-cpi',
    region: 'US',
    name: 'Lạm phát CPI / PCE (Mỹ)',
    shortName: 'CPI/PCE Mỹ',
    value: 3.73,
    previousValue: 3.72,
    unit: '% YoY',
    period: 'T11/26 (FRED CPIAUCSL YoY: 3,73% · T9: 3,72%)',
    source: 'BLS / FRED (CPIAUCSL)',
    thresholdNote:
      'Mục tiêu Fed quanh 2%; bật lại trên 3,5% buộc Fed duy trì hoặc tăng lãi suất.',
    worldBankCountry: 'USA',
    worldBankIndicator: 'FP.CPI.TOTL.ZG',
    status: 'alert',
    history: [
      { period: 'Q1/24', value: 3.5 },
      { period: 'Q2/24', value: 3.0 },
      { period: 'Q3/24', value: 2.4 },
      { period: 'Q4/24', value: 2.9 },
      { period: 'Q1/25', value: 2.8 },
      { period: 'Q2/25', value: 2.7 },
      { period: 'Q3/25', value: 2.9 },
      { period: 'Q4/25', value: 3.1 },
      { period: 'Q1/26', value: 3.2 },
      { period: 'Q3/26', value: 3.72 },
      { period: 'T11/26', value: 3.73 },
    ],
    annualHistory: [
      { period: '2019', value: 1.81 },
      { period: '2020', value: 1.23 },
      { period: '2021', value: 4.7 },
      { period: '2022', value: 8.0 },
      { period: '2023', value: 4.12 },
      { period: '2024', value: 2.95 },
      { period: '2025', value: 2.9 },
    ],
    thresholds: [
      { label: 'Mục tiêu Fed (2,0%)', line: 2.0, tone: 'safe' },
      { label: 'Vùng áp lực Fed thắt chặt (3,0%)', line: 3.0, tone: 'alert' },
    ],
  },
  {
    id: 'us-fed-rate',
    region: 'US',
    name: 'Lãi suất điều hành Fed (Fed Funds)',
    shortName: 'Fed Funds Rate',
    value: 4.13,
    previousValue: 3.88,
    unit: '%/năm',
    period: 'T12/26 (FOMC: 4,00%–4,25% · FRED T11: 3,88%)',
    source: 'Federal Reserve / FRED (FEDFUNDS)',
    thresholdNote:
      'Fed nâng lại lãi suất 09/12/2026 lên 4,00%–4,25% và dự báo tăng thêm năm 2027, gây áp lực tỷ giá EM.',
    status: 'watch',
    history: [
      { period: 'Q1/24', value: 5.33 },
      { period: 'Q2/24', value: 5.33 },
      { period: 'Q3/24', value: 5.13 },
      { period: 'Q4/24', value: 4.48 },
      { period: 'Q1/25', value: 4.33 },
      { period: 'Q2/25', value: 4.33 },
      { period: 'Q3/25', value: 4.08 },
      { period: 'Q4/25', value: 3.88 },
      { period: 'Q1/26', value: 3.63 },
      { period: 'Q3/26', value: 3.75 },
      { period: 'T12/26', value: 4.13 },
    ],
    thresholds: [
      { label: 'Ngưỡng gây áp lực vốn ngoại (4,0%)', line: 4.0, tone: 'watch' },
    ],
  },
  {
    id: 'us-10y',
    region: 'US',
    name: 'Lợi suất TPCP Mỹ 10 năm (US10Y)',
    shortName: 'US10Y Yield',
    value: 4.99,
    previousValue: 4.9,
    unit: '%/năm',
    period: '17/12/26 (FRED DGS10: 4,99%)',
    source: 'US Treasury / FRED (DGS10)',
    thresholdNote:
      'US10Y áp sát/vượt 5,0% làm tăng chi phí chiết khấu toàn cầu và thu hẹp phần bù rủi ro cổ phiếu.',
    status: 'alert',
    history: [
      { period: '07/12', value: 5.01 },
      { period: '09/12', value: 4.92 },
      { period: '10/12', value: 4.93 },
      { period: '11/12', value: 4.88 },
      { period: '14/12', value: 4.86 },
      { period: '15/12', value: 4.84 },
      { period: '16/12', value: 4.9 },
      { period: '17/12', value: 4.99 },
    ],
    thresholds: [
      { label: 'Ngưỡng cảnh báo định giá P/E (5,0%)', line: 5.0, tone: 'alert' },
    ],
  },
  {
    id: 'us-debt',
    region: 'US',
    name: 'Nợ công / GDP (Mỹ)',
    shortName: 'Nợ công Mỹ',
    value: 122.4,
    previousValue: 121.8,
    unit: '% GDP',
    period: '2026 (FRED / CBO)',
    source: 'US Treasury / FRED',
    thresholdNote:
      'Vượt 120% GDP với thâm hụt ngân sách ~5,8% GDP tạo áp lực lợi suất TPCP Mỹ dài hạn.',
    status: 'alert',
    history: [
      { period: 'Q1/24', value: 121.5 },
      { period: 'Q2/24', value: 120.0 },
      { period: 'Q3/24', value: 120.7 },
      { period: 'Q4/24', value: 120.8 },
      { period: 'Q1/25', value: 120.5 },
      { period: 'Q2/25', value: 120.6 },
      { period: 'Q3/25', value: 121.0 },
      { period: 'Q4/25', value: 121.2 },
      { period: 'Q1/26', value: 121.5 },
      { period: 'Q2/26', value: 121.8 },
      { period: 'Q3/26', value: 122.4 },
    ],
    thresholds: [
      { label: 'Mốc rủi ro dài hạn (120% GDP)', line: 120, tone: 'alert' },
    ],
  },
];

/**
 * Safely hydrates saved indicators from localStorage so older cached entries
 * automatically gain historical series & thresholds while preserving latest user edits.
 */
export function hydrateIndicators(
  saved: Partial<MacroIndicator>[] | null | undefined
): MacroIndicator[] {
  if (!Array.isArray(saved) || saved.length === 0) {
    return INITIAL_MACRO_INDICATORS;
  }

  return INITIAL_MACRO_INDICATORS.map((base) => {
    const match = saved.find((s) => s.id === base.id);
    if (!match) return base;

    const hasValidHistory =
      Array.isArray(match.history) && match.history.length >= 2;
    const latestValue =
      typeof match.value === 'number' && Number.isFinite(match.value)
        ? match.value
        : base.value;

    const history = hasValidHistory
      ? match.history!
      : base.history.map((pt, idx) =>
          idx === base.history.length - 1 ? { ...pt, value: latestValue } : pt
        );

    const prevPoint =
      history.length >= 2 ? history[history.length - 2].value : base.previousValue;

    return {
      ...base,
      ...match,
      value: history[history.length - 1].value,
      previousValue: prevPoint,
      history,
      annualHistory:
        Array.isArray(match.annualHistory) && match.annualHistory.length >= 2
          ? match.annualHistory
          : base.annualHistory,
      thresholds: base.thresholds,
    };
  });
}
