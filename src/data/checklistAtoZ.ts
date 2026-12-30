import type { ChecklistItemDef, StepId } from '../types/macro';

export interface StepMeta {
  id: StepId;
  title: string;
  shortTitle: string;
  objective: string;
}

export const STEP_METADATA: StepMeta[] = [
  {
    id: 'A',
    title: 'Bước A: Tiếp nhận, Kiểm chứng & Phân loại Tín hiệu',
    shortTitle: 'A. Phân loại tín hiệu',
    objective:
      'Xác thực nguồn chính thống và phân biệt tin đánh vào Tổng cầu (AD), Tổng cung ngắn hạn (SRAS) hay Năng lực dài hạn (LRAS).',
  },
  {
    id: 'B',
    title: 'Bước B: Định vị Điểm Cân bằng & Thời tiết Kinh tế',
    shortTitle: 'B. Định vị 4 Mùa',
    objective:
      'Đọc bộ 3 chỉ số GDP thực – CPI/PCE – Lãi suất kết hợp PMI và vị trí Y so với LRAS để gọi tên mùa kinh tế.',
  },
  {
    id: 'C',
    title: 'Bước C: Truy vết Chính sách, Dòng tiền & Sức khỏe Hệ thống',
    shortTitle: 'C. Chính sách & Dòng tiền',
    objective:
      'Kiểm tra 4 van tiền tệ, tài khóa & nợ công (g vs r), 2 đường ống dòng tiền, sức khỏe ngân hàng và tỷ giá/dự trữ ngoại hối.',
  },
  {
    id: 'D',
    title: 'Bước D: Tác động Lên TTCK & Kênh Tài sản',
    shortTitle: 'D. TTCK & Kênh tài sản',
    objective:
      'Đánh giá nén/nới định giá P/E, kịch bản điều chỉnh Sóng đơn hay Sideway và tương quan Cổ phiếu – Trái phiếu – Vàng – BĐS.',
  },
  {
    id: 'E',
    title: 'Bước E: Phân hóa Nhóm Ngành & Sàng lọc Doanh nghiệp',
    shortTitle: 'E. Nhóm ngành & DN',
    objective:
      'Chọn 2–3 nhóm ngành hưởng lợi, khoanh vùng nhóm rủi ro và kiểm tra quyền định giá (pricing power) cùng đòn bẩy nợ.',
  },
  {
    id: 'F',
    title: 'Bước F: Tổng hợp Bản tin & Khuyến nghị Khách hàng',
    shortTitle: 'F. Bản tin & Margin',
    objective:
      'Chốt tỷ trọng Cổ phiếu/Phòng thủ, kỷ luật margin và xuất bản tin 5 phần ngắn gọn, nhất quán gửi khách hàng.',
  },
];

export const CHECKLIST_ITEMS: ChecklistItemDef[] = [
  {
    code: 'A1',
    step: 'A',
    pillar: 'Đầu vào & Nguồn tin',
    question:
      'Tin tức/sự kiện/số liệu này thuộc loại nào và nguồn có chính thống không?',
    guidance:
      'Đối chiếu Tổng cục Thống kê (GSO), NHNN, Bộ Tài chính, WB, IMF hoặc báo chí chính thống.',
    advisoryImplication: 'Loại bỏ tin đồn thất thiệt trước khi đánh giá thị trường.',
  },
  {
    code: 'A2',
    step: 'A',
    pillar: 'Tổng cầu vs. Tổng cung',
    question:
      'Tin này chạm vào "ví tiền người mua" (Tổng cầu AD) hay "chi phí sản xuất" (Tổng cung AS)?',
    guidance:
      'Thuế, lãi suất, chi tiêu công, tâm lý tiêu dùng -> AD. Giá xăng dầu, điện, lương, logistics, thiên tai -> AS.',
    advisoryImplication:
      'Xác định đúng trục tác động lên doanh thu (cầu) hay biên lợi nhuận (chi phí).',
  },
  {
    code: 'A3',
    step: 'A',
    pillar: 'Cấu phần Tổng cầu (AD)',
    question:
      'Nếu chạm vào AD: Dân có chi mạnh hơn (C), DN có đầu tư thêm (I), Ngoại có mua nhiều hơn (X), CP có chi (G)?',
    guidance:
      'Kiểm tra AD = C + I + G + NX. Đa số "Có" -> AD dịch phải; đa số "Không" -> AD dịch trái.',
    advisoryImplication:
      'Đo sức cầu tiêu dùng và đơn hàng của các ngành nội địa/xuất khẩu.',
  },
  {
    code: 'A4',
    step: 'A',
    pillar: 'Ngắn hạn vs. Dài hạn',
    question:
      'Nếu chạm vào AS: Tác động là tạm thời (SRAS) hay cải cách năng lực bền vững (LRAS)?',
    guidance:
      'Cú sốc giá nguyên liệu/cước tàu -> SRAS. Hạ tầng, giáo dục, công nghệ AI, cải cách thể chế -> LRAS.',
    advisoryImplication:
      'Phân biệt cơ hội ngắn hạn với xu hướng mở rộng năng lực tăng trưởng dài hạn.',
  },
  {
    code: 'A5',
    step: 'A',
    pillar: 'Phạm vi & Yếu tố chính',
    question:
      'Yếu tố nào bị ảnh hưởng nhất (Dòng vốn, Công nghệ, Nhân lực, Niềm tin) và phạm vi cục bộ hay toàn hệ thống?',
    guidance:
      'Đánh giá mức lan tỏa: chỉ một ngành hẹp hay thay đổi mặt bằng lãi suất và định giá toàn thị trường.',
    advisoryImplication:
      'Quyết định chỉ điều chỉnh 1 nhóm ngành hay tái cơ cấu toàn danh mục.',
  },
  {
    code: 'B1',
    step: 'B',
    pillar: 'Tăng trưởng GDP thực',
    question:
      'GDP thực đang tăng hay chậm lại trong 2–4 quý gần nhất, và đang thấp hơn hay vượt tiềm năng (LRAS)?',
    guidance:
      'Phân biệt GDP thực vs. danh nghĩa. Soi động lực chính đến từ C, I, G hay (X - M).',
    advisoryImplication:
      'Nếu Y < LRAS, kích cầu tạo tăng trưởng thật; nếu Y > LRAS, bơm tiền dễ gây lạm phát và bong bóng.',
  },
  {
    code: 'B2',
    step: 'B',
    pillar: 'Lạm phát (CPI & PCE)',
    question:
      'CPI đang nằm trong ngưỡng ổn định (2%–4%/năm) hay vượt 4%–5%? Pha nhanh hay pha chậm đang tăng?',
    guidance:
      'Pha nhanh: xăng dầu, vận tải. Pha chậm: y tế, học phí, tiền thuê nhà. Tin Mỹ xem thêm PCE.',
    advisoryImplication:
      'CPI vượt 4%–5% làm tăng rủi ro NHTW nâng lãi suất và nén P/E thị trường.',
  },
  {
    code: 'B3',
    step: 'B',
    pillar: 'Chỉ số PMI & Tín dụng',
    question:
      'Chỉ số PMI đang trên hay dưới mốc 50 điểm? Tăng trưởng tín dụng đang mở rộng hay chững lại?',
    guidance:
      'PMI > 50: sản xuất mở rộng; PMI < 50 (vd: 49,8): thu hẹp. Kiểm tra tốc độ giải ngân tín dụng.',
    advisoryImplication:
      'PMI và tín dụng xác nhận sức khỏe thực của khu vực doanh nghiệp niêm yết.',
  },
  {
    code: 'B4',
    step: 'B',
    pillar: 'Định vị 4 Mùa / Đình lạm',
    question:
      'Tổng hợp GDP, CPI, PMI, Lãi suất cho thấy nền kinh tế đang ở Mùa Xuân, Hạ, Thu, Đông hay Đình lạm (Stagflation)?',
    guidance:
      'Xuân (GDP ổn, CPI 2–4%); Hạ (nóng, CPI > 4–5%); Thu (chậm, PMI < 50, LS cao); Đông (âm, nới lỏng); Đình lạm (tăng chậm + giá cao).',
    advisoryImplication:
      'Xác định tư thế tổng thể: Tấn công (Xuân), Vừa công vừa thủ (Hạ), hay Phòng thủ (Thu/Đình lạm).',
  },
  {
    code: 'C1',
    step: 'C',
    pillar: 'Hành lang Lãi suất 6 công cụ & Thị trường 1–2',
    question:
      'NHNN đang điều chỉnh Trần/Sàn nào (Tín phiếu SBV-bill, OMO/Repo, Tái chiết khấu, Tái cấp vốn) và lãi suất Thị trường 2 (liên ngân hàng) đang truyền dẫn ra sao sang Thị trường 1?',
    guidance:
      '2 Sàn (Dự trữ, SBV-bill hút tiền khi thừa thanh khoản); 4 Trần (Tái chiết khấu, OMO bơm hàng ngày, Tái cấp vốn phạt +1–1,5% khi hết TPCP, Bù thiếu hụt qua đêm). Soi 3 KPI điều hành: Kinh tế – Lạm phát – Tỷ giá.',
    advisoryImplication:
      'Động thái nhích Sàn SBV-bill hay giữ Trần OMO trên Thị trường 2 là tín hiệu sớm nhất của dòng tiền chứng khoán.',
  },
  {
    code: 'C2',
    step: 'C',
    pillar: 'Tài khóa Nghịch chu kỳ & Bền vững Nợ công',
    question:
      'Chính phủ đang nới lỏng hay thắt chặt tài khóa nghịch chu kỳ (Chi đầu tư phát triển G vs. Thuế T)? Nợ công/GDP và g vs. r có an toàn không?',
    guidance:
      'Tách chi thường xuyên và chi đầu tư phát triển (hạ tầng). Trần nợ công VN 60% GDP (~30%–37% thực tế). Nếu g > r, nợ công tự giảm; cảnh giác thâm hụt kép & chen lấn tư nhân.',
    advisoryImplication:
      'Xác định dòng tiền ngân sách đầu tư công đang mở rộng (hưởng lợi hạ tầng) hay bị cắt giảm để hạ nhiệt.',
  },
  {
    code: 'C3',
    step: 'C',
    pillar: 'Cung tiền MB–M2, 2 Đường ống & 3 Tầng tiền',
    question:
      'Tăng trưởng cung tiền M2 (= C + D) có đi cùng vòng quay tín dụng thực vào Ống 1 (kinh tế thật) hay chỉ bơm MB cứu thanh khoản / kẹt ở Ống 2 (tài sản)?',
    guidance:
      'Phân biệt bơm MB cấp cứu thanh khoản (bank run không tự tạo lạm phát) với tăng M2 từ 3 chủ thể (NHTW–NHTM–Dân cư). Quan sát bán lẻ, tồn kho và van bất động sản.',
    advisoryImplication:
      'Nếu M2 tăng chậm hoặc tiền chỉ kẹt ở Ống 2 trong khi van BĐS tắc nghẽn, lợi nhuận doanh nghiệp thật phục hồi chậm.',
  },
  {
    code: 'C4',
    step: 'C',
    pillar: 'Sức khỏe Hệ thống Ngân hàng',
    question:
      'Bộ 3 chỉ số Ngân hàng: NIM, CIR (< 40% tốt, > 50% cảnh báo) và Nợ xấu NPL (< 3% an toàn) đang biến động ra sao?',
    guidance:
      'Nợ nhóm 5 trích lập gần 100% ăn trực tiếp vào lợi nhuận. Kiểm tra rủi ro kẹp NIM khi LS huy động tăng.',
    advisoryImplication:
      'Đánh giá khả năng cung ứng vốn toàn hệ thống và chọn lọc cổ phiếu ngân hàng.',
  },
  {
    code: 'C5',
    step: 'C',
    pillar: 'Bộ ba Bất khả thi, Tỷ giá (±5%) & Dự trữ FX',
    question:
      'Tỷ giá USD/VND có đang áp sát Trần biên độ ±5% và Dự trữ ngoại hối có gần vùng cảnh báo đỏ 3 tháng nhập khẩu (~80–90 tỷ USD) cùng rủi ro FII rút ròng không?',
    guidance:
      'Khi tỷ giá chạm Trần ±5%, NHNN can thiệp 3 lớp: (1) Nâng tỷ giá trung tâm -> (2) Bán USD từ FX (vừa đụng mốc đỏ 80–85 tỷ USD vừa hút VND) -> (3) Hy sinh độc lập tiền tệ (SBV-bill / tăng lãi suất).',
    advisoryImplication:
      'Cảnh báo sớm rủi ro khối ngoại bán ròng và NHNN phải thu hẹp dư địa nới lỏng lãi suất nội địa.',
  },
  {
    code: 'D1',
    step: 'D',
    pillar: 'Định giá (P/E) & Thanh khoản',
    question:
      'Xu hướng lãi suất và lạm phát hiện tại đang kéo giãn hay nén định giá P/E của thị trường chứng khoán?',
    guidance:
      'Lãi suất cao -> tiền gửi tiết kiệm cạnh tranh với cổ phiếu -> nén P/E. Lãi suất thấp -> nới rộng P/E.',
    advisoryImplication:
      'Quyết định vùng định giá mục tiêu hợp lý cho VN-Index và từng cổ phiếu.',
  },
  {
    code: 'D2',
    step: 'D',
    pillar: 'Kịch bản Sóng điều chỉnh',
    question:
      'Nếu thị trường điều chỉnh, xác suất cao hơn là Sóng đơn (giảm sâu do thiên nga đen) hay Sóng Sideway (đi ngang vùng cao)?',
    guidance:
      'Sóng đơn cần cú sốc hệ thống (như Lehman 2008). Không có thiên nga đen và CP giữ cân bằng -> dễ đi ngang sideway.',
    advisoryImplication:
      'Điều chỉnh chiến lược giải ngân: chờ chiết khấu sâu hay tích lũy theo từng phần.',
  },
  {
    code: 'D3',
    step: 'D',
    pillar: 'Đường cong Lợi suất & Tương quan Kênh tài sản',
    question:
      'Đường cong lợi suất TPCP đang Dốc lên, Phẳng hay Đảo ngược? Dòng tiền lớn đang ưu ái Cổ phiếu, Trái phiếu, Vàng hay Bất động sản?',
    guidance:
      'Đường cong Phẳng -> nghi ngờ tăng trưởng; Đảo ngược -> cảnh báo đỏ suy thoái & kỳ vọng hạ lãi suất (trái phiếu dài hạn tăng giá ngược chiều lãi suất). Vàng mạnh khi LS thực âm/USD yếu/bất ổn.',
    advisoryImplication:
      'Đọc sớm kỳ vọng lãi suất từ thị trường trái phiếu để xoay tỷ trọng Tấn công (Cổ phiếu) vs. Phòng thủ (Trái phiếu/Vàng).',
  },
  {
    code: 'E1',
    step: 'E',
    pillar: 'Nhóm ngành hưởng lợi / rủi ro',
    question:
      'Trong bối cảnh này, nhóm Chu kỳ, Phòng thủ, Ngân hàng, Đầu tư công, Xuất khẩu hay Năng lượng đang có lợi thế?',
    guidance:
      'Xuân: Chu kỳ, NH. Thu/Đông: Phòng thủ. Tài khóa mở: Đầu tư công. Sốc cung/Đình lạm: Năng lượng. Thuế quan: soi tỷ trọng xuất Mỹ.',
    advisoryImplication:
      'Chốt danh sách 2–3 nhóm ngành ưu tiên theo dõi và nhóm ngành cần tránh.',
  },
  {
    code: 'E2',
    step: 'E',
    pillar: 'Biên lợi nhuận & Đòn bẩy DN',
    question:
      'Doanh nghiệp mục tiêu có quyền định giá (pricing power) để chuyển chi phí đầu vào tăng sang giá bán và nợ vay có an toàn không?',
    guidance:
      'Tránh DN vay ngắn hạn đầu tư dài hạn hoặc nợ USD/lãi thả nổi cao khi lãi suất & tỷ giá có xu hướng đi lên.',
    advisoryImplication:
      'Loại bỏ các mã có rủi ro co biên lãi gộp và áp lực chi phí lãi vay.',
  },
  {
    code: 'F1',
    step: 'F',
    pillar: 'Tỷ trọng Cổ phiếu / Phòng thủ',
    question:
      'Tỷ trọng phân bổ hợp lý giữa Cổ phiếu (tấn công) và Tiền mặt / Trái phiếu / Vàng (phòng thủ) là bao nhiêu?',
    guidance:
      'Điều chỉnh linh hoạt theo 4 mùa kinh tế và kịch bản Sideway vs. Sóng đơn, giải ngân theo phần.',
    advisoryImplication:
      'Đưa ra tỷ trọng cổ phiếu / tiền mặt cụ thể, dễ hành động cho khách hàng.',
  },
  {
    code: 'F2',
    step: 'F',
    pillar: 'Kiểm soát Đòn bẩy (Margin)',
    question:
      'Mức sử dụng Margin hiện tại của khách hàng có an toàn trước rủi ro đảo chiều vĩ mô không?',
    guidance:
      'Tuyệt đối hạ margin khi kinh tế quá nhiệt, lạm phát cao hoặc xuất hiện rủi ro tăng lãi suất; không dùng margin bắt đáy sớm.',
    advisoryImplication:
      'Ngăn chặn rủi ro bán tháo dây chuyền (margin call) cho tài khoản khách hàng.',
  },
  {
    code: 'F3',
    step: 'F',
    pillar: 'Bản tin 5 phần gửi Khách hàng',
    question:
      'Đã hoàn thiện bản tin 5 phần: (1) Tóm tắt tin -> (2) Bối cảnh -> (3) Chính sách/Dòng tiền -> (4) Nhóm ngành -> (5) Hành động?',
    guidance:
      'Trình bày súc tích, rõ luận điểm nhân quả, tránh hô hào cảm tính.',
    advisoryImplication:
      'Gửi bản tin nhất quán giúp khách hàng hiểu lý do và hành động đúng nhịp.',
  },
];
