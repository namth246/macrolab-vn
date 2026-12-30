import type {
  DiscussionPrompt,
  MonetaryReflexDrill,
  QuarterlyDrillCase,
  QuizQuestion,
} from '../types/macro';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: 'Phân biệt khái niệm',
    stage: 1,
    question:
      'Một nhà máy may mặc mua vải sợi về để may áo khoác bán cho người tiêu dùng. Giá trị của lô vải sợi đó có được tính trực tiếp vào GDP như một khoản mục riêng biệt không?',
    options: [
      'Có, vì đó là giao dịch mua bán hợp pháp phát sinh trong năm',
      'Không, vì vải sợi là hàng hóa trung gian đã kết tinh trong giá chiếc áo khoác cuối cùng',
      'Có, nhưng chỉ tính vào GDP danh nghĩa chứ không tính vào GDP thực',
      'Chỉ tính vào GDP nếu lô vải sợi đó được sản xuất trong nước',
    ],
    correctIndex: 1,
    explanation:
      'Không. Lô vải sợi là hàng hóa trung gian, không phải hàng hóa cuối cùng. Giá trị của vải đã kết tinh trong giá bán của chiếc áo khoác hoàn chỉnh; nếu tính riêng cả vải và áo khoác vào GDP sẽ bị tính trùng hai lần.',
  },
  {
    id: 2,
    category: 'Tính toán thực hành',
    stage: 1,
    question:
      'Bạn gửi tiết kiệm 100 triệu đồng với lãi suất danh nghĩa 5,5%/năm, trong khi lạm phát (CPI) năm đó là 4,0%. Lãi suất thực bạn nhận được là bao nhiêu và sức mua thay đổi thế nào?',
    options: [
      '+1,5%/năm — sức mua tăng nhẹ sau một năm',
      '-1,5%/năm — sức mua bị bào mòn',
      '+9,5%/năm — sức mua tăng mạnh',
      '+5,5%/năm — vì lãi suất tiết kiệm đã cố định trên hợp đồng',
    ],
    correctIndex: 0,
    explanation:
      'Lãi suất thực = 5,5% - 4,0% = +1,5%. Vì lãi suất thực dương (+1,5%), sức mua của khoản tiền gửi này tăng nhẹ sau một năm.',
  },
  {
    id: 3,
    category: 'Chính sách tài khóa nghịch chu kỳ',
    stage: 1,
    question:
      'Khái niệm "Chính sách tài khóa nghịch chu kỳ" (counter-cyclical) có nghĩa là Chính phủ sẽ điều chỉnh thuế (T) và chi tiêu công (G) như thế nào khi kinh tế suy thoái so với khi tăng trưởng quá nóng?',
    options: [
      'Suy thoái thì cắt chi đầu tư công & tăng thuế; quá nóng thì bơm mạnh chi tiêu công',
      'Suy thoái thì tăng chi tiêu công (G) & giảm thuế (T) để kích cầu; quá nóng thì thắt chặt ngân sách (giảm chi đầu tư công, tăng thu/thuế) để hạ nhiệt',
      'Giữ nguyên thu – chi ngân sách cố định qua mọi chu kỳ kinh tế',
      'Chỉ dùng thuế thu nhập cá nhân và không bao giờ điều chỉnh đầu tư công',
    ],
    correctIndex: 1,
    explanation:
      'Chính sách tài khóa nghịch chu kỳ đi ngược chiều biến động chu kỳ kinh tế: khi suy thoái, Chính phủ tăng chi tiêu công và giảm thuế để kích tổng cầu; khi tăng trưởng quá nóng, Chính phủ thắt chặt ngân sách (giảm chi đầu tư công, tăng thu/thuế) để hạ nhiệt lạm phát.',
  },
  {
    id: 4,
    category: 'Đọc hiểu mô hình',
    stage: 2,
    question:
      'Tại sao đường Tổng cung ngắn hạn (SRAS) lại đồng biến với mức giá bán, trong khi đường Tổng cung dài hạn (LRAS) không phụ thuộc vào mức giá?',
    options: [
      'Vì trong ngắn hạn doanh nghiệp có thể tự điều chỉnh tỷ giá ngoại tệ',
      'Vì trong ngắn hạn chi phí cố định (như hợp đồng lương) chưa kịp đổi nên giá tăng làm nở biên lãi; còn dài hạn LRAS chỉ phụ thuộc lao động, vốn, công nghệ và thể chế',
      'Vì SRAS chỉ tính cho doanh nghiệp tư nhân còn LRAS chỉ tính cho khu vực công',
      'Vì LRAS bị cố định bởi tỷ lệ dự trữ bắt buộc',
    ],
    correctIndex: 1,
    explanation:
      'Trong ngắn hạn (SRAS), nhiều chi phí cố định như hợp đồng tiền lương chưa kịp điều chỉnh ngay, nên khi giá bán tăng, biên lợi nhuận nở ra khiến doanh nghiệp tăng sản lượng. Trong dài hạn (LRAS), năng lực sản xuất tối đa chỉ phụ thuộc vào lao động, vốn, công nghệ và thể chế.',
  },
  {
    id: 5,
    category: 'Cung tiền M2 & Tạo tiền',
    stage: 3,
    question:
      'Nếu NHTW bơm 2.000 tỷ đồng tiền dự trữ vào hệ thống ngân hàng (MB tăng), có phải lúc nào điều này cũng ngay lập tức gây ra lạm phát không?',
    options: [
      'Có, cứ tăng MB là lạm phát tăng tương ứng ngay lập tức',
      'Không, vì M2 phụ thuộc cả NHTW, NHTM và Người dân/DN; khi bơm cấp cứu thanh khoản (bank run như SCB), tiền chỉ bù phần dự trữ bị rút hụt chứ vòng quay tín dụng không tăng thêm',
      'Chỉ gây lạm phát nếu NHTW phát hành thêm tín phiếu SBV-bill',
      'Không, vì cung tiền M2 không liên quan gì đến dự trữ ngân hàng',
    ],
    correctIndex: 1,
    explanation:
      'Không. NHTW chỉ quyết định tiền mạnh (MB), còn cung tiền (M2) phụ thuộc vào sự phối hợp của cả NHTW, Ngân hàng thương mại và Người dân/DN qua vòng quay tín dụng. Trong tình huống cấp cứu thanh khoản khi xảy ra rút tiền hàng loạt (như vụ SCB), tiền bơm ra chỉ bù phần dự trữ bị rút hụt chứ không đẩy M2 phình to vượt lượng hàng hóa.',
  },
  {
    id: 6,
    category: 'Hành lang lãi suất Việt Nam',
    stage: 3,
    question:
      'Trong Hành lang lãi suất tại Việt Nam, khi thanh khoản Thị trường 2 dư thừa và lãi suất tụt sâu, NHNN dùng công cụ nào làm "sàn mềm" hút tiền? Ngược lại, khi ngân hàng thiếu vốn nhưng đã hết TPCP để cầm cố trên OMO, họ vay qua kênh nào?',
    options: [
      'Hút tiền bằng Lãi suất tái cấp vốn; vay khi hết TPCP qua Tín phiếu SBV-bill',
      'Hút tiền bằng Tín phiếu NHNN (SBV-bill); vay khi hết TPCP bằng hồ sơ tín dụng qua Lãi suất tái cấp vốn (cao hơn OMO ~1–1,5%)',
      'Hút tiền bằng Lãi suất tái chiết khấu; vay khi hết TPCP qua Thị trường 1',
      'NHNN chỉ dùng một mức lãi suất duy nhất cho cả bơm và hút tiền',
    ],
    correctIndex: 1,
    explanation:
      'Khi thừa thanh khoản trên Thị trường 2, NHNN phát hành Tín phiếu NHNN (SBV-bill) làm sàn mềm để hút tiền về. Ngược lại, khi thiếu vốn mà không còn giấy tờ có giá (TPCP) tham gia OMO hay tái chiết khấu, NHTM phải mang hồ sơ tín dụng đến vay qua kênh Lãi suất tái cấp vốn (lãi suất phạt nhẹ cao hơn khoảng 1–1,5%).',
  },
  {
    id: 7,
    category: 'So sánh dòng vốn',
    stage: 3,
    question:
      'Trong Tài khoản vốn và tài chính của Cán cân thanh toán, vì sao một quốc gia ưu tiên dòng vốn FDI hơn dòng vốn FII khi đánh giá tính ổn định tài chính?',
    options: [
      'Vì FII không được phép đầu tư vào thị trường chứng khoán',
      'Vì FDI gắn với nhà máy, thuê đất, công nghệ, việc làm nên ổn định & khó rút đột ngột; còn FII nhạy tâm lý và dễ rút chạy ồ ạt gây áp lực tỷ giá & dự trữ ngoại hối',
      'Vì FDI luôn mang lại lợi nhuận ngắn hạn cao hơn FII',
      'Vì FDI không cần đi qua hệ thống ngân hàng',
    ],
    correctIndex: 1,
    explanation:
      'FDI gắn với xây dựng nhà máy, chuyển giao công nghệ và tạo việc làm nên ổn định, khó rút đột ngột. FII (cổ phiếu, trái phiếu) rất nhạy cảm với tâm lý và có thể rút chạy ồ ạt khi có biến cố, gây áp lực mạnh lên tỷ giá và dự trữ ngoại hối.',
  },
  {
    id: 8,
    category: 'Công thức nợ công',
    stage: 3,
    question:
      'Một quốc gia có lạm phát 6%/năm, lãi suất danh nghĩa TPCP 8%/năm, tăng trưởng GDP thực 5%/năm (ngân sách cân bằng p = 0). Tỷ lệ nợ công trên GDP có xu hướng tăng hay giảm?',
    options: [
      'Tăng nhanh vì lãi suất danh nghĩa (8%) lớn hơn tăng trưởng GDP thực (5%)',
      'Giảm dần vì lãi suất thực r = 2% nhỏ hơn tăng trưởng GDP thực g = 5% (n ≈ -3%)',
      'Đứng yên hoàn toàn vì p = 0',
      'Tăng 2% mỗi năm do lạm phát cao',
    ],
    correctIndex: 1,
    explanation:
      'Tính lãi suất thực r = 8% - 6% = 2%. Áp dụng n ≈ r - g - p = 2% - 5% - 0 = -3%. Vì tăng trưởng GDP thực (5%) lớn hơn lãi suất thực (2%), tỷ lệ nợ công trên GDP có xu hướng giảm dần.',
  },
  {
    id: 9,
    category: 'Bộ ba bất khả thi & Tỷ giá',
    stage: 3,
    question:
      'Khi Fed tăng mạnh lãi suất trong khi Việt Nam muốn giữ lãi suất thấp và mở cửa tự do dòng vốn, NHNN có thể dùng công cụ nào tạm thời trung hòa áp lực tỷ giá, và ngưỡng cảnh báo đỏ theo chuẩn IMF là bao nhiêu?',
    options: [
      'Dùng thuế VAT; ngưỡng cảnh báo đỏ là 1 tháng nhập khẩu',
      'Dùng Dự trữ ngoại hối (bán USD ra thị trường); chuẩn tối thiểu của IMF không nên thấp hơn 3 tháng nhập khẩu (VN tương đương ~85–90 tỷ USD)',
      'Dùng Tỷ lệ dự trữ bắt buộc; ngưỡng cảnh báo đỏ là 20% GDP',
      'In thêm VND mua cổ phiếu; không có giới hạn cảnh báo',
    ],
    correctIndex: 1,
    explanation:
      'NHNN dùng Dự trữ ngoại hối (bán USD) ở tâm tam giác để tạm thời trung hòa Bộ ba bất khả thi. Theo chuẩn tối thiểu của IMF, dự trữ ngoại hối không nên thấp hơn 3 tháng nhập khẩu (~85–90 tỷ USD ở VN); nếu chạm vùng cảnh báo đỏ này, NHNN buộc phải nới biên độ tỷ giá hoặc tăng lãi suất nội tệ.',
  },
  {
    id: 10,
    category: 'Bài học lịch sử',
    stage: 4,
    question:
      'Vì sao cuộc khủng hoảng Stagflation thập niên 1970 tại Mỹ được gọi là thế "tiến thoái lưỡng nan", và Chủ tịch Fed Paul Volcker đã dùng biện pháp gì để chấm dứt nó?',
    options: [
      'Lạm phát cao đi kèm tăng trưởng chậm & thất nghiệp cao; Paul Volcker kiên quyết nâng lãi suất lên gần 20%, chấp nhận suy thoái ngắn hạn để dập lạm phát',
      'Giảm phát kéo dài đi kèm bùng nổ việc làm; Volcker hạ lãi suất về 0%',
      'Thừa thanh khoản ngân hàng; Volcker tăng mạnh thuế quan nhập khẩu',
      'Giá dầu lao dốc sâu; Volcker mua lại toàn bộ cổ phiếu phố Wall',
    ],
    correctIndex: 0,
    explanation:
      'Stagflation là thế tiến thoái lưỡng nan vì lạm phát cao, tăng trưởng chậm và thất nghiệp cao xảy ra cùng lúc. Năm 1979–1982, Paul Volcker đã kiên quyết nâng lãi suất lên gần 20% và siết cung tiền, chấp nhận suy thoái ngắn hạn để dập kỳ vọng lạm phát và khôi phục niềm tin USD.',
  },
  {
    id: 11,
    category: 'Đường cong lợi suất',
    stage: 5,
    question:
      'Khi Đường cong lợi suất trái phiếu chính phủ chuyển từ trạng thái dốc lên bình thường sang trạng thái đảo ngược (lợi suất kỳ hạn dài thấp hơn kỳ hạn ngắn), điều đó phản ánh kỳ vọng gì của dòng tiền lớn?',
    options: [
      'Kinh tế sắp bùng nổ tăng trưởng nóng và NHTW sẽ phải tăng lãi suất liên tục',
      'Tín hiệu cảnh báo đỏ về rủi ro suy thoái: dòng tiền lớn kỳ vọng NHTW sẽ sớm phải cắt giảm lãi suất mạnh để hỗ trợ kinh tế',
      'Lạm phát sắp vượt 10% trong dài hạn',
      'Không mang ý nghĩa dự báo gì cho thị trường chứng khoán',
    ],
    correctIndex: 1,
    explanation:
      'Đường cong lợi suất đảo ngược xảy ra khi kỳ vọng lãi suất tương lai giảm rất mạnh (lớn hơn phần bù rủi ro kỳ hạn dài). Đây là tín hiệu cảnh báo rủi ro suy thoái và cho thấy dòng tiền lớn đang kỳ vọng NHTW sớm phải cắt giảm lãi suất mạnh.',
  },
  {
    id: 12,
    category: 'Ứng dụng đầu tư trái phiếu',
    stage: 5,
    question:
      'Khi lãi suất trên thị trường tài chính gia tăng, giá của các trái phiếu đang lưu hành biến động như thế nào, và bạn cần kiểm tra 5 tiêu chí nào trước khi mua?',
    options: [
      'Giá trái phiếu cũ tăng mạnh; chỉ cần kiểm tra lãi suất coupon cao nhất',
      'Giá trái phiếu cũ giảm xuống (nghịch chiều lãi suất); kiểm tra 5 tiêu chí: chủ thể phát hành, tài sản đảm bảo & dòng tiền, mục đích vốn, kỳ hạn/lãi suất và thanh khoản',
      'Giá trái phiếu đứng yên không đổi theo lãi suất; chỉ cần xem P/E doanh nghiệp',
      'Giá trái phiếu tăng gấp đôi; chỉ cần kiểm tra tỷ giá USD/VND',
    ],
    correctIndex: 1,
    explanation:
      'Khi lãi suất thị trường tăng lên, giá trái phiếu đang lưu hành trên thị trường thứ cấp sẽ giảm xuống (vì lợi suất cố định cũ kém hấp dẫn hơn trái phiếu mới). Trước khi mua cần thẩm định đủ 5 tiêu chí: chủ thể phát hành, tài sản đảm bảo & dòng tiền trả nợ, mục đích dùng vốn, kỳ hạn/lãi suất, và tính thanh khoản.',
  },
];

export const DISCUSSION_PROMPTS: DiscussionPrompt[] = [
  {
    id: 1,
    title: 'Tỷ giá chạm Trần ±5% + FX sát 3 tháng + PMI < 50: Lựa chọn của NHNN',
    prompt:
      'Giả sử bạn quan sát thấy cùng lúc: tỷ giá USD/VND liên tục chạm Trần biên độ ±5%, dự trữ ngoại hối tiến sát ngưỡng 3 tháng nhập khẩu (~85 tỷ USD), nhưng kinh tế trong nước vẫn tăng trưởng chậm và PMI dưới 50 điểm. Dựa trên Bộ ba bất khả thi và Hành lang lãi suất 6 công cụ, NHNN có những lựa chọn gì và điều đó tác động ra sao đến Thị trường 2, Thị trường 1 và thị trường chứng khoán?',
    keyPoints: [
      'Bộ ba bất khả thi ép NHNN không thể vừa giữ lãi suất rất thấp vừa ghìm tỷ giá khi dự trữ FX đã tiến sát vùng cảnh báo đỏ 80–85 tỷ USD.',
      'NHNN ưu tiên phối hợp linh hoạt Hành lang 6 công cụ: giữ Trần OMO để tránh đứt gãy thanh khoản nhưng nhích Sàn mềm Tín phiếu (SBV-bill) để hút bớt VND dư thừa trên Thị trường 2, nâng lãi suất liên ngân hàng giữ chênh lệch lãi suất với USD.',
      'Nếu tỷ giá vẫn chịu áp lực lớn, phải chấp nhận nới tỷ giá trung tâm hoặc để mặt bằng lãi suất TT2 lan sang TT1 -> định giá P/E chứng khoán ngắn hạn bị nén, cần hạ margin và ưu tiên nhóm xuất khẩu / phòng thủ.',
    ],
  },
  {
    id: 2,
    title: 'Liên kết Cung tiền M2, Van BĐS và vì sao bơm MB chưa chắc gây lạm phát ngay',
    prompt:
      'Giải thích mối liên hệ giữa cung tiền M2, tâm lý người tiêu dùng, chiếc "van" bất động sản và tốc độ vòng quay của tiền tại Việt Nam. Vì sao việc NHTW bơm tiền mạnh vào MB đôi khi không tạo ra lạm phát ngay lập tức nếu thiếu vòng quay tín dụng và niềm tin?',
    keyPoints: [
      'NHTW chỉ quyết định tiền mạnh MB = C + R; cung tiền M2 = C + D còn phụ thuộc vào việc NHTM có dám cho vay và Người dân/DN có chi tiêu – gửi tiền quay vòng hay không.',
      'Khi giải cứu thanh khoản (bank run như SCB), tiền bơm vào MB chỉ bù đắp phần dự trữ R bị rút hụt, không mở rộng vòng quay tín dụng nên không tự động tạo lạm phát.',
      'Nếu niềm tin yếu và "van" BĐS tắc nghẽn pháp lý/giá vượt thu nhập, vòng quay 3 tầng chậm lại khiến M2 khó chảy vào Ống 1 (kinh tế thật).',
    ],
  },
  {
    id: 3,
    title: 'Đường cong Lợi suất chuyển từ Dốc lên → Phẳng → Đảo ngược: Xoay tài sản ra sao?',
    prompt:
      'Khi đường cong lợi suất trái phiếu chính phủ chuyển từ trạng thái dốc lên bình thường sang trạng thái phẳng rồi đảo ngược, nhà đầu tư nên điều chỉnh tỷ trọng giữa cổ phiếu (tấn công), trái phiếu kỳ hạn dài (phòng thủ) và vàng (trú ẩn) như thế nào theo 4 mùa kinh tế?',
    keyPoints: [
      'Khi đường cong bắt đầu Phẳng (tín hiệu bất thường đầu tiên, giao thoa Hạ -> Thu): giảm dần margin và tỷ trọng cổ phiếu chu kỳ nhạy lãi suất, nâng tỷ trọng tiền mặt & cổ phiếu phòng thủ.',
      'Khi đường cong Đảo ngược (cảnh báo đỏ suy thoái, dòng tiền lớn cược NHTW sắp phải cắt giảm lãi suất): Trái phiếu chính phủ kỳ hạn dài trở nên rất hấp dẫn vì giá trái phiếu tăng mạnh khi lãi suất hạ (biến động nghịch chiều lãi suất).',
      'Giữ một tỷ trọng Vàng làm tấm khiên nếu lãi suất thực có xu hướng giảm về âm hoặc bất ổn hệ thống tăng; chỉ xoay mạnh sang Cổ phiếu khi kinh tế tạo đáy Mùa Đông và đường cong bắt đầu dốc lên trở lại.',
    ],
  },
  {
    id: 4,
    title: 'So sánh 3 cuộc khủng hoảng 1929, Stagflation 1970 và 2008',
    prompt:
      'So sánh cơ chế gây khủng hoảng của Đại suy thoái 1929, Stagflation 1970 và Khủng hoảng tài chính 2008. Điểm chung nào về đòn bẩy, quản trị tín dụng và kỷ luật chính sách tiền tệ vẫn còn nguyên giá trị trong bối cảnh hiện nay?',
    keyPoints: [
      '1929 và 2008 lặp lại bài học về lòng tham đám đông, hạ chuẩn tín dụng và đòn bẩy quá mức kích hoạt điều chỉnh Sóng đơn khốc liệt.',
      'Stagflation 1970 (và giải pháp quyết liệt của Paul Volcker nâng lãi suất lên ~20%) nhắc nhở rằng phản ứng chính sách tiền tệ nửa vời trước cú sốc chi phí sẽ làm vòng xoáy lạm phát kéo dài.',
      'Trong bối cảnh hiện đại (lạm phát dai dẳng ~3%–3,5%, phân hóa AI vs truyền thống), kỷ luật kiểm soát margin và giữ lãi suất thực dương vừa phải vẫn là nguyên tắc sống còn.',
    ],
  },
  {
    id: 5,
    title: '8 bước ngoặt kinh tế Việt Nam & Vai trò TTCK 10–20 năm tới',
    prompt:
      'Liên hệ hành trình 8 bước ngoặt kinh tế Việt Nam từ 1975 đến nay với triển vọng dịch chuyển dòng vốn trong 10–20 năm tới: vì sao thị trường chứng khoán được kỳ vọng trở thành "bình thông nhau" quan trọng bên cạnh bất động sản?',
    keyPoints: [
      'Việt Nam đã mở dần các đường ống từ Đổi mới (1986), WTO (2007), mạng lưới FTA sang giai đoạn nâng năng suất thực, công nghệ và minh bạch vốn.',
      'Khi mặt bằng giá BĐS tiệm cận trần so với thu nhập bình quân đầu người và thanh khoản chậm, nền kinh tế cần kênh dẫn vốn nhanh trực tiếp vào sản xuất.',
      'Vốn hóa TTCK VN mới quanh ~70% GDP (mục tiêu 120% GDP năm 2030), còn dư địa phát triển cấu trúc rất lớn so với Mỹ (170%–180% GDP).',
    ],
  },
];

export const QUARTERLY_DRILL_CASES: QuarterlyDrillCase[] = [
  {
    id: 'drill-q1',
    title: 'Kỳ công bố Quý mẫu #1 — Tăng trưởng bền vững & Lạm phát êm',
    periodLabel: 'Bài tập 2 phút · Bộ số liệu 1',
    metrics: {
      gdpText: '6,8% YoY (tăng đều 3 quý liền)',
      gdpArrow: 'up',
      cpiText: '3,1% YoY (trong ngưỡng 2%–4%)',
      cpiArrow: 'flat',
      rateText: '4,5% (duy trì thấp, ổn định)',
      rateArrow: 'flat',
      pmiValue: 52.4,
      extraContext:
        'Đường cong lợi suất dốc lên bình thường, tín dụng tăng tốc dương, đơn hàng xuất khẩu và bán lẻ cùng cải thiện.',
    },
    correctSeason: 'spring',
    correctPosture: 'Tấn công có chọn lọc — ưu tiên nhóm Chu kỳ & Ngân hàng',
    explanation:
      'GDP thực tăng ổn định 3 quý liền, CPI êm trong vùng 2%–4%, PMI > 50 (52,4), lãi suất thấp và đường cong lợi suất dốc lên: cấu trúc chuẩn của Mùa Xuân (Y tiến sát LRAS).',
  },
  {
    id: 'drill-q2',
    title: 'Kỳ công bố Quý mẫu #2 — Kinh tế nóng & Lãi suất bắt đầu siết',
    periodLabel: 'Bài tập 2 phút · Bộ số liệu 2',
    metrics: {
      gdpText: '8,9% YoY (vượt xu hướng dài hạn)',
      gdpArrow: 'up',
      cpiText: '5,4% YoY (vượt ngưỡng 4%–5%, pha chậm tăng)',
      cpiArrow: 'up',
      rateText: '6,0% (NHNN nhích Sàn SBV-bill & nâng lãi suất)',
      rateArrow: 'up',
      pmiValue: 54.1,
      extraContext:
        'Tín dụng tăng nóng, Chính phủ bắt đầu thắt chặt tài khóa nghịch chu kỳ (giãn giải ngân công), đường cong lợi suất phẳng dần.',
    },
    correctSeason: 'summer',
    correctPosture: 'Vừa công vừa thủ — hạ dần margin, thu gọn đầu cơ, ưu tiên thanh khoản',
    explanation:
      'Sản lượng vượt tiềm năng (Y > LRAS), CPI vượt 5% và cả chính sách tiền tệ lẫn tài khóa đều chuyển hướng thắt chặt hạ nhiệt: đặc trưng điển hình của Mùa Hạ quá nóng.',
  },
  {
    id: 'drill-q3',
    title: 'Kỳ công bố Quý mẫu #3 — Sức cầu hụt hơi dưới lãi suất cao',
    periodLabel: 'Bài tập 2 phút · Bộ số liệu 3',
    metrics: {
      gdpText: '4,2% YoY (giảm tốc 2 quý liên tiếp)',
      gdpArrow: 'down',
      cpiText: '3,8% YoY (đang chững lại)',
      cpiArrow: 'down',
      rateText: '6,25% (neo cao để bảo vệ tỷ giá)',
      rateArrow: 'flat',
      pmiValue: 48.6,
      extraContext:
        'Đường cong lợi suất phẳng/đảo ngược nhẹ, bán lẻ yếu, giải ngân tín dụng chậm, doanh nghiệp thận trọng mở rộng đầu tư.',
    },
    correctSeason: 'autumn',
    correctPosture: 'Phòng thủ — ưu tiên tiền mặt, trái phiếu chất lượng và nhóm Phòng thủ',
    explanation:
      'GDP chậm lại 2 quý liền, PMI < 50 (48,6) trong khi mặt bằng lãi suất vẫn neo cao làm co hẹp đầu tư: đây là Mùa Thu (Y tụt dưới LRAS).',
  },
  {
    id: 'drill-q4',
    title: 'Kỳ công bố Quý mẫu #4 — Cú sốc năng lượng giữa lúc sản xuất yếu',
    periodLabel: 'Bài tập 2 phút · Bộ số liệu 4',
    metrics: {
      gdpText: '3,4% YoY (suy yếu rõ rệt)',
      gdpArrow: 'down',
      cpiText: '5,8% YoY (xăng dầu & cước vận tải tăng sốc)',
      cpiArrow: 'up',
      rateText: '5,5% (NHTW bị kẹt, không thể hạ lãi suất)',
      rateArrow: 'up',
      pmiValue: 47.9,
      extraContext:
        'Chi phí đầu vào tăng vọt làm co biên lợi nhuận doanh nghiệp, đơn hàng nội địa yếu đi.',
    },
    correctSeason: 'stagflation',
    correctPosture: 'Thận trọng tối đa — giữ vốn, hạ margin, ưu tiên Năng lượng & Phòng thủ',
    explanation:
      'Tăng trưởng chậm + PMI < 50 nhưng CPI lại leo vọt do sốc chi phí đầu vào (SRAS dịch trái): đây là bẫy Đình lạm (Stagflation) tiến thoái lưỡng nan.',
  },
];

export const MONETARY_REFLEX_DRILLS: MonetaryReflexDrill[] = [
  {
    id: 'reflex-sbv-bill',
    tag: 'Hành lang 6 công cụ & Tỷ giá',
    situation:
      'Buổi sáng có tin NHNN phát hành 20.000 tỷ Tín phiếu SBV-bill kỳ hạn 28 ngày khi tỷ giá USD/VND áp sát Trần ±5%. Khách hàng nhắn hỏi: "Có phải NHNN đã tăng lãi suất điều hành và thị trường sắp sập mạnh không?"',
    options: [
      'Đúng, đây là tín hiệu NHNN nâng lãi suất tái cấp vốn nên khuyên khách bán hết toàn bộ cổ phiếu ngay lập tức',
      'Giải thích rõ: SBV-bill là "Sàn mềm" hút thanh khoản dư thừa trên Thị trường 2 để kéo lãi suất liên ngân hàng lên ghìm tỷ giá, chưa phải tăng lãi suất điều hành TT1; nhưng ngắn hạn P/E có thể chịu áp lực nên hạ margin và lọc DN nợ USD',
      'Tin này không ảnh hưởng gì tới thị trường chứng khoán nên khuyến nghị dùng tối đa margin mua đuổi',
    ],
    correctIndex: 1,
    explanation:
      'Tín phiếu NHNN (SBV-bill) là công cụ Sàn mềm trong Hành lang 6 công cụ nhằm hút VND dư thừa trên Thị trường 2 để giữ chênh lệch lãi suất VND–USD. Nó chưa đồng nghĩa tăng lãi suất điều hành Thị trường 1, nhưng báo hiệu áp lực tỷ giá -> cần hạ margin và thận trọng ngắn hạn.',
  },
  {
    id: 'reflex-bank-run-m2',
    tag: 'Tiền mạnh MB vs. Cung tiền M2',
    situation:
      'Xuất hiện sự cố rút tiền hàng loạt tại một ngân hàng yếu, NHNN phải bơm thanh khoản khẩn cấp (tăng MB). Khách hàng lo lắng hỏi: "Bơm tiền cứu ngân hàng thế này chắc chắn lạm phát phi mã, có nên vay tiền mua đất/vàng ngay không?"',
    options: [
      'Khuyên khách vay margin ngay vì cứ NHTW bơm tiền vào MB là lạm phát chắc chắn bùng nổ ngay lập tức',
      'Trấn an bằng cơ chế MB vs. M2: bơm cứu thanh khoản bank run chỉ bù đắp phần dự trữ R bị rút hụt chứ không làm vòng quay tín dụng và cung tiền M2 phình to -> không tự động gây lạm phát; tuyệt đối không FOMO vay đòn bẩy',
      'Khuyên khách rút toàn bộ tiền gửi ở mọi ngân hàng về giữ tiền mặt trong két sắt',
    ],
    correctIndex: 1,
    explanation:
      'Theo bài học thực tế (như vụ SCB cuối 2022 hay 2008), NHTW chỉ quyết định MB; còn M2 phụ thuộc cả NHTM và Người dân/DN. Bơm cấp cứu thanh khoản chỉ bù phần dự trữ R bị rút hụt chứ không đẩy vòng quay tín dụng tăng thêm, nên không tự tạo lạm phát.',
  },
  {
    id: 'reflex-yield-curve',
    tag: 'Đường cong Lợi suất',
    situation:
      'Lợi suất Trái phiếu Chính phủ kỳ hạn 10 năm vừa giảm xuống thấp hơn kỳ hạn 1 năm (Đường cong Đảo ngược) trong khi PMI giảm về dưới 50. Bạn nên định hướng phân bổ tài sản cho khách hàng ra sao?',
    options: [
      'Tăng mạnh cổ phiếu chu kỳ đòn bẩy cao vì kinh tế sắp bùng nổ tăng trưởng nóng',
      'Hạ margin và tỷ trọng cổ phiếu chu kỳ; tăng tỷ trọng phòng thủ, đặc biệt chú ý Trái phiếu chính phủ kỳ hạn dài (giá hưởng lợi khi NHTW sắp phải hạ lãi suất) và một phần Vàng trú ẩn',
      'Bán toàn bộ trái phiếu kỳ hạn dài vì lợi suất dài hạn thấp hơn ngắn hạn là vô giá trị',
    ],
    correctIndex: 1,
    explanation:
      'Đường cong lợi suất đảo ngược là cảnh báo đỏ suy thoái: dòng tiền lớn đang kỳ vọng NHTW sẽ sớm phải cắt mạnh lãi suất. Khi lãi suất hạ, giá trái phiếu kỳ hạn dài tăng mạnh (nghịch chiều lãi suất), đóng vai trò tài sản phòng thủ xuất sắc.',
  },
  {
    id: 'reflex-bond-price',
    tag: 'Định giá Trái phiếu',
    situation:
      'Khách hàng đang nắm giữ một lô trái phiếu lãi suất cố định 7%/năm (kỳ hạn còn 5 năm). Mặt bằng lãi suất thị trường vừa tăng thêm 1,5%/năm. Khách hỏi nếu bán lại ngay trên thị trường thứ cấp thì giá trái phiếu này thay đổi thế nào?',
    options: [
      'Giá trái phiếu cũ sẽ giảm xuống vì lãi suất cố định 7% kém hấp dẫn hơn so với trái phiếu mới phát hành ở mức 8,5%',
      'Giá trái phiếu cũ sẽ tăng thêm 1,5% tương ứng mức tăng lãi suất thị trường',
      'Giá trái phiếu luôn cố định đúng mệnh giá nên bán lúc nào cũng không lỗ vốn',
    ],
    correctIndex: 0,
    explanation:
      'Giá trái phiếu trên thị trường thứ cấp biến động NGHỊCH CHIỀU với lãi suất thị trường: khi lãi suất mới tăng lên, trái phiếu cũ có coupon thấp hơn phải giảm giá bán mới thu hút được người mua.',
  },
  {
    id: 'reflex-low-rate-trap',
    tag: 'Quản trị rủi ro tài chính',
    situation:
      'Lãi suất vay ưu đãi 12 tháng đầu đang ở đáy 8%/năm (sau đó thả nổi theo biên độ thị trường). Một khách hàng muốn vay đòn bẩy 70% để mua tài sản kém thanh khoản khi kinh tế bắt đầu bước sang Mùa Hạ nóng. Phản xạ tư vấn đúng nhất là gì?',
    options: [
      'Ủng hộ khách vay tối đa vì lãi suất 8% rất rẻ và chắc chắn sẽ giữ mãi ở mức này trong 10 năm tới',
      'Cảnh báo "bẫy lãi vay thấp": khi kinh tế nóng (Mùa Hạ -> Thu), lãi suất thả nổi có thể vọt lên 15%–20%/năm gây áp lực dòng tiền và bán tháo; khuyên giữ tỷ lệ vay an toàn, ưu tiên tài sản thanh khoản',
      'Khuyên khách chuyển sang vay ngắn hạn để đầu tư tài sản dài hạn cho lãi thấp hơn',
    ],
    correctIndex: 1,
    explanation:
      'Giai đoạn 1 nhấn mạnh một trong 4 lợi ích thiết thực nhất của hiểu vĩ mô – tiền tệ là tránh "bẫy lãi vay thấp" khi không lường trước rủi ro lãi thả nổi tăng vọt theo chu kỳ lãi suất.',
  },
];
