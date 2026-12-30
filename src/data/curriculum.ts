import type {
  GlossaryItem,
  HistoricalCrisis,
  LearningStage,
  SectorProfile,
  VietnamMilestone,
} from '../types/macro';

export const SECTOR_PROFILES: SectorProfile[] = [
  {
    id: 'cyclicals',
    name: 'Nhóm Chu kỳ',
    examples: 'Thép, Vật liệu xây dựng, Xây dựng, BĐS, Ô tô, Hàng tiêu dùng bền, Du lịch – Hàng không',
    favorableSeasons: ['spring', 'winter'],
    unfavorableSeasons: ['autumn', 'stagflation'],
    favorableSignal:
      'Mùa Xuân và chuyển từ Đông sang Xuân; tổng cầu (AD) tăng, lãi suất giảm, tín dụng nới lỏng.',
    pressureSignal:
      'Mùa Thu, Mùa Đông sâu hoặc Đình lạm; lãi suất cao, tín dụng siết chặt, sức mua co lại.',
    advisoryNote:
      'Lợi nhuận biến động mạnh theo chu kỳ; theo sát GDP, PMI, lãi suất để vào đúng sóng và thoát trước khi quá nhiệt.',
  },
  {
    id: 'banking',
    name: 'Tài chính – Ngân hàng',
    examples: 'Ngân hàng thương mại (Big4 & Tư nhân), Công ty Chứng khoán',
    favorableSeasons: ['spring'],
    unfavorableSeasons: ['autumn', 'stagflation'],
    favorableSignal:
      'Đầu Mùa Xuân (tín dụng đổi chiều dương, nhu cầu vay mở rộng) và tăng trưởng ổn định.',
    pressureSignal:
      'Lạm phát tăng đột biến làm kẹp NIM (lãi huy động tăng nhanh hơn lãi cho vay) hoặc BĐS đóng băng đẩy nợ xấu NPL tăng.',
    advisoryNote:
      'Soi kỹ bộ 3 chỉ số: NIM (Big4 ~3%, tư nhân 4%–5%), CIR (< 40% tốt, > 50% cảnh báo) và NPL (< 3%, lưu ý nợ nhóm 5 trích lập gần 100%).',
  },
  {
    id: 'defensive',
    name: 'Nhóm Phòng thủ',
    examples: 'Điện, Nước, Thực phẩm thiết yếu, Sữa, Y tế – Dược phẩm',
    favorableSeasons: ['autumn', 'winter', 'stagflation'],
    unfavorableSeasons: ['summer'],
    favorableSignal:
      'Mùa Thu, Mùa Đông và Đình lạm; kinh tế suy giảm nhưng người dân vẫn phải tiêu dùng nhu yếu phẩm.',
    pressureSignal:
      'Mùa Xuân và Mùa Hạ (không giảm mạnh nhưng thường tăng chậm hơn nhóm chu kỳ).',
    advisoryNote:
      'Ưu tiên doanh nghiệp có tính độc quyền hoặc sản phẩm không thể thay thế để bảo toàn danh mục khi thị trường điều chỉnh.',
  },
  {
    id: 'public-investment',
    name: 'Hưởng lợi Đầu tư công',
    examples: 'Hạ tầng giao thông, Xi măng, Đá xây dựng, Nhựa đường, Hạ tầng năng lượng',
    favorableSeasons: ['winter', 'spring', 'autumn'],
    unfavorableSeasons: ['summer'],
    favorableSignal:
      'Chính phủ thực hiện chính sách tài khóa nghịch chu kỳ mở rộng (tăng chi đầu tư phát triển G: cao tốc, sân bay, cảng biển, lưới điện).',
    pressureSignal:
      'Chính phủ thắt chặt tài khóa khi kinh tế quá nóng (cắt giảm, giãn hoãn giải ngân đầu tư công để hạ nhiệt lạm phát).',
    advisoryNote:
      'Theo sát tiến độ giải ngân thực tế (chi đầu tư phát triển vs chi thường xuyên) và biên lãi gộp trước biến động giá vật liệu.',
  },
  {
    id: 'exports',
    name: 'Nhóm Xuất khẩu',
    examples: 'Dệt may, Thủy sản, Gỗ, Điện tử – Linh kiện',
    favorableSeasons: ['spring', 'summer'],
    unfavorableSeasons: ['autumn', 'stagflation'],
    favorableSignal:
      'Kinh tế đối tác (Mỹ, EU) phục hồi, đơn hàng (NX) tăng, cước tàu giảm hoặc đồng nội tệ mất giá có kiểm soát (2%–3%/năm).',
    pressureSignal:
      'Đối tác tăng thuế quan nhập khẩu, kinh tế Mỹ/EU suy thoái cắt giảm tiêu dùng hoặc nội tệ tăng giá quá mạnh.',
    advisoryNote:
      'Kiểm tra tỷ trọng doanh thu xuất sang Mỹ (thị trường chiếm 30%–40% kim ngạch VN) và rủi ro tỷ giá chạm trần biên độ ±5%.',
  },
  {
    id: 'energy-commodities',
    name: 'Năng lượng & Hàng hóa cơ bản',
    examples: 'Dầu khí, Xăng dầu, Khí đốt, Than, Hàng hóa đầu vào',
    favorableSeasons: ['stagflation', 'summer'],
    unfavorableSeasons: ['winter'],
    favorableSignal:
      'Cú sốc nguồn cung / Đình lạm (SRAS dịch trái đẩy giá năng lượng và nguyên liệu đầu vào tăng vọt).',
    pressureSignal:
      'Kinh tế toàn cầu suy thoái sâu làm sụp đổ nhu cầu tiêu thụ năng lượng.',
    advisoryNote:
      'Đóng vai trò hàng rào phòng hộ tự nhiên trong danh mục khi lạm phát chi phí đẩy bùng phát.',
  },
];

export const LEARNING_STAGES: LearningStage[] = [
  {
    stage: 1,
    title: 'Nền tảng Kinh tế Vĩ mô, Tiền tệ & Bộ Chỉ số Cốt lõi',
    subtitle: 'Tách bạch Vi mô – Vĩ mô – Tiền tệ, 3 KPI điều hành và Tài khóa nghịch chu kỳ',
    summary:
      'Bản tích hợp 36 bài học nhấn mạnh tách rõ 3 góc nhìn: Vi mô (từng cái cây), Vĩ mô (sức khỏe toàn khu rừng) và Tiền tệ (nhịp tim & dòng máu). Áp dụng tỷ lệ 30% lý thuyết / 70% thực hành đọc dữ liệu và theo sát 3 KPI của nhà điều hành.',
    keyTakeaway:
      'Tách bạch Vĩ mô (sức khỏe kinh tế) và Tiền tệ (lãi suất, thanh khoản); theo dõi bộ 3 chỉ số GDP – CPI – Lãi suất để đọc 4 mùa kinh tế; nắm nguyên tắc nghịch chu kỳ của chính sách tiền tệ – tài khóa; và chuyển tư duy từ giữ tiền mặt sang tích lũy tài sản sinh dòng tiền.',
    topics: [
      {
        heading: 'Phân biệt Vi mô – Vĩ mô – Tiền tệ & Quy tắc thực chiến 30/70',
        bullets: [
          'Vi mô: soi doanh nghiệp, biên lãi -> "Chọn cổ phiếu nào?". Vĩ mô: GDP, tiêu dùng, tổng cung–cầu -> "Nền kinh tế ở mùa nào?". Tiền tệ: lãi suất, cung tiền, thanh khoản, tỷ giá -> "Giá thuê tiền đắt hay rẻ, dòng tiền vào hay rút ra?".',
          '4 lợi ích thực tế: (1) Nhận diện chồng lớp chu kỳ kinh doanh–lãi suất–thanh khoản, (2) Tìm cơ hội theo ngành, (3) Tránh "bẫy lãi vay thấp" (vay lúc đáy 8% không lường lãi thả nổi vọt 15%–20%), (4) Định hướng quyết định lớn.',
          'Khung thực hành VN: 30% lý thuyết, 70% đọc dữ liệu song song (VN-Index, lợi nhuận thị trường, lãi suất huy động, dự trữ FX) và bám 3 KPI điều hành: Sức khỏe kinh tế, Lạm phát và Tỷ giá.',
        ],
      },
      {
        heading: 'Công thức 3 chỉ số, 4 Mùa kinh tế & Lãi suất thực',
        formula: 'GDP = C + I + G + (X - M)  |  Lãi suất thực = Lãi suất danh nghĩa - CPI',
        bullets: [
          'Phân biệt GDP danh nghĩa vs GDP thực; không tính trùng hàng hóa trung gian.',
          'Ngưỡng CPI ổn định ở VN: 2%–4%/năm; PMI mốc 50 điểm. Tách chuỗi giá pha nhanh (xăng dầu) vs pha chậm (thuê nhà, y tế, học phí).',
          'Khi lãi suất thực âm, tiền gửi ngân hàng mất sức mua và dòng tiền tìm tới tài sản trú ẩn như vàng.',
        ],
      },
      {
        heading: 'Chính sách Tiền tệ & Tài khóa nghịch chu kỳ (Counter-cyclical)',
        formula: 'B = T - G  (G = Chi thường xuyên + Chi đầu tư phát triển)',
        bullets: [
          'Tài khóa nới lỏng (Mùa Đông/suy thoái): tăng chi đầu tư công (G) và giảm thuế (T, như VAT) để kích cầu trực tiếp khi tiền tệ chạm giới hạn.',
          'Tài khóa thắt chặt (Mùa Hạ/quá nóng): tăng thu (T) và cắt giảm giải ngân đầu tư công (vd từ 700 nghìn tỷ xuống 500 nghìn tỷ) để hạ nhiệt lạm phát.',
          'Cả chính sách tiền tệ và tài khóa đều có độ trễ thực thi từ lúc công bố tới khi ngấm vào nền kinh tế thật.',
        ],
      },
    ],
  },
  {
    stage: 2,
    title: 'Mô hình Vận hành Vĩ mô (AD–AS) & Tỷ giá Quốc tế',
    subtitle: 'Hai lực kéo quyết định giá cả, sản lượng và sức mạnh đồng tiền',
    summary:
      'Ghép các chỉ số rời rạc vào biểu đồ Tổng cầu (AD), Tổng cung ngắn hạn (SRAS), Tổng cung dài hạn (LRAS) để chẩn đoán điểm cân bằng E, cú sốc Stagflation và cơ chế biến động tỷ giá.',
    keyTakeaway:
      'Sản lượng và giá cả hình thành tại giao điểm AD và SRAS; tăng trưởng bền vững phải đến từ mở rộng LRAS (lao động, vốn, công nghệ, thể chế); tỷ giá phản ánh đồng thời lạm phát, lãi suất, xuất nhập khẩu và niềm tin quốc gia.',
    topics: [
      {
        heading: 'Tổng cầu (AD) và Tổng cung (SRAS / LRAS)',
        formula: 'AD = C + I + G + NX',
        bullets: [
          'AD là sức mua kỳ vọng của toàn xã hội; chạm ví tiền người mua làm AD dịch phải/trái.',
          'SRAS thuận chiều với giá vì chi phí cố định (hợp đồng lương 6–12 tháng) chưa kịp đổi; cú sốc nguyên liệu kéo SRAS dịch trái.',
          'LRAS là năng lực sản xuất tối đa bền vững từ lao động, vốn, công nghệ và thể chế.',
        ],
      },
      {
        heading: 'Điểm cân bằng E, Stagflation & 5 câu hỏi đọc tin',
        bullets: [
          'Y < LRAS (Nguội lạnh): kích cầu tạo tăng trưởng thật. Y > LRAS (Quá nóng): bơm tiền chỉ thổi lạm phát & bong bóng.',
          'Stagflation (SRAS dịch trái): giá tăng + sản lượng giảm + thất nghiệp tăng — thế tiến thoái lưỡng nan của NHTW.',
        ],
      },
      {
        heading: 'Tỷ giá — Con dao hai lưỡi',
        bullets: [
          'Nội tệ yếu hỗ trợ xuất khẩu (Mỹ chiếm 30%–40% xuất khẩu VN) nhưng làm đắt hàng nhập khẩu và tăng áp lực lạm phát.',
          '4 yếu tố chi phối tỷ giá: chênh lệch lạm phát, chính sách lãi suất, cán cân xuất nhập khẩu và tâm lý thị trường.',
        ],
      },
    ],
  },
  {
    stage: 3,
    title: 'Hệ thống Tài chính, Tiền tệ, Lãi suất, Tỷ giá & Nợ công',
    subtitle: 'Cung tiền MB–M2, Hành lang 6 công cụ NHNN, Bộ ba bất khả thi & 3 lớp tỷ giá VN',
    summary:
      'Giai đoạn chuyên sâu trọng tâm nhất về vận hành thực tế tại Việt Nam: cấu trúc 3 tầng hệ thống tài chính, quá trình tạo tiền M2 từ MB, Hành lang lãi suất 6 công cụ giữa Thị trường 2 và Thị trường 1, Bộ ba bất khả thi và công thức bền vững nợ công.',
    keyTakeaway:
      'Cung tiền M2 do cả NHTW (MB), Ngân hàng thương mại và Người dân cùng tạo ra; lãi suất Việt Nam chạy trong Hành lang 6 công cụ giữa Thị trường 2 và Thị trường 1; còn Bộ ba bất khả thi giải thích vì sao khi dự trữ ngoại hối tiến sát ngưỡng an toàn 3 tháng nhập khẩu (~85–90 tỷ USD), lãi suất trong nước khó đi ngược hoàn toàn với Fed.',
    topics: [
      {
        heading: 'Tiền mạnh (MB), Cung tiền (M2) & Sự thật về "Bơm tiền – Lạm phát"',
        formula: 'MB = C + R  |  M2 = C + D  |  k = M2 / MB',
        bullets: [
          'NHTW chỉ trực tiếp quyết định MB (tiền mặt ngoài lưu thông C + dự trữ R). Qua cơ chế nhân tiền (dự trữ bắt buộc 3%–6%), M2 khuếch đại gấp k lần (vd C=1.000, R=2.000 -> MB=3.000; D=10.000 -> M2=11.000, k ≈ 3,67x).',
          '3 chủ thể cùng quyết định M2: NHTW (quyết định MB), NHTM (quyết định cho vay) và Người dân/DN (gửi tiền hay giữ tiền mặt).',
          'Không phải cứ bơm tiền là gây lạm phát: trong sự cố rút tiền hàng loạt (bank run như SCB cuối 2022 hay 2008), NHTW bơm thanh khoản khẩn cấp chỉ bù phần dự trữ R bị rút hụt chứ vòng quay tín dụng không tăng thêm.',
        ],
      },
      {
        heading: 'Hành lang Lãi suất 6 Công cụ NHNN: Thị trường 2 → Thị trường 1',
        bullets: [
          'Tách Lãi suất chính sách (SBV), Thị trường 1 (NH với dân cư/DN: huy động, cho vay) và Thị trường 2 (Liên ngân hàng / Interbank).',
          '2 Mức Sàn (hút tiền khi thừa thanh khoản): (1) Lãi suất trả cho dự trữ (Sàn cứng) và (2) Lãi suất Tín phiếu NHNN / SBV-bill (Sàn mềm linh động).',
          '4 Mức Trần (bơm tiền khi thiếu thanh khoản): (3) Lãi suất Tái chiết khấu (có hạn mức, cần GTCG), (4) Lãi suất OMO/Repo (bơm hằng ngày, không giới hạn hạn mức, cần GTCG), (5) Lãi suất Tái cấp vốn (dùng hồ sơ tín dụng khi hết GTCG, cao hơn OMO ~1–1,5%), (6) Bù đắp thiếu hụt vốn qua đêm (Trần cứng).',
          'Cơ chế truyền dẫn: NHNN chỉnh Trần/Sàn (vd giữ Trần OMO nhưng nhích Sàn SBV-bill giữ tỷ giá) -> đổi lãi suất TT2 -> độ trễ -> lan sang TT1.',
        ],
      },
      {
        heading: 'Bộ ba Bất khả thi, Tỷ giá Trung tâm (±5%) & Nợ công',
        formula: 'CA + KA/FA + ΔFX = 0  |  n ≈ r - g - p',
        bullets: [
          'Bộ ba Bất khả thi: không thể đồng thời đạt cả Tự do dòng vốn + Tỷ giá ổn định + Chính sách tiền tệ độc lập. Dự trữ ngoại hối ở tâm tam giác làm vùng đệm (chuẩn IMF ≥ 3–6 tháng NK, VN ~85–90 tỷ USD).',
          'Tỷ giá VN chạy quanh Tỷ giá trung tâm ±5% (nới từ ±3% năm 2022; mục tiêu mất giá 2–3%/năm, cố giữ không quá 5–7%). Khi chạm Trần, NHNN can thiệp 3 lớp: (1) Nâng tỷ giá trung tâm/nới biên độ -> (2) Bán USD từ FX (vừa đụng cảnh báo đỏ 80–85 tỷ USD vừa hút VND làm cạn thanh khoản) -> (3) Hy sinh độc lập tiền tệ (phát hành SBV-bill, nâng lãi suất TT2/điều hành).',
          'Nợ công bền vững khi tăng trưởng GDP thực g > lãi suất thực r; đọc sức khỏe ngân hàng qua NIM (> 4% tốt), CIR (< 40%) và NPL (< 3%).',
        ],
      },
    ],
  },
  {
    stage: 4,
    title: 'Chu kỳ Kinh tế, Lịch sử Khủng hoảng & Bối cảnh Hiện đại',
    subtitle: 'Luật chơi lặp lại qua nợ, năng suất và phân hóa tiền tệ hiện đại',
    summary:
      'Nhận diện chu kỳ ngắn hạn (1–5 năm), chu kỳ nợ (5–8 năm) và chu kỳ dài hạn (50–100 năm sau cột mốc bỏ bản vị vàng 1971), rút bài học từ 3 cuộc khủng hoảng lớn, 8 bước ngoặt kinh tế VN và 2 điểm chú ý của bối cảnh hiện đại.',
    keyTakeaway:
      'Chu kỳ kinh tế luôn lặp lại theo quy luật nợ và năng suất; lịch sử 1929, 1970 và 2008 chứng minh sự nguy hiểm của đòn bẩy quá mức, chiến tranh thuế quan và chính sách thiếu kỷ luật; còn hiện đại cần quan sát sự phân hóa ngành (AI vs truyền thống) và ngưỡng lạm phát dai dẳng.',
    topics: [
      {
        heading: '3 lớp chu kỳ & Cột mốc bỏ bản vị vàng 1971',
        bullets: [
          'Chu kỳ ngắn hạn (1–5 năm) do lãi suất/tài khóa; chu kỳ nợ (5–8 năm); chu kỳ dài hạn (50–100 năm) do nợ, năng suất và vị thế quốc gia.',
          'Năm 1971 Mỹ bỏ bản vị vàng (chấm dứt Bretton Woods), mở kỷ nguyên tiền pháp định & tài chính hóa nền kinh tế — nền tảng cho chiến lược mua tài sản tốt dài hạn của Warren Buffett.',
        ],
      },
      {
        heading: 'Bối cảnh Chính sách Tiền tệ Hiện đại (Bàn tròn kinh tế)',
        bullets: [
          'Phân hóa mạnh giữa nhóm ngành gắn với AI / hạ tầng AI (tăng trưởng nhanh) với sản xuất truyền thống và bất động sản (hồi phục chậm dưới mặt bằng lãi suất cao).',
          'Khi lạm phát vẫn dai dẳng quanh 3%–3,5%, mặt bằng lãi suất chính sách quanh 4%–4,5% được xem là hợp lý để giữ lãi suất thực dương vừa phải mà không cần tăng sốc.',
        ],
      },
    ],
  },
  {
    stage: 5,
    title: 'Đường cong Lợi suất, Dòng tiền & Chiến lược Phân bổ Tài sản',
    subtitle: 'Chỉ báo sớm từ thị trường trái phiếu và bộ tứ BĐS – Cổ phiếu – Trái phiếu – Vàng',
    summary:
      'Trang bị chỉ báo dự báo sớm của dòng tiền lớn là Đường cong Lợi suất (3 hình thái theo Nguyên lý Kỳ vọng), kết hợp 2 đường ống dòng tiền, vòng quay tiền 3 tầng, chiếc van BĐS và luân chuyển Cổ phiếu – Trái phiếu – Vàng.',
    keyTakeaway:
      'Dùng Đường cong lợi suất để đọc kỳ vọng lãi suất và rủi ro suy thoái; quan sát vòng quay tiền qua chiếc van bất động sản và hai đường ống dẫn vốn; và luân chuyển tỷ trọng Cổ phiếu (tấn công) – Trái phiếu (phòng thủ) – Vàng (trú ẩn) theo từng pha chu kỳ.',
    topics: [
      {
        heading: 'Đường cong Lợi suất (Yield Curve): 2 Lực & 3 Hình thái',
        formula: 'Lợi suất kỳ hạn N năm ≈ Trung bình kỳ vọng lãi suất các năm + Phần bù rủi ro',
        bullets: [
          'Hình thành bởi Phần bù rủi ro (kỳ hạn dài cần lãi cao hơn) và Nguyên lý kỳ vọng (vd kỳ vọng 4 năm 3%-3%-5%-5% -> lợi suất 4 năm đạt 4,0%; kỳ vọng suy yếu 3%-3%-0%-1% -> chỉ còn 1,75%).',
          '1. Bình thường (Dốc lên): kinh tế khỏe mạnh, bù đắp rủi ro thời gian. 2. Phẳng (Flat): tín hiệu bất thường đầu tiên, nghi ngờ tăng trưởng & chờ chuyển pha. 3. Đảo ngược (Inverted): cảnh báo đỏ suy thoái & thanh khoản căng, dòng tiền lớn kỳ vọng NHTW sắp phải cắt giảm lãi suất mạnh.',
        ],
      },
      {
        heading: 'Hai đường ống dòng tiền, Van BĐS & Kịch bản điều chỉnh',
        bullets: [
          'Ống 1 (Kinh tế thật: nhà máy, việc làm) vs Ống 2 (Thị trường tài sản: BĐS, cổ phiếu, vàng).',
          'Sóng đơn (giảm sâu khi có cú sốc như 2008) vs Sóng Sideway (đi ngang vùng cao chờ hạ tầng, công nghệ mở rộng năng lực thật).',
          'BĐS là chiếc "van" dòng tiền lớn nhất VN; khi giá BĐS tiệm cận trần so với thu nhập, TTCK (mục tiêu vốn hóa 120% GDP năm 2030) trở thành "bình thông nhau" dẫn vốn minh bạch.',
        ],
      },
      {
        heading: 'Phối hợp Cổ phiếu – Trái phiếu – Vàng & Quy luật giá Trái phiếu',
        bullets: [
          'Cổ phiếu (Tấn công) – Trái phiếu (Phòng thủ) – Vàng (Tấm khiên trú ẩn khi hội tụ 4 động lực: lãi suất thực âm, USD yếu, NHTW mua ròng, rủi ro hệ thống).',
          'Giá trái phiếu đang lưu hành biến động NGHỊCH CHIỀU với lãi suất thị trường (lãi suất tăng -> giá trái phiếu cũ giảm; lãi suất chuẩn bị giảm -> trái phiếu kỳ hạn dài tăng giá).',
          '5 tiêu chí thẩm định trái phiếu: Chủ thể phát hành, Tài sản đảm bảo & dòng tiền, Mục đích dùng vốn, Kỳ hạn/lãi suất, và Thanh khoản.',
        ],
      },
    ],
  },
];

export const HISTORICAL_CRISES: HistoricalCrisis[] = [
  {
    year: '1929',
    name: 'Đại khủng hoảng (Great Depression)',
    rootCause:
      'Đầu cơ chứng khoán dùng đòn bẩy quá cao; ngân hàng sụp đổ hàng loạt; ràng buộc bản vị vàng; đạo luật thuế quan Smoot-Hawley (1930).',
    impact:
      'Phố Wall mất gần 1/4 giá trị chỉ trong vài ngày (10/1929); 3 đợt rút tiền ngân hàng (1930–1933); thất nghiệp Mỹ lên tới 25%; thương mại toàn cầu lao dốc kéo dài hơn 10 năm.',
    lesson:
      'Không để ngân hàng sụp đổ dây chuyền; kiểm soát margin chặt ở vùng quá nhiệt; chiến tranh thuế quan luôn làm suy thoái trầm trọng hơn.',
  },
  {
    year: '1970s',
    name: 'Cú sốc Đình lạm (Stagflation)',
    rootCause:
      'Mỹ in tiền tài trợ chiến tranh & phúc lợi, bỏ bản vị vàng (1971); 2 cú sốc dầu mỏ (1973 giá dầu gấp 4, 1979 gấp đôi); năng suất chậm; Fed phản ứng nửa vời.',
    impact:
      'Lạm phát vượt 10% đi kèm tăng trưởng chậm và thất nghiệp cao suốt gần một thập kỷ; vòng xoáy giá cả – tiền lương mất kiểm soát.',
    lesson:
      'Chủ tịch Fed Paul Volcker (1979–1982) nâng lãi suất lên gần 20%, chấp nhận suy thoái ngắn hạn để dập lạm phát và khôi phục niềm tin tiền tệ.',
  },
  {
    year: '2008',
    name: 'Khủng hoảng Tài chính Toàn cầu',
    rootCause:
      'Ngân hàng Mỹ hạ chuẩn cho vay bất động sản dưới chuẩn (subprime), đóng gói chứng khoán hóa nợ phức tạp, buông lỏng quản trị rủi ro và lòng tham đám đông.',
    impact:
      'Lehman Brothers phá sản làm đóng băng niềm tin toàn cầu; VN chịu tác động qua xuất khẩu giảm, FDI/FII chững lại, VN-Index rơi từ > 1.100 điểm về ~200 điểm (mất ~80%).',
    lesson:
      'Khi chuẩn tín dụng bị buông lỏng và đòn bẩy phình to, cú sốc "thiên nga đen" tạo ra điều chỉnh Sóng đơn khốc liệt — niềm tin là tài sản sống còn.',
  },
];

export const VIETNAM_MILESTONES: VietnamMilestone[] = [
  {
    period: '1975–1985',
    title: 'Ổn định sau chiến tranh & Bao cấp',
    summary:
      'Ngân khố kiệt quệ, cấm vận, cơ chế tem phiếu và kế hoạch hóa tập trung dẫn tới sản xuất trì trệ và lạm phát cao đầu thập niên 1980.',
  },
  {
    period: '1986',
    title: 'Đổi mới & Khoán 10',
    summary:
      'Trao quyền tự chủ cho hộ dân & doanh nghiệp, công nhận kinh tế tư nhân và tín hiệu thị trường; đưa Việt Nam từ thiếu lương thực thành nước xuất khẩu gạo.',
  },
  {
    period: '1991–1995',
    title: 'Mở cửa khu vực',
    summary:
      'Gia nhập ASEAN (1995) và bình thường hóa quan hệ với Hoa Kỳ, chuyển từ tự cung tự cấp sang giao thương khu vực.',
  },
  {
    period: '1997',
    title: 'Bài học Khủng hoảng Tài chính châu Á',
    summary:
      'Ít thiệt hại trực tiếp do chưa hội nhập tài chính sâu, nhưng rút ra bài học nhãn tiền về quản trị tỷ giá và dòng vốn ngắn hạn FII.',
  },
  {
    period: '2001–2007',
    title: 'Hội nhập toàn cầu (BTA & WTO)',
    summary:
      'Ký Hiệp định thương mại song phương Việt – Mỹ (2001) và gia nhập WTO (2007), mở toang cánh cửa xuất khẩu ra toàn thế giới.',
  },
  {
    period: '2008–2013',
    title: 'Thử thách sau hội nhập & Tái cơ cấu',
    summary:
      'Chịu tác động từ khủng hoảng 2008 và tín dụng nóng trong nước; buộc phải siết tín dụng chống lạm phát và tái cơ cấu ngân hàng yếu kém.',
  },
  {
    period: '2016–2023',
    title: 'Mạng lưới FTA thế hệ mới & Làn sóng FDI',
    summary:
      'Ký kết loạt FTA thế hệ mới, thu hút mạnh mẽ dòng vốn FDI của các tập đoàn quốc tế vào chuỗi cung ứng sản xuất – xuất khẩu.',
  },
  {
    period: 'Hiện tại → 2030+',
    title: 'Chuyển đổi mô hình & Nâng cấp thị trường vốn',
    summary:
      'Chuyển từ vốn rẻ/gia công sang năng suất thực, công nghệ AI, hạ tầng và minh bạch hóa; hướng tới vốn hóa TTCK đạt ~120% GDP vào 2030.',
  },
];

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: 'GDP (Tổng sản phẩm quốc nội)',
    shortCode: 'GDP',
    stage: 1,
    definition:
      'Tổng giá trị thị trường của mọi hàng hóa & dịch vụ cuối cùng sản xuất trong phạm vi một quốc gia trong một thời kỳ; phân biệt GDP danh nghĩa và GDP thực (đã loại lạm phát).',
    brokerUsage:
      'Soi cơ cấu C + I + G + (X - M) để biết động lực tăng trưởng đang đến từ tiêu dùng, đầu tư công hay xuất khẩu.',
  },
  {
    term: 'CPI (Chỉ số giá tiêu dùng)',
    shortCode: 'CPI',
    stage: 1,
    definition:
      'Thước đo mức giá trung bình của giỏ hàng hóa và dịch vụ thiết yếu đại diện cho chi tiêu người dân, dùng làm chỉ báo chính đo lạm phát.',
    brokerUsage:
      'Đối chiếu ngưỡng 2%–4%/năm tại VN và tách riêng pha nhanh (xăng dầu) vs pha chậm (y tế, thuê nhà); xem thêm PCE khi đọc tin Mỹ.',
  },
  {
    term: 'PMI (Chỉ số quản trị mua hàng)',
    shortCode: 'PMI',
    stage: 1,
    definition:
      'Chỉ số khảo sát sức khỏe khu vực sản xuất và dịch vụ; trên 50 điểm là mở rộng, dưới 50 điểm là thu hẹp.',
    brokerUsage:
      'Chỉ báo sớm xác nhận đơn hàng mới và sức khỏe thực tế của nhóm doanh nghiệp sản xuất – xuất khẩu niêm yết.',
  },
  {
    term: 'Lãi suất thực',
    shortCode: 'r',
    stage: 1,
    definition:
      'Phần chênh lệch giữa lãi suất danh nghĩa và tỷ lệ lạm phát (r = danh nghĩa - lạm phát).',
    brokerUsage:
      'Khi lãi suất thực âm, dòng tiền rời tiền gửi tìm sang Vàng/tài sản thực; lãi suất thực dương vừa phải (1%–1,5%) giúp ổn định tỷ giá.',
  },
  {
    term: 'Chính sách tài khóa nghịch chu kỳ',
    shortCode: 'Counter-cyclical',
    stage: 1,
    definition:
      'Việc Chính phủ dùng thuế (T) và chi tiêu công (G, gồm chi thường xuyên & chi đầu tư phát triển) đi ngược chiều chu kỳ: nới lỏng khi suy thoái và thắt chặt khi quá nóng.',
    brokerUsage:
      'Theo sát tốc độ giải ngân chi đầu tư phát triển (G) và chính sách giảm thuế VAT để bắt đúng sóng cổ phiếu hạ tầng và bán lẻ.',
  },
  {
    term: 'Tiền mạnh (MB) & Cung tiền (M2)',
    shortCode: 'MB / M2',
    stage: 3,
    definition:
      'MB = C + R là tiền mặt và dự trữ do NHTW trực tiếp bơm ra; M2 = C + D là tổng phương tiện thanh toán được khuếch đại từ MB qua hệ số nhân tiền (k) nhờ vòng quay tín dụng.',
    brokerUsage:
      'Giải thích vì sao NHTW bơm cứu thanh khoản (tăng MB trong bank run như SCB) không tự động gây lạm phát nếu vòng quay tín dụng chưa đẩy M2 phình to.',
  },
  {
    term: 'Thị trường 1 & Thị trường 2',
    shortCode: 'TT1 / TT2',
    stage: 3,
    definition:
      'Thị trường 1 là quan hệ lãi suất giữa ngân hàng với dân cư và doanh nghiệp (huy động, cho vay); Thị trường 2 (Liên ngân hàng) là nơi các ngân hàng vay mượn thanh khoản lẫn nhau.',
    brokerUsage:
      'Quan sát lãi suất qua đêm TT2 biến động trước như tín hiệu sớm trước khi mặt bằng lãi suất huy động TT1 và dòng tiền chứng khoán đổi chiều.',
  },
  {
    term: 'Hành lang lãi suất (6 công cụ NHNN)',
    shortCode: 'Rate Corridor',
    stage: 3,
    definition:
      'Khung điều hành của NHNN gồm 2 mức sàn (lãi suất dự trữ, tín phiếu SBV-bill) và 4 mức trần (tái chiết khấu, OMO/Repo, tái cấp vốn, bù đắp thiếu hụt qua đêm) để dẫn dắt lãi suất TT2.',
    brokerUsage:
      'Đọc động thái NHNN phát hành SBV-bill (nâng sàn hút tiền giữ tỷ giá) hay bơm OMO/Repo (giữ trần hỗ trợ thanh khoản) để đoán nhịp dòng tiền ngắn hạn.',
  },
  {
    term: 'Bộ ba Bất khả thi (Impossible Trinity)',
    shortCode: 'Trilemma',
    stage: 3,
    definition:
      'Nguyên lý khẳng định một quốc gia không thể đồng thời đạt cả 3 mục tiêu: tự do dòng vốn, tỷ giá ổn định và chính sách tiền tệ độc lập.',
    brokerUsage:
      'Giải thích vì sao khi Fed neo lãi suất cao còn dự trữ ngoại hối VN tiến sát mốc 3 tháng NK (~85–90 tỷ USD), NHNN buộc phải hy sinh một phần dư địa hạ lãi suất.',
  },
  {
    term: 'Tỷ giá trung tâm & Biên độ tỷ giá (±5%)',
    shortCode: 'FX Band',
    stage: 3,
    definition:
      'Tỷ giá tham chiếu NHNN công bố hằng ngày, cộng trừ biên độ (nới lên ±5% từ năm 2022) để tạo thành giá Trần – Sàn cho các ngân hàng thương mại giao dịch.',
    brokerUsage:
      'Khi tỷ giá giao dịch liên tục chạm Trần ±5%, kích hoạt chuỗi 3 lớp can thiệp của NHNN — cảnh báo áp lực hút thanh khoản VND và khối ngoại bán ròng.',
  },
  {
    term: 'Dự trữ ngoại hối (FX)',
    shortCode: 'FX Reserve',
    stage: 3,
    definition:
      'Lượng ngoại tệ NHTW nắm giữ để ổn định tỷ giá và đảm bảo thanh toán quốc tế; chuẩn an toàn tối thiểu IMF là 3–6 tháng nhập khẩu (~85–90 tỷ USD tại VN).',
    brokerUsage:
      'Nếu FX tụt sát vùng cảnh báo đỏ 80–85 tỷ USD, NHNN hết dư địa bán USD can thiệp và dễ phải quay sang nâng lãi suất hoặc phát hành tín phiếu.',
  },
  {
    term: 'FDI & FII',
    shortCode: 'FDI / FII',
    stage: 3,
    definition:
      'FDI là vốn đầu tư trực tiếp nước ngoài (xây nhà máy, dài hạn, ổn định); FII là vốn đầu tư gián tiếp qua cổ phiếu, trái phiếu (thanh khoản cao nhưng rút rất nhanh).',
    brokerUsage:
      'Theo dõi dòng vốn FII rút ròng kết hợp tỷ giá để cảnh báo sớm áp lực bán ròng khối ngoại trên sàn chứng khoán.',
  },
  {
    term: 'Đường cong lợi suất (Yield Curve)',
    shortCode: 'Yield Curve',
    stage: 5,
    definition:
      'Biểu đồ nối lợi suất trái phiếu chính phủ theo các kỳ hạn (1–10 năm) tại cùng một thời điểm; gồm 3 trạng thái: bình thường (dốc lên), phẳng và đảo ngược.',
    brokerUsage:
      'Đường cong phẳng là dấu hiệu đầu tiên thị trường nghi ngờ tăng trưởng; đường cong đảo ngược cảnh báo đỏ suy thoái và kỳ vọng NHTW sắp hạ mạnh lãi suất (cơ hội cho trái phiếu dài hạn).',
  },
  {
    term: 'Stagflation (Đình lạm)',
    shortCode: 'Stagflation',
    stage: 2,
    definition:
      'Tình trạng lạm phát cao, tăng trưởng chậm lại và thất nghiệp cao xảy ra đồng thời (thường do cú sốc cung SRAS dịch trái).',
    brokerUsage:
      'Bật chế độ phòng thủ tối đa: hạ margin, tránh nhóm vận tải/sản xuất biên mỏng, ưu tiên dầu khí – năng lượng và phòng thủ.',
  },
  {
    term: 'NIM & CIR',
    shortCode: 'NIM / CIR',
    stage: 3,
    definition:
      'NIM là biên lãi ròng (hiệu quả sinh lời từ chênh lệch lãi suất của ngân hàng); CIR là tỷ lệ chi phí hoạt động trên thu nhập.',
    brokerUsage:
      'Lọc cổ phiếu ngân hàng chất lượng cao: NIM khỏe (> 4% khối tư nhân, ~3% Big4), CIR gọn (< 40%) đi kèm nợ xấu NPL an toàn (< 3%).',
  },
  {
    term: 'Thị trường sơ cấp & thứ cấp',
    shortCode: 'Primary / Secondary',
    stage: 5,
    definition:
      'Thị trường sơ cấp là nơi doanh nghiệp phát hành chứng khoán lần đầu để huy động vốn; thị trường thứ cấp là nơi nhà đầu tư mua đi bán lại tạo thanh khoản.',
    brokerUsage:
      'Giúp giải thích với khách hàng cách chứng khoán trở thành huyết mạch dẫn vốn sản xuất thay vì chỉ là giao dịch ngắn hạn.',
  },
];
