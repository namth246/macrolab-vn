import type { LogbookEntry, PresetScenario } from '../types/macro';

export const PRESET_SCENARIOS: PresetScenario[] = [
  {
    id: 'case-vat-8',
    title: 'Chính phủ giảm thuế VAT từ 10% xuống 8%',
    subtitle: 'Tình huống 1 (Doc 1) — Thay đổi Chính sách Tài khóa kích cầu',
    inputType: 'Thay đổi chính sách',
    date: '2025-06-01',
    eventSummary:
      'Quốc hội/Chính phủ ban hành chính sách tiếp tục giảm thuế giá trị gia tăng (VAT) từ 10% xuống 8% cho nhóm hàng hóa dịch vụ thiết yếu và tiêu dùng trong bối cảnh sức mua nội địa cần hỗ trợ.',
    macroAxis: 'AD',
    shifts: { adShift: 1, srasShift: 0, lrasShift: 0 },
    expectedSeason: 'spring',
    policyDirection:
      'Tài khóa mở rộng (giảm thuế T) hỗ trợ sức cầu nội địa; tiền tệ duy trì ổn định có kiểm soát.',
    beneficiarySectors: ['Bán lẻ & Tiêu dùng', 'Thương mại điện tử', 'Nhóm Chu kỳ'],
    riskSectors: ['Không đáng kể (theo dõi áp lực hụt thu ngắn hạn)'],
    equityAllocation: 70,
    defensiveAllocation: 30,
    marginGuidance:
      'Có thể duy trì tỷ trọng cổ phiếu khá cao (65%–75%), sử dụng margin nhẹ có chọn lọc ở cổ phiếu bán lẻ đầu ngành có nền tảng tài chính lành mạnh.',
    prefilledAnswers: {
      A1: {
        status: 'done',
        signal: 'positive',
        note: 'Nghị quyết chính thức của Quốc hội / Chính phủ và Bộ Tài chính.',
      },
      A2: {
        status: 'done',
        signal: 'positive',
        note: 'Chạm trực tiếp vào "ví tiền người mua" -> kích thích Tổng cầu (AD).',
      },
      A3: {
        status: 'done',
        signal: 'positive',
        note: 'Giá bán lẻ hạ nhiệt thúc đẩy cấu phần tiêu dùng hộ gia đình (C) -> AD dịch phải.',
      },
      A5: {
        status: 'done',
        signal: 'positive',
        note: 'Lan tỏa rộng tới tiêu dùng nội địa và tâm lý thị trường.',
      },
      B1: {
        status: 'done',
        signal: 'neutral',
        note: 'Nền kinh tế đang dưới sản lượng tiềm năng (Y < LRAS), kích cầu ít gây rủi ro lạm phát.',
      },
      B2: {
        status: 'done',
        signal: 'positive',
        note: 'CPI đang nằm trong vùng kiểm soát 2%–4%/năm.',
      },
      B3: {
        status: 'done',
        signal: 'neutral',
        note: 'PMI quanh vùng 50 điểm cần cú hích cầu nội địa.',
      },
      B4: {
        status: 'done',
        signal: 'positive',
        note: 'Chuyển giao tích cực từ Đông sang Xuân — kích cầu tạo tăng trưởng thật.',
      },
      C2: {
        status: 'done',
        signal: 'positive',
        note: 'Nợ công VN quanh 36%–37% GDP (trần 60%), dư địa tài khóa an toàn.',
      },
      C3: {
        status: 'done',
        signal: 'positive',
        note: 'Khơi thông vòng quay tiền Tầng 1 (hộ gia đình) và Tầng 2 (doanh nghiệp bán lẻ).',
      },
      D1: {
        status: 'done',
        signal: 'positive',
        note: 'Tâm lý thị trường tích cực hơn, hỗ trợ định giá nhóm tiêu dùng.',
      },
      E1: {
        status: 'done',
        signal: 'positive',
        note: 'Ưu tiên Bán lẻ, Tiêu dùng thiết yếu & không thiết yếu, Thương mại điện tử.',
      },
      F1: {
        status: 'done',
        signal: 'positive',
        note: 'Tăng tỷ trọng chọn lọc cổ phiếu bán lẻ đầu ngành lên 65%–75%.',
      },
    },
  },
  {
    id: 'case-oil-20',
    title: 'Giá xăng dầu thế giới và trong nước tăng 20% trong 1 tháng',
    subtitle: 'Tình huống 2 (Doc 1) — Tin tức Bất ngờ / Cú sốc cung chi phí đẩy',
    inputType: 'Tin tức bất ngờ',
    date: '2025-07-10',
    eventSummary:
      'Căng thẳng nguồn cung năng lượng toàn cầu đẩy giá dầu thô và giá xăng dầu trong nước tăng vọt 20% chỉ trong 1 tháng, làm đội chi phí logistics và sản xuất trên diện rộng.',
    macroAxis: 'SRAS',
    shifts: { adShift: 0, srasShift: -1, lrasShift: 0 },
    expectedSeason: 'stagflation',
    policyDirection:
      'Thu hẹp dư địa hạ lãi suất của NHTW; cảnh giác rủi ro lạm phát chi phí đẩy và áp lực nhập khẩu nhiên liệu lên tỷ giá.',
    beneficiarySectors: ['Năng lượng & Dầu khí', 'Hàng hóa cơ bản', 'Nhóm Phòng thủ'],
    riskSectors: ['Vận tải & Hàng không', 'Sản xuất thâm dụng năng lượng / Nhựa'],
    equityAllocation: 40,
    defensiveAllocation: 60,
    marginGuidance:
      'Hạ ngay tỷ lệ margin về mức an toàn (0%–10%), cắt giảm nhóm vận tải/sản xuất biên lãi mỏng, nâng tỷ trọng tiền mặt và cổ phiếu phòng thủ/năng lượng.',
    prefilledAnswers: {
      A1: {
        status: 'done',
        signal: 'negative',
        note: 'Xác nhận từ dữ liệu giá dầu Brent/WTI và kỳ điều hành Liên Bộ Công Thương – Tài chính.',
      },
      A2: {
        status: 'done',
        signal: 'negative',
        note: 'Chạm trực tiếp vào chi phí sản xuất và logistics -> Tổng cung ngắn hạn (SRAS).',
      },
      A4: {
        status: 'done',
        signal: 'negative',
        note: 'Cú sốc chi phí đầu vào làm đường SRAS dịch mạnh sang trái.',
      },
      A5: {
        status: 'done',
        signal: 'negative',
        note: 'Phạm vi lan tỏa toàn hệ thống, ảnh hưởng trực tiếp tới biên lợi nhuận và CPI.',
      },
      B2: {
        status: 'done',
        signal: 'negative',
        note: 'Xăng dầu thuộc "pha nhanh" trong chuỗi truyền dẫn giá cả, sớm đẩy CPI vượt vùng 4%–5%.',
      },
      B4: {
        status: 'done',
        signal: 'negative',
        note: 'Cảnh báo rõ rủi ro Đình lạm (Stagflation): sản lượng bị ép giảm trong khi giá leo thang.',
      },
      C1: {
        status: 'done',
        signal: 'negative',
        note: 'NHTW rơi vào thế tiến thoái lưỡng nan, khó hạ lãi suất tiếp để hỗ trợ tăng trưởng.',
      },
      C5: {
        status: 'done',
        signal: 'negative',
        note: 'Chi phí nhập khẩu nhiên liệu tăng có thể gây áp lực lên cán cân thương mại và tỷ giá.',
      },
      D1: {
        status: 'done',
        signal: 'negative',
        note: 'Rủi ro nén định giá P/E và thu hẹp biên lợi nhuận doanh nghiệp toàn thị trường.',
      },
      E1: {
        status: 'done',
        signal: 'negative',
        note: 'Hưởng lợi: Dầu khí, Năng lượng. Chịu thiệt: Vận tải, Hàng không, Nhựa/sản xuất.',
      },
      E2: {
        status: 'done',
        signal: 'negative',
        note: 'Loại bỏ doanh nghiệp không có pricing power, không chuyển được giá xăng dầu sang giá bán.',
      },
      F2: {
        status: 'done',
        signal: 'negative',
        note: 'Hạ margin khẩn trương để tránh áp lực bán tháo khi thị trường định giá lại.',
      },
    },
  },
  {
    id: 'case-quarterly-data',
    title: 'Công bố Bộ số liệu Vĩ mô Quý mới (PMI 49,8 & CPI 3,6%–4,5%)',
    subtitle: 'Tình huống 3 (Doc 1) — Số liệu Định kỳ (Bài tập 2 phút mỗi quý)',
    inputType: 'Số liệu định kỳ',
    date: '2025-05-15',
    eventSummary:
      'Tổng cục Thống kê & S&P Global công bố số liệu mới: GDP quý 1–2 phục hồi nhưng PMI tháng 5/2025 lùi về 49,8 điểm (< 50), CPI dự báo quanh 3,6%–4,5%, tín dụng cần thúc đẩy thêm.',
    macroAxis: 'AD',
    shifts: { adShift: -1, srasShift: 0, lrasShift: 0 },
    expectedSeason: 'autumn',
    policyDirection:
      'Duy trì chính sách tiền tệ nới lỏng có kiểm soát gắn với ổn định tỷ giá, đồng thời đẩy mạnh giải ngân đầu tư công (G).',
    beneficiarySectors: ['Đầu tư công & Hạ tầng', 'Nhóm Phòng thủ (Điện, Nước, Tiêu dùng thiết yếu)'],
    riskSectors: ['Bất động sản đầu cơ', 'Doanh nghiệp đòn bẩy nợ cao'],
    equityAllocation: 50,
    defensiveAllocation: 50,
    marginGuidance:
      'Giữ thế cân bằng thận trọng (50/50), hạn chế tối đa margin, tập trung mã đầu ngành có dòng tiền ổn định và hưởng lợi đầu tư công.',
    prefilledAnswers: {
      A1: {
        status: 'done',
        signal: 'neutral',
        note: 'Số liệu chính thống từ GSO, S&P Global (PMI) và NHNN.',
      },
      B1: {
        status: 'done',
        signal: 'neutral',
        note: 'GDP tăng trưởng nhưng vẫn cần theo dõi độ bền sức cầu thực so với tiềm năng.',
      },
      B2: {
        status: 'done',
        signal: 'neutral',
        note: 'CPI quanh 3,6%–4,5%, áp sát ngưỡng trên của vùng kiểm soát 2%–4%.',
      },
      B3: {
        status: 'done',
        signal: 'negative',
        note: 'PMI đạt 49,8 điểm (< 50) báo hiệu khu vực sản xuất tạm chững lại.',
      },
      B4: {
        status: 'done',
        signal: 'negative',
        note: 'Nghiêng về Mùa Thu / giao thoa thận trọng — cần phòng thủ chọn lọc.',
      },
      C2: {
        status: 'done',
        signal: 'positive',
        note: 'Đầu tư công (G) là động lực bù đắp quan trọng với nợ công thấp (~36%–37% GDP).',
      },
      C4: {
        status: 'done',
        signal: 'neutral',
        note: 'Theo dõi chặt NPL (< 3%) và trích lập dự phòng nợ nhóm 5 tại các ngân hàng.',
      },
      C5: {
        status: 'done',
        signal: 'neutral',
        note: 'Kiểm tra dự trữ ngoại hối (3–6 tháng nhập khẩu) và đà bán ròng khối ngoại FII.',
      },
      D2: {
        status: 'done',
        signal: 'neutral',
        note: 'Xác suất cao thị trường vận động Sóng Sideway tích lũy, phân hóa mạnh theo ngành.',
      },
      E1: {
        status: 'done',
        signal: 'neutral',
        note: 'Ưu tiên Đầu tư công & Phòng thủ; hạn chế BĐS đầu cơ và cổ phiếu nợ cao.',
      },
    },
  },
  {
    id: 'case-fed-rate-fx',
    title: 'Fed giữ lãi suất cao kéo dài, DXY tăng gây áp lực tỷ giá USD/VND',
    subtitle: 'Tình huống thực chiến bổ sung — Tác động đối ngoại & Tỷ giá',
    inputType: 'Tin tức bất ngờ',
    date: '2026-03-18',
    eventSummary:
      'Cục Dự trữ Liên bang Mỹ (Fed) phát tín hiệu trì hoãn hạ lãi suất do PCE lõi neo cao; chỉ số USD mạnh lên khiến dòng vốn FII rút ròng khỏi các thị trường mới nổi và tỷ giá USD/VND áp sát vùng nhạy cảm.',
    macroAxis: 'AD',
    shifts: { adShift: -1, srasShift: -1, lrasShift: 0 },
    expectedSeason: 'autumn',
    policyDirection:
      'NHNN có thể dùng OMO (phát hành tín phiếu) hút bớt thanh khoản ngắn hạn và bán ngoại tệ can thiệp để ổn định tỷ giá, hạn chế dư địa nới lỏng thêm.',
    beneficiarySectors: ['Nhóm Xuất khẩu (doanh thu USD)', 'Nhóm Phòng thủ'],
    riskSectors: ['Doanh nghiệp vay nợ USD cao', 'Nhóm nhạy cảm lãi suất / Chứng khoán đòn bẩy'],
    equityAllocation: 45,
    defensiveAllocation: 55,
    marginGuidance:
      'Hạ đòn bẩy margin, tránh các doanh nghiệp có nợ vay ngoại tệ USD lớn hoặc biên lãi phụ thuộc nguyên liệu nhập khẩu.',
    prefilledAnswers: {
      A1: {
        status: 'done',
        signal: 'negative',
        note: 'Biên bản họp FOMC của Fed và diễn biến tỷ giá liên ngân hàng NHNN.',
      },
      A2: {
        status: 'done',
        signal: 'negative',
        note: 'Tác động kép: dòng vốn ngoại rút làm thu hẹp thanh khoản (AD) và hàng nhập khẩu đắt hơn (SRAS).',
      },
      C1: {
        status: 'done',
        signal: 'negative',
        note: 'NHNN phải cân nhắc hút tiền qua OMO hoặc giữ mặt bằng lãi suất để bảo vệ đồng nội tệ.',
      },
      C5: {
        status: 'done',
        signal: 'negative',
        note: 'Áp lực lên dòng vốn FII và dự trữ ngoại hối (cần giữ vững mốc 3–6 tháng nhập khẩu).',
      },
      D1: {
        status: 'done',
        signal: 'negative',
        note: 'Khối ngoại bán ròng và lợi suất USD cao gây áp lực nén định giá P/E ngắn hạn.',
      },
      E2: {
        status: 'done',
        signal: 'negative',
        note: 'Rà soát loại bỏ doanh nghiệp nợ USD cao và nhập khẩu nguyên liệu lớn.',
      },
    },
  },
  {
    id: 'case-sbv-bill-fx-ceiling',
    title: 'NHNN phát hành Tín phiếu SBV-bill khi tỷ giá chạm Trần ±5% & FX sát 85 tỷ USD',
    subtitle: 'Tình huống 5 (Bản 36 bài) — Bộ ba Bất khả thi & Hành lang 6 công cụ TT2 → TT1',
    inputType: 'Thay đổi chính sách',
    date: '2026-12-10',
    eventSummary:
      'Tỷ giá USD/VND áp sát Trần biên độ ±5% trong khi dự trữ ngoại hối quanh ngưỡng cảnh báo đỏ 80–85 tỷ USD (~3 tháng nhập khẩu). NHNN phát hành Tín phiếu SBV-bill hút bớt VND dư thừa trên Thị trường 2 nhưng vẫn giữ Trần OMO để hỗ trợ thanh khoản hệ thống.',
    macroAxis: 'AD',
    shifts: { adShift: -1, srasShift: 0, lrasShift: 0 },
    regulatorPriority: 'fx',
    corridorSignal: 'sbv-bill',
    yieldCurveState: 'flat',
    expectedSeason: 'autumn',
    policyDirection:
      'Kích hoạt 3 lớp can thiệp tỷ giá theo Bộ ba bất khả thi: dùng Sàn mềm SBV-bill kéo lãi suất liên ngân hàng TT2 lên nhằm giữ chênh lệch VND–USD, hạn chế bán ồ ạt dự trữ ngoại hối.',
    beneficiarySectors: ['Nhóm Xuất khẩu', 'Nhóm Phòng thủ (Điện, Nước, Y tế)'],
    riskSectors: ['Doanh nghiệp đòn bẩy nợ cao / Nợ USD', 'Nhóm Chu kỳ (Thép, VLXD, BĐS)'],
    equityAllocation: 45,
    defensiveAllocation: 55,
    marginGuidance:
      'Hạ tỷ lệ margin ngay vì lãi suất TT2 nhích lên sẽ thu hẹp định giá P/E ngắn hạn; tránh DN vay nợ USD và ưu tiên mã xuất khẩu có doanh thu ngoại tệ.',
    prefilledAnswers: {
      A1: {
        status: 'done',
        signal: 'negative',
        note: 'Kết quả đấu thầu Tín phiếu NHNN (SBV-bill) và tỷ giá trung tâm NHNN công bố hằng ngày.',
      },
      A2: {
        status: 'done',
        signal: 'negative',
        note: 'Hút thanh khoản VND trên TT2 làm thắt chặt điều kiện tài chính ngắn hạn -> AD dịch trái.',
      },
      C1: {
        status: 'done',
        signal: 'negative',
        note: 'NHNN nhích Sàn mềm SBV-bill kéo lãi suất TT2 tăng, giữ Trần OMO tránh đứt gãy thanh khoản.',
      },
      C5: {
        status: 'done',
        signal: 'negative',
        note: 'Dự trữ FX sát mốc đỏ IMF (3 tháng NK ~85 tỷ USD) -> không thể bán USD kéo dài, buộc hy sinh một phần độc lập tiền tệ.',
      },
      D1: {
        status: 'done',
        signal: 'negative',
        note: 'Tâm lý thị trường nhạy cảm với tin hút tiền qua tín phiếu, P/E chịu áp lực nén ngắn hạn.',
      },
      E2: {
        status: 'done',
        signal: 'negative',
        note: 'Loại trừ doanh nghiệp nợ ngoại tệ USD cao và vay lãi thả nổi lớn.',
      },
      F2: {
        status: 'done',
        signal: 'negative',
        note: 'Hạ margin về mức an toàn, giữ tiền mặt linh hoạt chờ tỷ giá hạ nhiệt.',
      },
    },
  },
  {
    id: 'case-yield-curve-inverted',
    title: 'Đường cong Lợi suất TPCP chuyển từ Phẳng sang Đảo ngược giữa lúc PMI < 50',
    subtitle: 'Tình huống 6 (Bản 36 bài) — Chỉ báo sớm suy thoái & Xoay trục Trái phiếu dài hạn',
    inputType: 'Số liệu định kỳ',
    date: '2026-12-12',
    eventSummary:
      'Lợi suất Trái phiếu Chính phủ kỳ hạn 10 năm giảm xuống thấp hơn kỳ hạn 1–2 năm (Đảo ngược) song song với PMI dưới 50 điểm 2 tháng liên tiếp — dòng tiền lớn đặt cược NHTW sẽ sớm phải cắt giảm mạnh lãi suất.',
    macroAxis: 'AD',
    shifts: { adShift: -1, srasShift: 0, lrasShift: 0 },
    regulatorPriority: 'growth',
    corridorSignal: 'neutral',
    yieldCurveState: 'inverted',
    expectedSeason: 'autumn',
    policyDirection:
      'Thị trường trái phiếu đang định giá trước chu kỳ cắt giảm lãi suất; theo dõi bước chuyển từ Mùa Thu sang Mùa Đông nới lỏng tiền tệ & tài khóa nghịch chu kỳ.',
    beneficiarySectors: ['Nhóm Phòng thủ (Điện, Nước, Y tế)', 'Đầu tư công & Hạ tầng'],
    riskSectors: ['Nhóm Chu kỳ (Thép, VLXD, BĐS)', 'Doanh nghiệp đòn bẩy nợ cao / Nợ USD'],
    equityAllocation: 35,
    defensiveAllocation: 65,
    marginGuidance:
      'Tuyệt đối không dùng margin bắt đáy cổ phiếu chu kỳ sớm; chuyển mạnh phần phòng thủ sang Trái phiếu chính phủ kỳ hạn dài (tăng giá khi lãi suất hạ) và một phần Vàng.',
    prefilledAnswers: {
      A1: {
        status: 'done',
        signal: 'negative',
        note: 'Dữ liệu lợi suất TPCP các kỳ hạn 1Y–2Y–5Y–10Y và khảo sát PMI S&P Global.',
      },
      B3: {
        status: 'done',
        signal: 'negative',
        note: 'PMI duy trì dưới mốc 50 xác nhận sản xuất và đơn hàng đang thu hẹp.',
      },
      B4: {
        status: 'done',
        signal: 'negative',
        note: 'Mùa Thu nặng tiến gần Mùa Đông suy giảm — ưu tiên bảo toàn vốn trước.',
      },
      D3: {
        status: 'done',
        signal: 'negative',
        note: 'Đường cong lợi suất Đảo ngược: giá trái phiếu dài hạn hưởng lợi mạnh ngược chiều khi NHTW hạ lãi suất.',
      },
      F1: {
        status: 'done',
        signal: 'neutral',
        note: 'Giảm cổ phiếu về 35%, nâng phòng thủ 65% (ưu tiên trái phiếu kỳ hạn dài chất lượng cao & tiền mặt).',
      },
    },
  },
  {
    id: 'case-bank-run-mb-m2',
    title: 'Tin đồn ngân hàng yếu bị rút tiền (Bank Run) & NHNN bơm thanh khoản khẩn cấp',
    subtitle: 'Tình huống 7 (Bản 36 bài) — Phân biệt Tiền mạnh MB vs. Cung tiền M2 để trấn an KH',
    inputType: 'Tin tức bất ngờ',
    date: '2026-12-15',
    eventSummary:
      'Xuất hiện làn sóng rút tiền cục bộ tại một ngân hàng yếu khiến NHNN phải bơm thanh khoản khẩn cấp (tăng mạnh Tiền mạnh MB). Nhiều khách hàng lo lắng hỏi liệu "bơm tiền ồ ạt thế này có gây siêu lạm phát hay không?".',
    macroAxis: 'AD',
    shifts: { adShift: -1, srasShift: 0, lrasShift: 0 },
    regulatorPriority: 'growth',
    corridorSignal: 'refinance-stress',
    yieldCurveState: 'flat',
    expectedSeason: 'autumn',
    policyDirection:
      'NHNN đóng vai trò Người cho vay cuối cùng (bơm MB bù phần dự trữ R bị rút hụt), bảo vệ hệ thống thanh toán; vòng quay tín dụng chưa mở rộng nên M2 không phình to gây lạm phát.',
    beneficiarySectors: ['Nhóm Phòng thủ (Điện, Nước, Y tế)', 'Tài chính – Ngân hàng'],
    riskSectors: ['Doanh nghiệp đòn bẩy nợ cao / Nợ USD'],
    equityAllocation: 45,
    defensiveAllocation: 55,
    marginGuidance:
      'Trấn an khách hàng không hoảng loạn mua đuổi tài sản vì sợ siêu lạm phát giả; hạ margin ngắn hạn, ưu tiên ngân hàng lớn có CIR < 40%, NPL < 3% và thanh khoản dồi dào.',
    prefilledAnswers: {
      A1: {
        status: 'done',
        signal: 'negative',
        note: 'Đối chiếu thông cáo chính thức của NHNN về đảm bảo quyền lợi người gửi tiền và thanh khoản hệ thống.',
      },
      A5: {
        status: 'done',
        signal: 'negative',
        note: 'Tác động trực tiếp vào trục Niềm tin thị trường; cần đánh giá rủi ro lan tỏa hệ thống.',
      },
      C1: {
        status: 'done',
        signal: 'neutral',
        note: 'NHNN bơm thanh khoản khẩn cấp (OMO / Tái cấp vốn) để ổn định Thị trường 2.',
      },
      C3: {
        status: 'done',
        signal: 'neutral',
        note: 'MB tăng chỉ để bù dự trữ R bị rút hụt trong bank run; tiền gửi D & vòng quay tín dụng không tăng -> M2 không tự gây lạm phát.',
      },
      C4: {
        status: 'done',
        signal: 'negative',
        note: 'Rà soát ngay sức khỏe ngân hàng: tránh ngân hàng nhỏ NPL > 3%, CIR > 50%; ưu tiên Big4/đầu ngành bộ đệm dự phòng dày.',
      },
      F2: {
        status: 'done',
        signal: 'negative',
        note: 'Giữ tâm lý bình tĩnh, hạ margin tránh rung lắc tâm lý đám đông ngắn hạn.',
      },
    },
  },
];

export const INITIAL_LOGBOOK_ENTRIES: LogbookEntry[] = [
  {
    id: 'log-2025-05-15',
    date: '2025-05-15',
    inputType: 'Số liệu định kỳ',
    eventTitle: 'PMI tháng 5/2025 đạt 49,8 điểm; CPI quanh 3,6%–4,5%',
    macroImpact: 'AD dưới tiềm năng (Y < LRAS)',
    season: 'autumn',
    seasonLabel: 'Mùa Thu / Chậm lại',
    policyDirection: 'Duy trì nới lỏng có kiểm soát, đẩy đầu tư công (G)',
    beneficiarySectors: 'Đầu tư công, Tiêu dùng thiết yếu',
    riskSectors: 'BĐS đầu cơ, Ngành đòn bẩy cao',
    portfolioAndMargin:
      'Giữ tỷ trọng vừa phải, hạn chế margin, chọn lọc mã đầu ngành',
    clientStatus: 'Đã gửi KH',
    netScore: -1,
    completedCount: 10,
    briefText:
      '1. Tóm tắt Tín hiệu: PMI tháng 5/2025 đạt 49,8 điểm (< 50), CPI quanh 3,6%–4,5% -> sức cầu sản xuất tạm chững.\n2. Bối cảnh Vĩ mô: Nền kinh tế nghiêng về Mùa Thu thận trọng, sản lượng dưới tiềm năng.\n3. Chính sách & Dòng tiền: NHNN giữ mặt bằng lãi suất ổn định, Chính phủ đẩy mạnh giải ngân đầu tư công (G).\n4. Phân hóa Nhóm ngành: Hưởng lợi: Đầu tư công, Tiêu dùng thiết yếu. Thận trọng: BĐS đầu cơ, DN đòn bẩy cao.\n5. Hành động Danh mục: Giữ tỷ trọng vừa phải (50/50), hạn chế margin, tập trung mã đầu ngành.',
  },
  {
    id: 'log-2025-06-01',
    date: '2025-06-01',
    inputType: 'Thay đổi chính sách',
    eventTitle: 'Chính phủ giảm thuế VAT từ 10% xuống 8%',
    macroImpact: 'AD dịch phải (tăng C)',
    season: 'spring',
    seasonLabel: 'Mùa Xuân (Chuyển Đông sang Xuân)',
    policyDirection: 'Tài khóa mở rộng (giảm T)',
    beneficiarySectors: 'Bán lẻ, Tiêu dùng, TMĐT',
    riskSectors: 'Không đáng kể',
    portfolioAndMargin: 'Tăng tỷ trọng chọn lọc nhóm bán lẻ nội địa',
    clientStatus: 'Đã gửi KH',
    netScore: 10,
    completedCount: 13,
    briefText:
      '1. Tóm tắt Tín hiệu: Giảm thuế VAT từ 10% xuống 8% tác động trực tiếp vào ví tiền người mua, kéo Tổng cầu (AD) dịch phải.\n2. Bối cảnh Vĩ mô: Sản lượng còn dư địa (Y < LRAS), CPI trong ngưỡng 2%–4% -> kích cầu tạo tăng trưởng thật.\n3. Chính sách & Dòng tiền: Tài khóa mở rộng khơi thông vòng quay tiền Tầng 1 và Tầng 2.\n4. Phân hóa Nhóm ngành: Hưởng lợi trực tiếp là Bán lẻ, Tiêu dùng nội địa và TMĐT.\n5. Hành động Danh mục: Tăng tỷ trọng chọn lọc cổ phiếu bán lẻ đầu ngành có nền tảng tài chính lành mạnh.',
  },
  {
    id: 'log-2025-07-10',
    date: '2025-07-10',
    inputType: 'Tin tức bất ngờ',
    eventTitle: 'Giá xăng dầu tăng 20% trong 1 tháng',
    macroImpact: 'SRAS ngắn hạn dịch trái',
    season: 'stagflation',
    seasonLabel: 'Rủi ro Đình lạm (Stagflation)',
    policyDirection: 'Thu hẹp dư địa hạ lãi suất',
    beneficiarySectors: 'Dầu khí, Năng lượng',
    riskSectors: 'Vận tải, Hàng không, Nhựa',
    portfolioAndMargin: 'Hạ margin, giảm tỷ trọng vận tải, tăng phòng thủ',
    clientStatus: 'Chờ rà soát',
    netScore: -12,
    completedCount: 12,
    briefText:
      '1. Tóm tắt Tín hiệu: Giá xăng dầu tăng 20% trong 1 tháng là cú sốc chi phí toàn hệ thống, kéo SRAS dịch trái.\n2. Bối cảnh Vĩ mô: Xăng dầu thuộc pha nhanh trong chuỗi giá cả, đẩy rủi ro Đình lạm (Stagflation).\n3. Chính sách & Dòng tiền: Thu hẹp dư địa hạ lãi suất của NHTW, gia tăng rủi ro nén P/E.\n4. Phân hóa Nhóm ngành: Hưởng lợi: Dầu khí, Năng lượng. Rủi ro: Vận tải, Hàng không, Nhựa.\n5. Hành động Danh mục: Hạ margin ngay, loại bỏ mã biên lãi mỏng và tăng tỷ trọng phòng thủ.',
  },
];
