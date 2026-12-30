import type { NewsPresetSample } from '../types/newsAnalyzer';

/**
 * Real, verified macro & monetary policy news presets synced via Exa MCP & Firecrawl MCP
 * for the week of 14–19 Dec 2026.
 */
export const NEWS_PRESET_SAMPLES: NewsPresetSample[] = [
  {
    id: 'preset-fed-williams-ai-inflation',
    badge: 'Trục 1 · Mỹ & Dòng vốn',
    article: {
      url: 'https://www.cnbc.com/2026/12/18/fed-williams-ai-inflation-interest-rates.html',
      title:
        'New York Fed President Williams says AI-driven inflation likely will require higher interest rates',
      source: 'CNBC',
      publishedAt: '2026-12-18',
      description:
        'Chủ tịch Fed New York John Williams nhận định đầu tư và chi tiêu liên quan đến AI đang tạo cú sốc cầu dai dẳng đẩy giá cả tăng, đòi hỏi mặt bằng lãi suất cao hơn sau đợt nâng lãi suất tháng 12 lên 4,00%–4,25%.',
      content:
        'New York Federal Reserve President John Williams said Friday that artificial intelligence is creating demand in the economy that is driving up prices and likely will require higher interest rates.\n\n"We\'re seeing a pretty significant and more persistent demand shock through the AI-related investments and spending, which is pushing up consumer and business prices quite a bit," Williams told CNBC\'s Squawk Box. "I think that\'s going to lead to more inflationary pressures over the next couple of years."\n\nNational Economic Council Director Kevin Hassett noted that the full-year CPI inflation rate was 3.7% in November, while arguing supply shocks from tariffs and energy are waning. However, Williams and Chicago Fed President Austan Goolsbee remain concerned about demand-driven inflation running above the Fed\'s 2% target for nearly six years.\n\nThe remarks come just over a week after the FOMC voted unanimously to raise the central bank\'s benchmark rate by a quarter percentage point to 4%–4.25%. Markets are pricing in an 85% probability of another rate hike at the January 2027 meeting, according to CME Group\'s FedWatch tool.',
      wordCount: 175,
    },
  },
  {
    id: 'preset-sbv-omo-swap-fx',
    badge: 'Trục 2 · Tiền tệ VN',
    article: {
      url: 'https://thoibaotaichinhvietnam.vn/thi-truong-tien-te-tuan-14-18-12-lai-suat-qua-dem-ve-sat-2-du-hut-rong-hon-51-000-ty-dong-tiep-tuc-hoan-doi-1-ty-usd-208735.html',
      title:
        'Thị trường tiền tệ tuần 14 - 18/12: Lãi suất qua đêm về sát 2% dù hút ròng hơn 51.000 tỷ đồng, tiếp tục hoán đổi 1 tỷ USD',
      source: 'Thời báo Tài chính Việt Nam',
      publishedAt: '2026-12-19',
      description:
        'NHNN hút ròng hơn 15.169 tỷ đồng qua OMO (nâng tổng hút ròng 3 tuần lên 51.527 tỷ đồng), đồng thời hoán đổi 1 tỷ USD kỳ hạn 63 ngày; tỷ giá trung tâm lập đỉnh lịch sử 25.725 đồng/USD khi DXY vượt 106 điểm.',
      content:
        'Tính chung cả tuần 14–18/12, Ngân hàng Nhà nước (NHNN) hút ròng 15.169,83 tỷ đồng trên kênh thị trường mở (OMO), đánh dấu tuần hút ròng thứ ba liên tiếp với tổng giá trị hút ròng đạt 51.527,13 tỷ đồng. Trên thị trường liên ngân hàng, chốt phiên 17/12, lãi suất VND qua đêm giảm về 2,16%/năm, nhưng kỳ hạn 3 tháng tăng 0,36 điểm phần trăm lên 8,17%/năm cho thấy nhu cầu cân đối vốn cuối năm.\n\nNgày 16/12, NHNN tiếp tục giao dịch hoán đổi USD/VND quy mô tối đa 1 tỷ USD kỳ hạn 63 ngày, dự kiến cung ứng thêm 24.465 tỷ đồng cho hệ thống ngân hàng. Chứng khoán Yuanta nhận định trong bối cảnh tín dụng tăng tốc vào cao điểm giải ngân cuối năm, áp lực thanh khoản kỳ hạn dài vẫn hiện hữu.\n\nTrên thị trường ngoại hối, tỷ giá trung tâm chốt tuần ở mức 25.725 VND/USD (+36 đồng), neo vùng cao lịch sử; Vietcombank niêm yết 25.840 - 26.250 VND/USD, còn thị trường tự do tăng lên 26.250 - 26.290 VND/USD. Chỉ số DXY tăng lên 106,12 điểm khi CME FedWatch định giá hơn 80% khả năng Fed nâng lãi suất thêm 25 bps vào tháng 1/2027, tạo thách thức lớn cho điều hành tỷ giá và lãi suất.',
      wordCount: 204,
    },
  },
  {
    id: 'preset-real-economy-gdp-fdi',
    badge: 'Trục 3 · Kinh tế thực',
    article: {
      url: 'https://nhipsongkinhdoanh.vn/nhieu-to-chuc-danh-gia-lac-quan-tang-truong-kinh-te-viet-nam-nam-2026-36299.htm',
      title:
        'Nhiều tổ chức đánh giá lạc quan tăng trưởng kinh tế Việt Nam năm 2026',
      source: 'Nhịp Sống Kinh Doanh',
      publishedAt: '2026-12-19',
      description:
        'Sản xuất công nghiệp (IIP +18,6% YoY), xuất khẩu, giải ngân đầu tư công (83,5% kế hoạch) và vốn FDI thực hiện (26,8 tỷ USD) tiếp tục là động lực đưa dự báo GDP 2026 của WB, ADB, MBS lên 9–9,5%.',
      content:
        'Tháng 11/2026, chỉ số sản xuất công nghiệp (IIP) tăng 18,6% so với cùng kỳ, lũy kế 11 tháng tăng 13%; chỉ số PMI ngành sản xuất đạt 52,1 điểm, duy trì trên ngưỡng 50 điểm tháng thứ 17 liên tiếp. Kim ngạch xuất khẩu tháng 11 đạt 65,32 tỷ USD (+66,1% YoY), giúp cán cân thương mại xuất siêu 4,24 tỷ USD.\n\nDòng vốn FDI thực hiện 11 tháng đạt 26,8 tỷ USD (+13,6% YoY), cao nhất cùng kỳ 5 năm qua; tổng vốn FDI đăng ký đạt 58,1 tỷ USD (+72,5% YoY). Cùng với đó, giải ngân đầu tư công đến hết tháng 11 đạt gần 809,4 nghìn tỷ đồng (+46,3% YoY), bằng 83,5% kế hoạch Thủ tướng Chính phủ giao.\n\nTổng mức bán lẻ hàng hóa và doanh thu dịch vụ tiêu dùng tháng 11 đạt 718 nghìn tỷ đồng (+16,7% YoY). Trên nền tảng đó, WB dự báo GDP Việt Nam năm 2026 tăng 9,2%, ADB nâng dự báo lên 9%, còn MBS Research dự báo tăng 9–9,5% với CPI bình quân 4,3–4,4%.',
      wordCount: 173,
    },
  },
];
