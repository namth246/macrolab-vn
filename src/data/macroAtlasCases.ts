import type { HistoricalCaseStudy } from '../types/macroAtlas';

/**
 * 24 Canonical Historical Macro Case Studies (2 per Regime R01..R12 — International & Vietnam)
 * Designed for both Study Reference, Blind Diagnosis Simulation, and 1-Click A-Z Workbench Practice.
 */
export const HISTORICAL_CASE_STUDIES: HistoricalCaseStudy[] = [
  // ==================== R01: GOLDILOCKS / SPRING ====================
  {
    id: 'cs-r01-vn-2016',
    regimeId: 'R01',
    region: 'Việt Nam',
    period: '2016–2018',
    title: 'Việt Nam 2016–2018: Sóng Hội nhập FTA & VN-Index vượt đỉnh 1.200',
    shortSubtitle: 'Tăng trưởng 6,2%–7,1%, CPI êm 2,7%–3,5%, FDI dồi dào',
    blindBriefing: {
      clueMetrics: [
        'GDP thực tăng đều 6,2% → 6,8% → 7,1% qua 3 năm liên tiếp',
        'CPI ổn định 2,7%–3,5% (êm trong vùng mục tiêu 2%–4%)',
        'Lãi suất điều hành giữ ổn định, tỷ giá biến động rất hẹp (< 2%/năm)',
        'Vốn FDI và khối ngoại FII giải ngân ròng mạnh, cổ phần hóa doanh nghiệp lớn sôi động',
      ],
      headlineClue:
        'Sản xuất mở rộng (PMI > 52 liên tiếp), lợi nhuận ngân hàng sau tái cơ cấu nợ xấu bứt phá mạnh và lạm phát hoàn toàn trong tầm kiểm soát.',
      questionAction: 'Chiến lược danh mục và nhóm ngành tối ưu nhất trong bối cảnh này là gì?',
      actionOptions: [
        'Ưu tiên Cổ phiếu tăng trưởng & đầu ngành (Ngân hàng, Tiêu dùng, BĐS sạch, VLXD), giữ tỷ trọng cổ phiếu cao 70%–80%',
        'Bán sạch cổ phiếu giữ 100% vàng và tiền mặt vì kinh tế tăng 3 năm liền chắc chắn sắp vỡ nợ',
        'Chỉ mua nhóm Phòng thủ Điện – Nước và tuyệt đối tránh nhóm Ngân hàng',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Sau giai đoạn tái cơ cấu hệ thống ngân hàng 2012–2015, Việt Nam bước vào giai đoạn sức khỏe vàng 2016–2018 với mạng lưới FTA thế hệ mới, FDI đổ mạnh, tỷ giá ổn định và nợ xấu được xử lý mạnh tay.',
    transmissionChain:
      'AD tăng đều đi cùng năng lực sản xuất mới từ FDI (LRAS dịch phải) → lợi nhuận doanh nghiệp (EPS) tăng thật + dòng vốn ngoại FII kéo giãn định giá P/E.',
    actualMarketOutcome:
      'VN-Index tăng hơn gấp đôi từ vùng ~550 điểm (đầu 2016) lên đỉnh lịch sử 1.204 điểm (tháng 4/2018); nhóm Ngân hàng (VCB, MBB, CTG), Tiêu dùng (VNM, MWG) và BĐS đầu ngành dẫn sóng mạnh mẽ.',
    brokerLesson:
      'Trong Mùa Xuân Goldilocks, rủi ro lớn nhất không phải là thị trường sập mà là bán non cổ phiếu đầu ngành quá sớm vì tâm lý sợ độ cao. Chỉ bắt đầu hạ tỷ trọng khi định giá P/E quá đắt hoặc CPI/tỷ giá bắt đầu phát tín hiệu nóng.',
    workbenchSeed: {
      inputType: 'Số liệu định kỳ',
      macroAxis: 'AD',
      shifts: { adShift: 1, srasShift: 0, lrasShift: 1 },
      regulatorPriority: 'growth',
      corridorSignal: 'neutral',
      yieldCurveState: 'normal',
      equityAllocation: 75,
      defensiveAllocation: 25,
      policyDirection:
        'NHNN giữ ổn định lãi suất và tỷ giá, mua bổ sung dự trữ ngoại hối; Chính phủ đẩy mạnh cổ phần hóa và thu hút FDI.',
      marginGuidance:
        'Nắm giữ tỷ trọng cổ phiếu cao (70%–80%), có thể dùng margin nhẹ có kỷ luật ở cổ phiếu Ngân hàng & Bluechip đầu ngành.',
    },
  },
  {
    id: 'cs-r01-us-2013',
    regimeId: 'R01',
    region: 'Quốc tế',
    period: '2012–2019',
    title: 'Mỹ 2012–2019: Siêu chu kỳ Phục hồi Lãi suất thấp & Lạm phát êm',
    shortSubtitle: 'GDP 2%–3% ổn định, CPI < 2%, S&P 500 tăng dài nhất lịch sử',
    blindBriefing: {
      clueMetrics: [
        'GDP thực nền kinh tế lớn nhất thế giới tăng đều 2,0%–2,9%/năm',
        'Lạm phát CPI & PCE liên tục neo dưới mục tiêu 2,0%',
        'Tỷ lệ thất nghiệp giảm đều từ > 8% về mức thấp kỷ lục 3,5%',
        'Đường cong lợi suất dốc lên bình thường, lãi suất NHTW nâng rất chậm và thận trọng',
      ],
      headlineClue:
        'Tăng trưởng vừa phải không gây quá nhiệt giúp NHTW giữ chi phí vốn cực thấp suốt nhiều năm, doanh nghiệp công nghệ và tiêu dùng mở rộng biên lãi bền vững.',
      questionAction: 'Định hướng phân bổ tài sản nào phát huy sức mạnh kép tốt nhất?',
      actionOptions: [
        'Nắm giữ dài hạn Cổ phiếu tăng trưởng chất lượng cao (75%–85%), hạn chế chạy sang tiền mặt/vàng dài hạn',
        'Chuyển toàn bộ sang Trái phiếu ngắn hạn vì sợ giảm phát kéo dài',
        'Đầu cơ hoàn toàn vào Dầu khí vì lạm phát sắp vọt lên 10%',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Hậu khủng hoảng 2008, kinh tế Mỹ bước vào giai đoạn mở rộng bền bỉ nhất lịch sử hiện đại: tăng trưởng việc làm đều đặn nhưng công nghệ & toàn cầu hóa giữ lạm phát dưới 2%.',
    transmissionChain:
      'Lãi suất thực thấp + năng suất công nghệ mở rộng (LRAS dịch phải) → chi phí vốn rẻ kéo dài, thúc đẩy mua lại cổ phiếu và tăng trưởng lợi nhuận kép.',
    actualMarketOutcome:
      'S&P 500 tăng hơn 150% và Nasdaq tăng gấp 3 lần trong giai đoạn 2012–2019; giá Vàng đi ngang/giảm suốt gần 7 năm từ đỉnh 2011.',
    brokerLesson:
      'Khi tăng trưởng ổn định và lạm phát thấp (Goldilocks), tiền mặt và vàng có chi phí cơ hội rất lớn; chiến lược tích sản cổ phiếu doanh nghiệp chất lượng (tư duy Warren Buffett) thắng áp đảo.',
    workbenchSeed: {
      inputType: 'Số liệu định kỳ',
      macroAxis: 'LRAS',
      shifts: { adShift: 1, srasShift: 0, lrasShift: 1 },
      regulatorPriority: 'growth',
      corridorSignal: 'neutral',
      yieldCurveState: 'normal',
      equityAllocation: 80,
      defensiveAllocation: 20,
      policyDirection:
        'Fed duy trì mặt bằng lãi suất thấp thân thiện và chỉ bình thường hóa rất chậm theo tốc độ việc làm.',
      marginGuidance:
        'Ưu tiên nắm giữ cổ phiếu chất lượng dài hạn bằng vốn thật, hạn chế lướt sóng ra vào mất vị thế.',
    },
  },

  // ==================== R02: REFLATION / EARLY CYCLE ====================
  {
    id: 'cs-r02-vn-2020',
    regimeId: 'R02',
    region: 'Việt Nam',
    period: '2020–2021',
    title: 'Việt Nam 2020–2021: Sóng Tiền rẻ Covid-19 & VN-Index từ 650 lên 1.500',
    shortSubtitle: 'NHNN 3 lần hạ lãi suất, dòng tiền F0 tràn mạnh vào Ống 2',
    blindBriefing: {
      clueMetrics: [
        'GDP lao dốc mạnh về ~2,5%–2,9% do cú sốc đóng cửa kinh tế (Y << LRAS)',
        'Lạm phát CPI hạ nhiệt nhanh xuống vùng rất thấp (~1,8%–3,2%)',
        'NHTW cắt mạnh lãi suất điều hành 3 lần liên tiếp (-1,5% đến -2,0%), lãi tiền gửi rơi đáy',
        'Tài khoản mở mới của nhà đầu tư cá nhân tăng kỷ lục, thanh khoản sàn vọt gấp 4–5 lần',
      ],
      headlineClue:
        'Sản xuất thật (Ống 1) còn đình trệ nhưng chi phí thuê tiền cực rẻ khiến dòng tiền nhàn rỗi rút khỏi tiết kiệm ồ ạt đổ sang Ống 2 (Chứng khoán & Tài sản).',
      questionAction: 'Với tư cách môi giới, nhận định và nhóm ngành ưu tiên đúng nhịp nhất là gì?',
      actionOptions: [
        'Chứng khoán phản ánh kỳ vọng trước GDP: chuyển từ Thủ sang Công, ưu tiên nhóm nhạy thanh khoản (Chứng khoán, Ngân hàng, Thép, BĐS)',
        'Chờ đến khi GDP quay lại 8% và hết hoàn toàn dịch bệnh mới bắt đầu mua cổ phiếu',
        'Đứng ngoài 100% tiền mặt gửi tiết kiệm lãi suất 4% để chờ chắc chắn',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Dịch Covid-19 đầu năm 2020 làm hoạt động kinh tế đóng băng tạm thời, nhưng NHNN phản ứng cực nhanh bằng 3 đợt hạ lãi suất điều hành, giãn hoãn nợ và giữ thanh khoản dồi dào.',
    transmissionChain:
      'Lãi suất hạ sâu → tiền gửi tiết kiệm kém hấp dẫn → dòng tiền chảy mạnh vào Đường ống 2 (thị trường chứng khoán) kéo giãn mạnh P/E ngay trước khi lợi nhuận doanh nghiệp hồi phục.',
    actualMarketOutcome:
      'Từ đáy ~650 điểm tháng 3/2020, VN-Index tăng hơn 130% lên trên 1.500 điểm cuối 2021; cổ phiếu Chứng khoán, Thép (HPG), Ngân hàng và BĐS tăng bằng lần.',
    brokerLesson:
      'Đừng đợi số liệu kinh tế thật đẹp mới mua ở đáy Mùa Đông — khi NHTW đảo chiều hạ lãi suất mạnh và tín dụng/thanh khoản đổi chiều dương, chứng khoán luôn chạy trước kinh tế thật 1–2 quý.',
    workbenchSeed: {
      inputType: 'Thay đổi chính sách',
      macroAxis: 'AD',
      shifts: { adShift: 1, srasShift: 0, lrasShift: 0 },
      regulatorPriority: 'growth',
      corridorSignal: 'omo-inject',
      yieldCurveState: 'normal',
      equityAllocation: 75,
      defensiveAllocation: 25,
      policyDirection:
        'NHNN hạ mạnh lãi suất điều hành 3 lần, bơm thanh khoản dồi dào; Chính phủ kích cầu tài khóa và giãn thuế.',
      marginGuidance:
        'Chuyển từ phòng thủ sang tấn công quyết liệt ở nhóm Chứng khoán, Ngân hàng, Thép khi thanh khoản xác nhận bứt phá.',
    },
  },
  {
    id: 'cs-r02-global-2020',
    regimeId: 'R02',
    region: 'Quốc tế',
    period: '2020–2021',
    title: 'Mỹ & Toàn cầu 2020–2021: Fed bơm > 4.000 tỷ USD (QE) & Hạ dự trữ bắt buộc về 0%',
    shortSubtitle: 'Phối hợp Tiền tệ 0% + Tài khóa mở rộng lịch sử kéo hồi phục chữ V',
    blindBriefing: {
      clueMetrics: [
        'Kinh tế sụt giảm đột ngột trong quý 2, thất nghiệp nhảy vọt trên 14%',
        'NHTW lớn nhất thế giới đưa lãi suất về 0%, hạ tỷ lệ dự trữ bắt buộc về 0% và bơm > 4.000 tỷ USD',
        'Chính phủ phát trực tiếp gói hỗ trợ tiền mặt cho hộ gia đình (tài khóa nghịch chu kỳ cực mạnh)',
        'Lợi suất trái phiếu kho bạc chạm đáy lịch sử (< 0,7%), lãi suất thực âm sâu',
      ],
      headlineClue:
        'Hai bàn tay Tiền tệ và Tài khóa cùng mở hết van ở quy mô chưa từng có trong lịch sử hiện đại, thúc đẩy làn sóng tái lạm phát (Reflation) toàn cầu.',
      questionAction: 'Kênh tài sản nào sẽ phản ứng bùng nổ sớm nhất?',
      actionOptions: [
        'Cổ phiếu tăng trưởng/công nghệ, Vàng (do lãi suất thực âm) và hàng hóa phục hồi đồng loạt chữ V',
        'Tiền mặt USD gửi không kỳ hạn sinh lời cao nhất',
        'Thị trường chứng khoán sẽ giảm tiếp 5 năm bất chấp gói bơm 4.000 tỷ USD',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Để chặn lặp lại Đại khủng hoảng 1929 khi Covid-19 bùng phát, Fed và Chính phủ Mỹ tung gói kích thích kép lớn chưa từng có, đẩy cung tiền M2 Mỹ tăng vọt hơn 25% chỉ trong một năm.',
    transmissionChain:
      'Bơm MB + phát tiền trực tiếp cho người dân (tăng thẳng C và tiền gửi D) → M2 bùng nổ → giá cổ phiếu, bất động sản, vàng và crypto tăng vọt (sau đó tạo mầm mống lạm phát 2022).',
    actualMarketOutcome:
      'S&P 500 tăng hơn 100% từ đáy tháng 3/2020 lên đỉnh cuối 2021; giá Vàng vượt 2.000 USD/oz lần đầu tiên; hàng hóa công nghiệp tăng mạnh.',
    brokerLesson:
      'Không bao giờ "chống lại NHTW" khi cả Tiền tệ lẫn Tài khóa cùng mở hết van ở đáy suy thoái — nhưng hãy ghi nhớ độ trễ 12–18 tháng của việc bơm M2 quá mức sẽ tạo ra sóng lạm phát Mùa Hạ kế tiếp.',
    workbenchSeed: {
      inputType: 'Thay đổi chính sách',
      macroAxis: 'AD',
      shifts: { adShift: 1, srasShift: 0, lrasShift: 0 },
      regulatorPriority: 'growth',
      corridorSignal: 'omo-inject',
      yieldCurveState: 'normal',
      equityAllocation: 75,
      defensiveAllocation: 25,
      policyDirection:
        'Fed đưa lãi suất & dự trữ bắt buộc về 0%, mua tài sản QE > 4.000 tỷ USD kết hợp gói tài khóa hỗ trợ trực tiếp.',
      marginGuidance:
        'Giải ngân quyết liệt theo từng phần vào cổ phiếu dẫn dắt và giữ một phần vàng phòng hộ mất giá tiền giấy.',
    },
  },

  // ==================== R03: OVERHEATING / SUMMER ====================
  {
    id: 'cs-r03-vn-2011',
    regimeId: 'R03',
    region: 'Việt Nam',
    period: '2010–2011',
    title: 'Việt Nam 2010–2011: Tín dụng nóng, CPI 18,6% & Nghị quyết 11 siết chặt',
    shortSubtitle: 'Hậu quả kích cầu quá đà 2009: Lãi suất vọt 14–15%, chứng khoán rơi sâu',
    blindBriefing: {
      clueMetrics: [
        'Tăng trưởng tín dụng nhiều năm liền vọt 30%–38%/năm, dòng tiền đổ mạnh vào BĐS và đầu tư dàn trải',
        'Lạm phát CPI tăng tốc vượt 11% rồi chạm đỉnh 18,6% (pha chậm tăng đồng loạt)',
        'Tỷ giá chịu áp lực mất giá mạnh, nhập siêu lớn kéo dài',
        'Chính phủ ban hành nghị quyết ưu tiên kiềm chế lạm phát, NHTW nâng lãi suất tái cấp vốn lên 14%–15%',
      ],
      headlineClue:
        'Kinh tế tăng trưởng nóng vượt năng lực hấp thụ (Y > LRAS), giá tài sản và giá tiêu dùng cùng leo thang buộc nhà điều hành phải phanh gấp cả tiền tệ lẫn tài khóa.',
      questionAction: 'Hành động khẩn cấp nhất để bảo vệ tài khoản khách hàng là gì?',
      actionOptions: [
        'Hạ sạch margin, giảm mạnh cổ phiếu BĐS/đòn bẩy cao, chuyển sang tiền mặt (lãi suất gửi rất cao) và một phần vàng phòng hộ',
        'Tăng cường vay lãi suất thả nổi 18% để bắt đáy cổ phiếu BĐS đầu cơ',
        'Mua mạnh trái phiếu doanh nghiệp kỳ hạn 10 năm ngay khi lạm phát đang leo thang',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Sau gói kích cầu hỗ trợ lãi suất 2009, cung tiền M2 và tín dụng tăng quá nóng vượt xa năng lực sản xuất thật, đẩy lạm phát 2011 lên 18,58% và gây bất ổn tỷ giá. Chính phủ buộc ban hành Nghị quyết 11/NQ-CP siết mạnh tín dụng phi sản xuất và cắt giảm đầu tư công.',
    transmissionChain:
      'Y > LRAS do tín dụng nóng → CPI 2 chữ số → NHNN siết van tiền tệ mạnh (lãi suất huy động thực tế vọt 14%–18%) + tài khóa thắt chặt → P/E thị trường bị nén cực mạnh, nợ xấu BĐS bùng phát.',
    actualMarketOutcome:
      'VN-Index giảm sâu từ vùng > 500 điểm về ~350 điểm năm 2011; thị trường BĐS đóng băng suốt 2011–2013; hàng loạt doanh nghiệp dùng đòn bẩy cao mất thanh khoản.',
    brokerLesson:
      'Đây là bài học kinh điển nhất tại Việt Nam về Mùa Hạ quá nhiệt: khi tín dụng tăng quá nóng và CPI bứt qua ngưỡng cảnh báo, lãi suất gửi ngân hàng sẽ hút cạn dòng tiền sàn chứng khoán — hạ margin sớm là điều sống còn.',
    workbenchSeed: {
      inputType: 'Thay đổi chính sách',
      macroAxis: 'AD+SRAS',
      shifts: { adShift: 1, srasShift: -1, lrasShift: 0 },
      regulatorPriority: 'inflation',
      corridorSignal: 'sbv-bill',
      yieldCurveState: 'flat',
      equityAllocation: 35,
      defensiveAllocation: 65,
      policyDirection:
        'NHNN nâng mạnh lãi suất điều hành và siết hạn mức tín dụng phi sản xuất; Chính phủ cắt giảm đầu tư công theo tài khóa nghịch chu kỳ.',
      marginGuidance:
        'Hạ ngay toàn bộ margin về 0%, thu gọn cổ phiếu BĐS/đòn bẩy cao, tận dụng lãi suất tiền gửi cao để bảo toàn vốn.',
    },
  },
  {
    id: 'cs-r03-us-1999',
    regimeId: 'R03',
    region: 'Quốc tế',
    period: '1999–2000',
    title: 'Mỹ 1999–2000: Bong bóng Dot-com & Chu kỳ nâng lãi suất cuối sóng của Fed',
    shortSubtitle: 'Tăng trưởng nóng, định giá P/E phi mã, Fed nâng lãi suất châm ngòi vỡ bong bóng',
    blindBriefing: {
      clueMetrics: [
        'GDP tăng nóng trên 4,5%–4,8%/năm, thất nghiệp xuống đáy 30 năm (~3,9%)',
        'Lạm phát nhích từ 1,6% lên 3,4%, áp lực tiền lương tăng rõ rệt',
        'NHTW nâng lãi suất liên tiếp 6 lần từ 4,75% lên 6,50% để hạ nhiệt kinh tế',
        'Định giá P/E nhóm cổ phiếu công nghệ vượt 100x–200x, nhà đầu tư dùng margin kỷ lục',
      ],
      headlineClue:
        'Làn sóng công nghệ mới thật sự có giá trị dài hạn nhưng định giá thị trường đã đi quá xa lợi nhuận thật đúng lúc NHTW siết chi phí vốn.',
      questionAction: 'Cách xử lý danh mục khôn ngoan khi nhận ra trạng thái Mùa Hạ quá nhiệt này là gì?',
      actionOptions: [
        'Chốt lời dần nhóm tăng trưởng P/E quá đắt chưa có dòng tiền thật, hạ margin, xoay sang nhóm giá trị/phòng thủ & tiền mặt',
        'Vay tối đa margin dồn vào các cổ phiếu công nghệ mới lên sàn chưa có doanh thu',
        'Tin rằng công nghệ mới khiến lãi suất tăng 6,5% không còn tác dụng nén định giá',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Cuối thập niên 1990, bùng nổ Internet kéo đầu tư tư nhân và đầu cơ chứng khoán lên cực điểm. Khi kinh tế có dấu hiệu quá nóng (Y > LRAS), Fed liên tục nâng lãi suất lên 6,5% và đường cong lợi suất đảo ngược vào năm 2000.',
    transmissionChain:
      'Lãi suất tăng 175 bps → chiết khấu dòng tiền tương lai của cổ phiếu công nghệ P/E cao bị nén mạnh → vỡ bong bóng đầu cơ (Ống 2 xì hơi).',
    actualMarketOutcome:
      'Chỉ số Nasdaq lao dốc gần 78% từ đỉnh tháng 3/2000 đến đáy 2002; trong khi các cổ phiếu giá trị có dòng tiền thật (như danh mục Warren Buffett) trụ vững vượt trội.',
    brokerLesson:
      'Ngay cả một cuộc cách mạng công nghệ có thật (như Internet 1999 hay AI hiện đại) vẫn không miễn nhiễm với quy luật định giá khi NHTW nâng lãi suất hạ nhiệt Mùa Hạ.',
    workbenchSeed: {
      inputType: 'Số liệu định kỳ',
      macroAxis: 'AD',
      shifts: { adShift: 1, srasShift: 0, lrasShift: 0 },
      regulatorPriority: 'inflation',
      corridorSignal: 'sbv-bill',
      yieldCurveState: 'flat',
      equityAllocation: 45,
      defensiveAllocation: 55,
      policyDirection:
        'Fed nâng lãi suất 6 lần liên tiếp lên 6,5% để kéo tổng cầu đang quá nhiệt về lại tiềm năng LRAS.',
      marginGuidance:
        'Cắt margin khỏi nhóm cổ phiếu P/E quá cao chưa có lợi nhuận thật, nâng tỷ trọng tiền mặt và cổ phiếu giá trị có dòng tiền.',
    },
  },

  // ==================== R04: SLOWDOWN / AUTUMN ====================
  {
    id: 'cs-r04-us-2022',
    regimeId: 'R04',
    region: 'Quốc tế',
    period: '2022–2023',
    title: 'Mỹ 2022–2023: Fed nâng lãi suất nhanh nhất 40 năm & Đường cong đảo ngược sâu',
    shortSubtitle: 'Fed từ 0% lên 5,5%, DXY vọt 114, cú sốc định giá cả Cổ phiếu lẫn Trái phiếu',
    blindBriefing: {
      clueMetrics: [
        'CPI Mỹ vọt lên 8%–9% rồi hạ dần về 3%–4% nhưng vẫn trên mục tiêu 2%',
        'Fed tăng lãi suất thần tốc từ 0% lên 5,25%–5,50% trong 16 tháng và hút tiền QT',
        'Đường cong lợi suất 10Y–2Y đảo ngược sâu nhất kể từ năm 1981',
        'Chỉ số USD (DXY) tăng dựng đứng, dòng vốn toàn cầu rút mạnh khỏi các thị trường mới nổi',
      ],
      headlineClue:
        'Chi phí vốn toàn cầu tăng đột ngột khiến cả định giá cổ phiếu lẫn giá trái phiếu dài hạn đang lưu hành đều bị chiết khấu mạnh, tạo áp lực tỷ giá lớn lên châu Á.',
      questionAction: 'Chiến lược phòng thủ phù hợp nhất trong giai đoạn lãi suất tăng sốc và neo cao này là gì?',
      actionOptions: [
        'Ưu tiên Tiền mặt lãi suất cao/ngắn hạn và cổ phiếu phòng thủ ít nợ; tránh xa cổ phiếu tăng trưởng P/E cao, vay nợ USD và chỉ gom trái phiếu dài hạn khi lãi suất sắp tạo đỉnh',
        'Vay nợ USD mở rộng đòn bẩy mua cổ phiếu công nghệ thua lỗ',
        'Bỏ qua tỷ giá và mua đuổi cổ phiếu bất động sản vay lãi thả nổi',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Sau khi lạm phát 2021–2022 chứng minh không còn là "tạm thời", Fed thực hiện chu kỳ thắt chặt nhanh nhất kể từ thời Paul Volcker, đẩy lãi suất điều hành lên 5,25%–5,5% và duy trì cao kéo dài.',
    transmissionChain:
      'Fed nâng lãi suất nhanh → lợi suất USD tăng mạnh → rút vốn FII toàn cầu về USD → nén P/E toàn cầu, làm giá trái phiếu dài hạn giảm mạnh (nghịch chiều lãi suất) và gây áp lực tỷ giá thị trường mới nổi.',
    actualMarketOutcome:
      'Năm 2022 cả S&P 500 (-19%) lẫn Trái phiếu kho bạc Mỹ dài hạn (-30%) cùng giảm hiếm thấy; nhóm Năng lượng là điểm sáng hiếm hoi; các đồng tiền châu Á mất giá mạnh.',
    brokerLesson:
      'Hiểu quy luật giá trái phiếu nghịch chiều lãi suất và tác động của Fed lên dòng vốn FII giúp môi giới tránh bẫy "mua trái phiếu dài hạn quá sớm khi lãi suất mới bắt đầu tăng" và cảnh báo sớm áp lực tỷ giá trong nước.',
    workbenchSeed: {
      inputType: 'Thay đổi chính sách',
      macroAxis: 'AD',
      shifts: { adShift: -1, srasShift: 0, lrasShift: 0 },
      regulatorPriority: 'inflation',
      corridorSignal: 'sbv-bill',
      yieldCurveState: 'inverted',
      equityAllocation: 35,
      defensiveAllocation: 65,
      policyDirection:
        'Fed giữ lãi suất vùng cao 5,25%–5,5% và thắt chặt định lượng QT để đưa lạm phát về gần 2%.',
      marginGuidance:
        'Giữ 0% margin, ưu tiên tiền mặt lãi suất cao và doanh nghiệp ít nợ/dòng tiền dương; tránh DN nợ USD.',
    },
  },
  {
    id: 'cs-r04-vn-2022',
    regimeId: 'R04',
    region: 'Việt Nam',
    period: '2022–2023',
    title: 'Việt Nam 2022–2023: Siết thanh khoản, Đóng băng BĐS & Khủng hoảng TPDN',
    shortSubtitle: 'NHNN nâng lãi suất +200 bps giữ tỷ giá, van BĐS tắc, VN-Index mất > 35%',
    blindBriefing: {
      clueMetrics: [
        'Fed tăng mạnh lãi suất khiến tỷ giá USD/VND áp sát trần, NHNN bán lượng lớn dự trữ FX rồi nâng lãi suất điều hành +200 bps',
        'Thị trường trái phiếu doanh nghiệp (TPDN) đóng băng sau các sai phạm phát hành',
        'Van bất động sản bị khóa thanh khoản, lãi suất huy động Thị trường 1 bật lên 9%–11%/năm',
        'PMI nhiều tháng lùi về dưới mốc 50 điểm, tăng trưởng tín dụng đầu năm sau chững mạnh',
      ],
      headlineClue:
        'Lãi suất huy động cao hút mạnh dòng tiền rời sàn chứng khoán, vòng quay tiền 3 tầng chậm lại và áp lực đáo hạn trái phiếu đè nặng nhóm BĐS.',
      questionAction: 'Cách quản trị danh mục chuẩn nhất cho khách hàng trong pha Mùa Thu khắc nghiệt này là gì?',
      actionOptions: [
        'Đưa margin về 0%, loại bỏ doanh nghiệp BĐS có nợ trái phiếu đáo hạn lớn, ưu tiên tiền mặt lãi suất cao & nhóm phòng thủ (Điện, Nước, Dược)',
        'Dùng toàn bộ tiền nhàn rỗi mua trái phiếu doanh nghiệp lãi suất 14% không cần xem tài sản đảm bảo',
        'Cầm cố tài sản vay margin bắt đáy nhóm BĐS đòn bẩy cao ngay khi lãi suất huy động đang lên 10%',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Năm 2022–đầu 2023 hội tụ cả áp lực bên ngoài (Fed tăng lãi suất mạnh ép Bộ ba bất khả thi) và bên trong (chấn chỉnh thị trường trái phiếu doanh nghiệp và tắc nghẽn pháp lý BĐS).',
    transmissionChain:
      'Áp lực tỷ giá → NHNN bán FX & tăng lãi suất +200 bps → lãi suất TT2 lan sang TT1 vọt 9–11% → dòng tiền rút khỏi cổ phiếu + van BĐS tắc → VN-Index bị nén P/E sâu.',
    actualMarketOutcome:
      'VN-Index giảm từ đỉnh > 1.520 điểm (4/2022) về đáy ~873 điểm (11/2022) rồi đi ngang tích lũy kéo dài; cổ phiếu phòng thủ và đầu tư công giữ giá tốt hơn nhiều so với nhóm BĐS đòn bẩy.',
    brokerLesson:
      'Khắc cốt ghi tâm 5 tiêu chí thẩm định trái phiếu (chủ thể phát hành, tài sản đảm bảo, mục đích vốn, kỳ hạn, thanh khoản) và sức mạnh hủy diệt của đòn bẩy khi van BĐS bị khóa.',
    workbenchSeed: {
      inputType: 'Thay đổi chính sách',
      macroAxis: 'AD',
      shifts: { adShift: -1, srasShift: 0, lrasShift: 0 },
      regulatorPriority: 'fx',
      corridorSignal: 'sbv-bill',
      yieldCurveState: 'flat',
      equityAllocation: 35,
      defensiveAllocation: 65,
      policyDirection:
        'NHNN ưu tiên ổn định tỷ giá và thanh khoản hệ thống (tăng lãi suất +200 bps, bán USD can thiệp) trước khi nới lỏng trở lại vào giữa 2023.',
      marginGuidance:
        'Đưa margin về 0%, tránh doanh nghiệp có áp lực đáo hạn trái phiếu lớn, giữ tỷ trọng tiền mặt cao.',
    },
  },

  // ==================== R05: STAGFLATION ====================
  {
    id: 'cs-r05-us-1970s',
    regimeId: 'R05',
    region: 'Quốc tế',
    period: '1973–1982',
    title: 'Mỹ Thập niên 1970: Cú sốc Dầu mỏ, Stagflation & "Cú đấm" Paul Volcker',
    shortSubtitle: 'Bỏ bản vị vàng 1971 + dầu tăng gấp 4, CPI > 10%, Volcker nâng lãi suất ~20%',
    blindBriefing: {
      clueMetrics: [
        'Giá dầu thế giới tăng sốc gấp 4 lần rồi tiếp tục tăng gấp đôi do xung đột Trung Đông',
        'Lạm phát vượt 10%–14%/năm đồng thời tăng trưởng GDP suy yếu và thất nghiệp tăng cao',
        'Phản ứng ban đầu của NHTW nửa vời làm vòng xoáy giá cả – tiền lương kéo dài gần một thập kỷ',
        'Tân Chủ tịch NHTW quyết định nâng lãi suất lên gần 20%, chấp nhận suy thoái để dập lạm phát',
      ],
      headlineClue:
        'Đường Tổng cung ngắn hạn SRAS bị đẩy mạnh sang trái khiến NHTW rơi vào thế tiến thoái lưỡng nan: bơm tiền thì giá vọt mạnh hơn, siết tiền thì thất nghiệp tăng vọt.',
      questionAction: 'Kênh tài sản và nhóm ngành nào trụ vững tốt nhất suốt thập kỷ Đình lạm này?',
      actionOptions: [
        'Vàng, Năng lượng / Hàng hóa cơ bản và cổ phiếu phòng thủ có quyền định giá; tránh trái phiếu dài hạn & cổ phiếu P/E cao cho tới khi Volcker dập hẳn lạm phát',
        'Nắm giữ 100% trái phiếu dài hạn lãi suất cố định suốt thập niên 1970',
        'Tập trung vào Hàng không, Vận tải và Doanh nghiệp biên lãi mỏng phụ thuộc xăng dầu',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Mỹ chấm dứt bản vị vàng năm 1971 kết hợp 2 cú sốc giá dầu 1973 và 1979 đẩy nền kinh tế rơi vào Stagflation kinh điển. Chỉ khi Paul Volcker (1979–1982) chấp nhận nâng lãi suất lên gần 20% thì kỳ vọng lạm phát mới bị bẻ gãy.',
    transmissionChain:
      'Cú sốc dầu (SRAS dịch trái) → chi phí sản xuất & CPI tăng vọt + sản lượng co lại → cổ phiếu bị nén P/E suốt 10 năm theo giá trị thực, còn Vàng và Dầu khí tăng bằng nhiều lần.',
    actualMarketOutcome:
      'Giá Vàng tăng từ 35 USD/oz (1971) lên đỉnh 850 USD/oz (1980); chứng khoán Mỹ đi ngang danh nghĩa nhưng mất gần nửa giá trị thực do lạm phát; trái phiếu dài hạn chịu thập kỷ tồi tệ nhất.',
    brokerLesson:
      'Khi cú sốc chi phí năng lượng đẩy nền kinh tế vào Đình lạm, không được đánh cược NHTW sẽ vội hạ lãi suất cứu chứng khoán — hàng rào phòng hộ tự nhiên tốt nhất là Năng lượng, Hàng hóa cơ bản và Vàng.',
    workbenchSeed: {
      inputType: 'Tin tức bất ngờ',
      macroAxis: 'SRAS',
      shifts: { adShift: 0, srasShift: -1, lrasShift: 0 },
      regulatorPriority: 'inflation',
      corridorSignal: 'sbv-bill',
      yieldCurveState: 'inverted',
      equityAllocation: 30,
      defensiveAllocation: 70,
      policyDirection:
        'Fed dưới thời Paul Volcker siết mạnh cung tiền và nâng lãi suất lên gần 20% để bẻ gãy hoàn toàn kỳ vọng lạm phát.',
      marginGuidance:
        '0% margin; ưu tiên Vàng, Năng lượng, Hàng hóa cơ bản và giữ tiền mặt ngắn hạn chờ lạm phát tạo đỉnh thật sự.',
    },
  },
  {
    id: 'cs-r05-eu-2022',
    regimeId: 'R05',
    region: 'Quốc tế',
    period: '2022',
    title: 'Châu Âu & Toàn cầu 2022: Cú sốc Năng lượng – Khí đốt & Chuỗi cung ứng',
    shortSubtitle: 'Dầu Brent > 120 USD, khí đốt châu Âu tăng gấp nhiều lần, phân hóa ngành cực mạnh',
    blindBriefing: {
      clueMetrics: [
        'Xung đột địa chính trị làm đứt gãy nguồn cung dầu mỏ, khí đốt và phân bón toàn cầu',
        'Giá dầu vượt 120 USD/thùng; lạm phát khu vực châu Âu vượt 10%',
        'PMI sản xuất châu Âu tụt nhanh xuống dưới 50 do nhà máy hóa chất/thép phải cắt công suất',
        'NHTW châu Âu (ECB) vẫn buộc phải chấm dứt kỷ nguyên lãi suất âm và tăng lãi suất mạnh',
      ],
      headlineClue:
        'Giá năng lượng và nguyên liệu đầu vào thuộc "pha nhanh" tăng dựng đứng, ăn mòn trực tiếp biên lãi gộp của ngành vận tải và sản xuất công nghiệp.',
      questionAction: 'Cơ cấu nhóm ngành cổ phiếu nào phản xạ đúng nhất theo Bước E?',
      actionOptions: [
        'Tăng tỷ trọng Dầu khí – Năng lượng, Phân bón/Hàng hóa cơ bản & Phòng thủ; cắt giảm Vận tải, Hàng không và Sản xuất thâm dụng năng lượng',
        'Bán sạch cổ phiếu Dầu khí để dồn hết sang Hàng không và Nhựa bao bì',
        'Giữ nguyên danh mục dùng full margin vì xung đột chỉ kéo dài vài ngày',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Xung đột Nga–Ukraine đầu năm 2022 tạo cú sốc nguồn cung năng lượng và lương thực toàn cầu, đặc biệt đánh mạnh vào khu vực châu Âu vốn phụ thuộc khí đốt nhập khẩu.',
    transmissionChain:
      'Giá dầu/khí tăng vọt (SRAS dịch trái) → chi phí điện, logistics và nguyên liệu bùng nổ → lạm phát chi phí đẩy + thu hẹp biên lợi nhuận doanh nghiệp không có pricing power.',
    actualMarketOutcome:
      'Cổ phiếu nhóm Dầu khí, Năng lượng và Phân bón tăng mạnh ngược dòng thị trường toàn cầu năm 2022; trong khi nhóm Công nghiệp nặng, Hàng không và Sản xuất châu Âu giảm sâu.',
    brokerLesson:
      'Ngay khi cú sốc giá dầu/năng lượng xảy ra, hãy kiểm tra ngay 2 câu hỏi doanh nghiệp ở Bước E: ai hưởng lợi từ giá đầu ra tăng (Dầu khí) và ai bị kẹt biên lãi vì không tăng được giá bán (Vận tải/Nhựa).',
    workbenchSeed: {
      inputType: 'Tin tức bất ngờ',
      macroAxis: 'SRAS',
      shifts: { adShift: 0, srasShift: -1, lrasShift: 0 },
      regulatorPriority: 'inflation',
      corridorSignal: 'sbv-bill',
      yieldCurveState: 'flat',
      equityAllocation: 40,
      defensiveAllocation: 60,
      policyDirection:
        'NHTW bị thu hẹp dư địa hỗ trợ tăng trưởng và buộc phải nâng lãi suất kiểm soát lạm phát chi phí đẩy.',
      marginGuidance:
        'Hạ margin ngay, loại bỏ cổ phiếu vận tải/nhựa biên lãi mỏng và phân bổ phòng hộ vào Năng lượng – Hàng hóa.',
    },
  },

  // ==================== R06: DEFLATION & LIQUIDITY TRAP ====================
  {
    id: 'cs-r06-jp-1990',
    regimeId: 'R06',
    region: 'Quốc tế',
    period: '1990–2020',
    title: 'Nhật Bản 1990–2020: Vỡ bong bóng BĐS & 3 Thập kỷ Suy thoái Bảng cân đối',
    shortSubtitle: 'Lãi suất về 0% nhưng không ai vay; Nikkei mất 34 năm mới vượt lại đỉnh 1989',
    blindBriefing: {
      clueMetrics: [
        'Bong bóng Bất động sản và Chứng khoán vỡ tung sau giai đoạn đầu cơ tín dụng cực đại',
        'CPI dao động quanh 0% và nhiều năm rơi vào giảm phát (âm)',
        'NHTW đưa lãi suất về 0% (thậm chí âm) và bơm QE khổng lồ nhưng tín dụng tư nhân vẫn đóng băng',
        'Doanh nghiệp và hộ gia đình dồn toàn bộ thu nhập để trả nợ cũ thay vì vay đầu tư mới',
      ],
      headlineClue:
        'Chính sách tiền tệ rơi vào "Bẫy thanh khoản": dù giá thuê tiền gần 0%, vòng quay tiền vẫn đóng băng vì bảng cân đối khu vực tư nhân bị tổn thương nặng.',
      questionAction: 'Bài học phân bổ tài sản quan trọng nhất trong môi trường giảm phát kéo dài này là gì?',
      actionOptions: [
        'Tránh BĐS nội địa & ngân hàng bị nén NIM; ưu tiên Trái phiếu chính phủ dài hạn, tiền mặt và cổ phiếu doanh nghiệp xuất khẩu toàn cầu có tiền mặt ròng lớn',
        'Vay đòn bẩy mua bất động sản nội địa vì lãi suất đã về 0% nên giá nhà sẽ tăng gấp đôi ngay năm sau',
        'Đặt cược toàn bộ vào cổ phiếu ngân hàng nhỏ nội địa vì lãi suất 0% giúp NIM mở rộng',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Sau khi bong bóng tài sản Nhật Bản vỡ năm 1990, giá đất và chứng khoán rơi tới 70%–80%. Vì giá tài sản thấp hơn giá trị khoản nợ, toàn bộ doanh nghiệp Nhật chuyển sang tối thiểu hóa nợ thay vì tối đa hóa lợi nhuận — khái niệm "Suy thoái bảng cân đối" (Balance Sheet Recession).',
    transmissionChain:
      'Tài sản thế chấp sụt giá sâu → DN & dân cư chỉ trả nợ, từ chối vay mới → dù MB tăng mạnh nhưng hệ số nhân k giảm sâu, vòng quay tiền đóng băng → giảm phát kéo dài.',
    actualMarketOutcome:
      'Chỉ số Nikkei 225 rơi từ 38.915 điểm (12/1989) xuống đáy ~7.000 điểm và mất tới 34 năm (đến 2024) mới vượt đỉnh cũ; Trái phiếu Chính phủ Nhật (JGB) và doanh nghiệp xuất khẩu toàn cầu (Toyota, Sony...) là kênh giữ giá trị vượt trội.',
    brokerLesson:
      'Không bao giờ đánh đồng "lãi suất thấp = chắc chắn chứng khoán/BĐS tăng ngay". Nếu niềm tin và vòng quay tiền 3 tầng bị đóng băng (bẫy thanh khoản), tiền mặt và trái phiếu chất lượng cao lại có sức mua tăng lên.',
    workbenchSeed: {
      inputType: 'Số liệu định kỳ',
      macroAxis: 'AD',
      shifts: { adShift: -1, srasShift: 0, lrasShift: 0 },
      regulatorPriority: 'growth',
      corridorSignal: 'omo-inject',
      yieldCurveState: 'flat',
      equityAllocation: 35,
      defensiveAllocation: 65,
      policyDirection:
        'Chính sách tiền tệ chạm đáy 0% mất dần hiệu lực; phải dựa vào tài khóa mở rộng quy mô lớn để bù đắp cầu tư nhân.',
      marginGuidance:
        'Tuyệt đối tránh dùng đòn bẩy bắt đáy BĐS/nội địa; ưu tiên Trái phiếu dài hạn và DN xuất khẩu nhiều tiền mặt ròng.',
    },
  },
  {
    id: 'cs-r06-cn-2023',
    regimeId: 'R06',
    region: 'Quốc tế',
    period: '2023–2025',
    title: 'Trung Quốc 2023–2025: Đóng băng Van Bất động sản & Áp lực Giảm phát',
    shortSubtitle: 'Evergrande/Country Garden, CPI quanh 0%, PPI âm kéo dài, vòng quay tiền yếu',
    blindBriefing: {
      clueMetrics: [
        'Các tập đoàn BĐS lớn vỡ nợ, doanh số bán nhà và giá nhà mới giảm liên tiếp nhiều quý',
        'CPI dao động sát 0% (có tháng âm), chỉ số giá sản xuất PPI âm hơn 18 tháng liên tiếp',
        'Hộ gia đình tăng mạnh gửi tiết kiệm phòng thủ thay vì chi tiêu tiêu dùng',
        'NHTW liên tục hạ lãi suất & tỷ lệ dự trữ bắt buộc nhưng tăng trưởng tín dụng hộ gia đình vẫn yếu',
      ],
      headlineClue:
        'Chiếc "van" bất động sản đóng băng khiến niềm tin tiêu dùng (Tầng 1) suy yếu, dòng tiền không chảy đều sang kinh tế thật dù NHTW đã nới lỏng nhiều đợt.',
      questionAction: 'Dấu hiệu bước ngoặt nào cần chờ trước khi chuyển từ phòng thủ sang tấn công mạnh ở thị trường này?',
      actionOptions: [
        'Chờ tín hiệu tài khóa mở rộng trực tiếp đủ lớn (kích tiêu dùng & hỗ trợ thanh khoản thị trường vốn) kèm dấu hiệu giá nhà/CPI thoát đáy giảm phát',
        'Cứ thấy CPI âm là lập tức mua mạnh cổ phiếu BĐS nợ lớn nhất',
        'Mua đuổi cổ phiếu tiêu dùng xa xỉ nội địa khi hộ gia đình đang thắt chặt chi tiêu',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Chính sách siết đòn bẩy "Ba lằn ranh đỏ" làm xì hơi bong bóng BĐS Trung Quốc (vốn chiếm ~25%–30% GDP). Do tài sản hộ gia đình gắn chặt với nhà đất, hiệu ứng giàu có đảo chiều khiến tiêu dùng suy yếu và tạo áp lực giảm phát.',
    transmissionChain:
      'Van BĐS khóa chặt → hiệu ứng giàu có âm ở Tầng 1 (hộ gia đình phòng thủ) → Tầng 2 (DN dư thừa công suất, giảm giá bán) → CPI sát 0%, chứng khoán bị chiết khấu định giá sâu cho đến khi xuất hiện gói tài khóa/hỗ trợ vốn mạnh cuối 2024.',
    actualMarketOutcome:
      'Cổ phiếu BĐS và tiêu dùng nội địa giảm sâu kéo dài nhiều năm; trái phiếu chính phủ Trung Quốc liên tục lập đỉnh giá (lợi suất 10Y xuống đáy lịch sử); nhóm doanh nghiệp quốc doanh chia cổ tức cao và xuất khẩu xe điện/công nghệ trụ tốt hơn hẳn.',
    brokerLesson:
      'Trường hợp Trung Quốc là tấm gương rất gần với Việt Nam về vai trò "chiếc van Bất động sản" và vòng quay tiền 3 tầng: muốn khơi thông dòng tiền không thể chỉ hạ lãi suất mà phải tháo nút thắt niềm tin và pháp lý/tài khóa.',
    workbenchSeed: {
      inputType: 'Số liệu định kỳ',
      macroAxis: 'AD',
      shifts: { adShift: -1, srasShift: 0, lrasShift: 0 },
      regulatorPriority: 'growth',
      corridorSignal: 'omo-inject',
      yieldCurveState: 'flat',
      equityAllocation: 40,
      defensiveAllocation: 60,
      policyDirection:
        'NHTW hạ lãi suất & dự trữ bắt buộc nhưng cần gói tài khóa mở rộng trực tiếp để khơi thông niềm tin tiêu dùng và van BĐS.',
      marginGuidance:
        'Hạn chế margin, tập trung doanh nghiệp cổ tức tiền mặt cao, xuất khẩu và trái phiếu chính phủ dài hạn.',
    },
  },

  // ==================== R07: HYPERINFLATION / CURRENCY DEBASEMENT ====================
  {
    id: 'cs-r07-vn-1986',
    regimeId: 'R07',
    region: 'Việt Nam',
    period: '1985–1986',
    title: 'Việt Nam 1985–1986: Cải cách Giá–Lương–Tiền, Lạm phát > 700% & Bước ngoặt Đổi mới',
    shortSubtitle: 'In tiền bù thâm hụt trong cơ chế bao cấp dẫn tới đại cải cách Đổi mới 1986',
    blindBriefing: {
      clueMetrics: [
        'Kinh tế kế hoạch hóa tập trung trì trệ, nguồn cung hàng hóa thiết yếu khan hiếm nghiêm trọng',
        'Ngân sách thâm hụt nặng và bù đắp bằng phát hành tiền trực tiếp',
        'Lạm phát bùng nổ vọt lên mức ba chữ số (> 400%–700%/năm)',
        'Người dân mất niềm tin vào tiền giấy, chuyển sang tính toán và tích trữ bằng vàng/gạo',
      ],
      headlineClue:
        'Khi phát hành tiền vượt xa năng lực sản xuất thực tế (LRAS bị trói buộc bởi cơ chế cũ), sức mua đồng tiền bốc hơi nhanh chóng cho đến khi cải cách thể chế toàn diện được thực thi.',
      questionAction: 'Giải pháp nền tảng duy nhất đã giúp nền kinh tế thoát khỏi vòng xoáy siêu lạm phát này là gì?',
      actionOptions: [
        'Cải cách thể chế giải phóng sức sản xuất (Đổi mới 1986, Khoán 10, mở kinh tế tư nhân) kết hợp kỷ luật tiền tệ nâng lãi suất thực lên dương',
        'Tiếp tục in thêm nhiều tiền giấy hơn nữa để tăng lương danh nghĩa cho mọi người',
        'Cấm hoàn toàn giao dịch thị trường và quay lại tem phiếu chặt hơn',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Giai đoạn 1975–1985, cơ chế bao cấp tem phiếu và cuộc đổi tiền Giá–Lương–Tiền năm 1985 khi hàng hóa thiếu hụt đã đẩy lạm phát Việt Nam lên đỉnh 774,7% năm 1986 — mở ra bước ngoặt lịch sử Đổi mới 1986 và Khoán 10.',
    transmissionChain:
      'In tiền bù ngân sách + LRAS bị bó buộc → siêu lạm phát → buộc phải cải cách thể chế (đẩy LRAS sang phải) kết hợp nâng lãi suất tiền gửi vượt lạm phát (1989) để kéo niềm tin tiền đồng trở lại.',
    actualMarketOutcome:
      'Chỉ vài năm sau Đổi mới và Khoán 10, Việt Nam từ nước thiếu lương thực vươn lên nhóm xuất khẩu gạo hàng đầu thế giới và đưa lạm phát từ > 700% về một chữ số đầu thập niên 1990.',
    brokerLesson:
      'Bài học gốc rễ nhất của kinh tế vĩ mô Việt Nam: tiền giấy không tự sinh ra của cải — chỉ có mở rộng năng lực sản xuất thực (LRAS) và kỷ luật lãi suất thực dương mới bảo vệ được sức mua đồng tiền.',
    workbenchSeed: {
      inputType: 'Thay đổi chính sách',
      macroAxis: 'LRAS',
      shifts: { adShift: 1, srasShift: -1, lrasShift: -1 },
      regulatorPriority: 'inflation',
      corridorSignal: 'sbv-bill',
      yieldCurveState: 'inverted',
      equityAllocation: 30,
      defensiveAllocation: 70,
      policyDirection:
        'Chấm dứt in tiền bù bội chi, nâng lãi suất thực về dương và cải cách thể chế giải phóng sản xuất thực (LRAS).',
      marginGuidance:
        'Không giữ tiền mặt nội tệ nằm im trong siêu lạm phát; bảo toàn giá trị qua Vàng và tài sản thực không nợ xấu.',
    },
  },
  {
    id: 'cs-r07-tr-2022',
    regimeId: 'R07',
    region: 'Quốc tế',
    period: '2021–2024',
    title: 'Thổ Nhĩ Kỳ 2021–2024: Lãi suất thực âm cực sâu, Nội tệ lao dốc & Chứng khoán "ảo danh nghĩa"',
    shortSubtitle: 'Ép hạ lãi suất khi CPI 60%–85% khiến đồng Lira mất > 70% giá trị',
    blindBriefing: {
      clueMetrics: [
        'Lạm phát CPI tăng vọt từ 20% lên 60%–85%/năm',
        'NHTW mất tính độc lập, đi ngược quy luật khi tiếp tục HẠ lãi suất điều hành xuống dưới 10% (lãi suất thực âm -60%)',
        'Đồng nội tệ mất giá hơn 70% so với USD trong 2 năm',
        'Thị trường chứng khoán trong nước tăng hàng trăm % theo nội tệ nhưng biến động cực gắt theo USD',
      ],
      headlineClue:
        'Duy trì lãi suất thực âm sâu trong lúc lạm phát bùng phát khiến người dân tháo chạy khỏi tiền gửi ngân hàng sang vàng, ngoại tệ và cổ phiếu để chống mất giá tiền.',
      questionAction: 'Nếu khách hàng thấy chỉ số chứng khoán nước này tăng 200% bằng nội tệ, lưu ý cốt lõi nhất là gì?',
      actionOptions: [
        'Phải quy đổi lợi nhuận về giá trị thực (trừ lạm phát hoặc quy ra USD/Vàng); ưu tiên Vàng và doanh nghiệp xuất khẩu thu ngoại tệ cứng, tránh xa trái phiếu nội tệ',
        'Gửi hết tiền tiết kiệm bằng nội tệ với lãi suất danh nghĩa 15% vì nghe con số cao',
        'Mua trái phiếu chính phủ kỳ hạn 10 năm bằng nội tệ để ăn lãi cố định',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Giai đoạn 2021–2023, Thổ Nhĩ Kỳ thử nghiệm chính sách tiền tệ phi chính thống (hạ lãi suất để chống lạm phát), gây ra khủng hoảng mất niềm tin đồng Lira. Từ giữa 2023, NHTW buộc phải quay đầu nâng lãi suất lên 50% để ổn định lại.',
    transmissionChain:
      'Lãi suất thực âm cực sâu → người dân tháo chạy khỏi nội tệ → đồng nội tệ sụp đổ → nhập khẩu lạm phát nặng hơn → giá tài sản danh nghĩa (chứng khoán, nhà đất) tăng theo tiền mất giá.',
    actualMarketOutcome:
      'Chỉ số BIST 100 tăng hơn 400% bằng đồng Lira trong 2021–2023 nhưng nhà đầu tư nắm giữ trái phiếu nội tệ và tiền mặt Lira mất phần lớn tài sản thực; Vàng và USD tăng gấp nhiều lần theo Lira.',
    brokerLesson:
      'Minh họa sống động cho công thức Lãi suất thực = Danh nghĩa − Lạm phát: bất kỳ nền kinh tế nào đánh mất kỷ luật tiền tệ và để lãi suất thực âm quá sâu đều trả giá bằng sự sụp đổ của đồng nội tệ.',
    workbenchSeed: {
      inputType: 'Thay đổi chính sách',
      macroAxis: 'AD+SRAS',
      shifts: { adShift: 1, srasShift: -1, lrasShift: 0 },
      regulatorPriority: 'inflation',
      corridorSignal: 'refinance-stress',
      yieldCurveState: 'inverted',
      equityAllocation: 40,
      defensiveAllocation: 60,
      policyDirection:
        'Lãi suất thực âm cực sâu làm mất niềm tin nội tệ; chỉ ổn định lại khi NHTW khôi phục tính độc lập và nâng mạnh lãi suất thực lên dương.',
      marginGuidance:
        'Bảo toàn sức mua bằng Vàng và cổ phiếu doanh nghiệp xuất khẩu thu USD; tuyệt đối tránh nợ ngoại tệ và trái phiếu nội tệ.',
    },
  },

  // ==================== R08: CREDIT CRUNCH / FINANCIAL CRISIS ====================
  {
    id: 'cs-r08-global-2008',
    regimeId: 'R08',
    region: 'Quốc tế',
    period: '2008–2009',
    title: 'Khủng hoảng Tài chính 2008: Lehman Brothers phá sản & Cú rơi Sóng đơn VN-Index (-80%)',
    shortSubtitle: 'Tín dụng dưới chuẩn vỡ tung, niềm tin liên ngân hàng đóng băng toàn cầu',
    blindBriefing: {
      clueMetrics: [
        'Nhiều năm ngân hàng hạ chuẩn cho vay mua nhà dưới chuẩn và đóng gói nợ phái sinh phức tạp',
        'Một ngân hàng đầu tư 158 năm tuổi tuyên bố phá sản gây chấn động toàn cầu',
        'Thị trường liên ngân hàng toàn cầu đóng băng, dòng vốn FII rút tháo chạy khỏi thị trường mới nổi',
        'Thị trường chứng khoán rơi theo Sóng đơn dữ dội kèm hiệu ứng bán tháo margin call dây chuyền',
      ],
      headlineClue:
        'Cú sốc "Thiên nga đen" đánh sập niềm tin hệ thống tài chính toàn cầu, lan nhanh sang Việt Nam qua 3 kênh: xuất khẩu sụt giảm, FDI/FII chững lại và bán tháo trên sàn.',
      questionAction: 'Kỷ luật sống còn số 1 của môi giới và nhà đầu tư khi Sóng đơn hệ thống xuất hiện là gì?',
      actionOptions: [
        'Tuyệt đối 0% margin, bảo toàn tiền mặt/tài sản an toàn trong pha rơi; chỉ giải ngân từng phần vào doanh nghiệp đầu ngành sống sót khi NHTW tung gói cứu trợ quyết liệt',
        'Dùng đòn bẩy margin tối đa bắt đáy ngay sau phiên giảm đầu tiên 15%',
        'Tất tay vào các ngân hàng đang vướng nợ xấu nặng nhất vì giá cổ phiếu đã giảm 50%',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Tháng 9/2008, Lehman Brothers phá sản sau khi bong bóng bất động sản dưới chuẩn Mỹ vỡ tung. Khủng hoảng thanh khoản lập tức lan toàn cầu, buộc Fed hạ lãi suất về 0%, tung QE1 và Chính phủ Mỹ thông qua gói giải cứu TARP.',
    transmissionChain:
      'Đổ vỡ niềm tin ngân hàng → đóng băng tín dụng toàn cầu → xuất khẩu & đầu tư sụt mạnh (AD dịch cực mạnh sang trái) → bán tháo Sóng đơn trên mọi thị trường tài sản.',
    actualMarketOutcome:
      'S&P 500 giảm ~57% từ đỉnh; tại Việt Nam, VN-Index rơi từ đỉnh > 1.170 điểm (2007) xuống đáy ~235 điểm (2/2009, mất ~80%). Những ai giữ được tiền mặt và mua cổ phiếu tốt đầu 2009 đã gặt hái mức sinh lời lịch sử.',
    brokerLesson:
      'Phân biệt rõ điều chỉnh Sóng Sideway với Sóng đơn thiên nga đen (Bước D2): trong khủng hoảng hệ thống, người sống sót không phải người thông minh nhất mà là người KHÔNG bị margin call.',
    workbenchSeed: {
      inputType: 'Tin tức bất ngờ',
      macroAxis: 'AD',
      shifts: { adShift: -1, srasShift: -1, lrasShift: 0 },
      regulatorPriority: 'growth',
      corridorSignal: 'refinance-stress',
      yieldCurveState: 'inverted',
      equityAllocation: 20,
      defensiveAllocation: 80,
      policyDirection:
        'Các NHTW toàn cầu hạ lãi suất khẩn cấp về sát 0% và bơm thanh khoản cứu hệ thống; Việt Nam chuyển hướng kích cầu 2009.',
      marginGuidance:
        'TUYỆT ĐỐI 0% MARGIN; ưu tiên giữ tiền mặt & trái phiếu chính phủ trong pha bán tháo, chờ tín hiệu chính sách đảo chiều để gom tài sản giá siêu chiết khấu.',
    },
  },
  {
    id: 'cs-r08-us-1929',
    regimeId: 'R08',
    region: 'Quốc tế',
    period: '1929–1933',
    title: 'Đại khủng hoảng 1929: Đầu cơ Margin 90%, Sụp đổ Ngân hàng & Thuế quan Smoot-Hawley',
    shortSubtitle: 'Thất nghiệp Mỹ 25%, phố Wall mất gần 90% giá trị, suy thoái kéo dài 10 năm',
    blindBriefing: {
      clueMetrics: [
        'Nhà đầu tư cá nhân dùng đòn bẩy margin cực lớn (vay tới 80%–90% để mua cổ phiếu)',
        'Phố Wall mất gần 1/4 giá trị chỉ trong vài ngày tháng 10, kích hoạt 3 đợt rút tiền ngân hàng hàng loạt',
        'Ràng buộc bản vị vàng khiến NHTW không thể bơm thanh khoản cứu ngân hàng kịp thời',
        'Quốc hội thông qua đạo luật tăng mạnh thuế quan nhập khẩu gây ra cuộc chiến trả đũa thương mại toàn cầu',
      ],
      headlineClue:
        'Đổ vỡ đòn bẩy chứng khoán cộng hưởng sai lầm thắt chặt tiền tệ và chiến tranh thuế quan biến một nhịp suy thoái thành đại thảm họa kinh tế kéo dài một thập kỷ.',
      questionAction: 'Hai bài học vĩ mô cốt lõi nhất rút ra từ biến cố lịch sử này là gì?',
      actionOptions: [
        'Kiểm soát chặt đòn bẩy margin ở vùng quá nhiệt; không để ngân hàng sụp đổ dây chuyền và cảnh giác cao độ trước chiến tranh thuế quan trả đũa',
        'Luôn duy trì đòn bẩy 90% vì thị trường chứng khoán không bao giờ giảm quá 20%',
        'Tăng thuế quan càng cao càng giúp kinh tế toàn cầu phục hồi nhanh hơn',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Cuối thập niên 1920, đầu cơ chứng khoán bằng margin tràn lan kết hợp ràng buộc bản vị vàng khiến Fed không cứu kịp hàng nghìn ngân hàng phá sản (1930–1933). Đạo luật thuế quan Smoot-Hawley (1930) tiếp tục bóp nghẹt thương mại toàn cầu.',
    transmissionChain:
      'Vỡ bong bóng margin → bank run hàng loạt phá hủy cung tiền M2 (-30%) + chiến tranh thuế quan → giảm phát sâu, thất nghiệp 25% và tổng cầu sụp đổ.',
    actualMarketOutcome:
      'Chỉ số Dow Jones mất gần 89% giá trị từ đỉnh 1929 đến đáy 1932; chỉ thực sự chấm dứt sau cải cách hệ thống tài chính (FDIC bảo hiểm tiền gửi, tách ngân hàng thương mại–đầu tư) và gói tài khóa New Deal.',
    brokerLesson:
      'Mọi chính sách giải cứu ngân hàng hiện đại (như 2008 hay 2020) đều xuất phát từ bài học 1929: bảo vệ niềm tin ngân hàng, cấm buông lỏng margin và cảnh giác chiến tranh thuế quan.',
    workbenchSeed: {
      inputType: 'Tin tức bất ngờ',
      macroAxis: 'AD',
      shifts: { adShift: -1, srasShift: -1, lrasShift: 0 },
      regulatorPriority: 'growth',
      corridorSignal: 'refinance-stress',
      yieldCurveState: 'inverted',
      equityAllocation: 20,
      defensiveAllocation: 80,
      policyDirection:
        'Sai lầm ban đầu là để ngân hàng phá sản dây chuyền và áp thuế quan Smoot-Hawley; sau này phải bơm thanh khoản và kích cầu tài khóa New Deal.',
      marginGuidance:
        'Kỷ luật thép về margin: hạ sạch đòn bẩy khi thị trường đầu cơ quá nóng để tránh bị xóa sổ khi chu kỳ đảo chiều.',
    },
  },

  // ==================== R09: BANK RUN & LIQUIDITY RESCUE ====================
  {
    id: 'cs-r09-vn-scb-2022',
    regimeId: 'R09',
    region: 'Việt Nam',
    period: 'Tháng 10/2022',
    title: 'Việt Nam 10/2022: Sự kiện SCB & Bài học NHNN bơm MB cứu thanh khoản không gây lạm phát',
    shortSubtitle: 'Rút tiền cục bộ, NHNN đóng vai Người cho vay cuối cùng, phân biệt MB vs. M2',
    blindBriefing: {
      clueMetrics: [
        'Tin bắt giữ lãnh đạo một tập đoàn BĐS lớn kéo theo làn sóng người dân ồ ạt rút tiền tại một ngân hàng tư nhân',
        'Lãi suất Thị trường 2 (liên ngân hàng) nhảy vọt, nhiều ngân hàng nhỏ căng thanh khoản cục bộ',
        'NHNN lập tức đưa ngân hàng vào kiểm soát đặc biệt và bơm thanh khoản khẩn cấp (tăng mạnh Tiền mạnh MB)',
        'Nhiều nhà đầu tư đồn đoán "bơm hàng trăm nghìn tỷ cứu ngân hàng sẽ gây siêu lạm phát ngay lập tức"',
      ],
      headlineClue:
        'Cú sốc niềm tin cục bộ thử thách vai trò Người cho vay cuối cùng của NHTW và là bài kiểm tra thực tế sống động nhất về công thức MB = C + R vs. M2 = C + D.',
      questionAction: 'Giải thích chuẩn xác nhất gửi khách hàng để tránh hành động cảm tính là gì?',
      actionOptions: [
        'Giải thích bơm cứu bank run chỉ tăng MB bù phần dự trữ R bị rút hụt, không mở rộng vòng quay tín dụng nên không tự gây lạm phát; ưu tiên ngân hàng Big4/đầu ngành NPL < 3%, CIR < 40%',
        'Khuyên khách vay tiền mua đất ngay vì siêu lạm phát 50% chắc chắn xảy ra tháng tới',
        'Khuyên khách rút sạch tiền khỏi toàn bộ hệ thống ngân hàng về cất ở nhà',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Tháng 10/2022, sau vụ án Vạn Thịnh Phát, ngân hàng SCB đối mặt làn sóng rút tiền hàng loạt. NHNN nhanh chóng đặt SCB vào diện kiểm soát đặc biệt, đảm bảo quyền lợi người gửi tiền và bơm thanh khoản đặc biệt chặn hiệu ứng domino.',
    transmissionChain:
      'Người gửi rút tiền → dự trữ R tại ngân hàng hụt mạnh → NHNN bơm MB bù vào R (không cho vay quay vòng tạo D mới) → hệ số nhân k giảm, M2 không bùng nổ → lạm phát CPI năm 2023–2024 vẫn duy trì quanh 3,2%–3,6%.',
    actualMarketOutcome:
      'Hệ thống thanh toán được bảo vệ an toàn, không xảy ra đổ vỡ dây chuyền; thực tế CPI Việt Nam không hề bùng phát siêu lạm phát; nhóm ngân hàng lớn chất lượng tài sản tốt (VCB, ACB, MBB...) thu hút dòng tiền gửi an toàn và hồi phục nhanh nhất.',
    brokerLesson:
      'Nắm chắc phân biệt MB vs. M2 (Giai đoạn 3) giúp người môi giới giữ được sự tỉnh táo và uy tín chuyên môn cực cao trước đám đông đang hoang mang vì tin đồn "in tiền siêu lạm phát".',
    workbenchSeed: {
      inputType: 'Tin tức bất ngờ',
      macroAxis: 'AD',
      shifts: { adShift: -1, srasShift: 0, lrasShift: 0 },
      regulatorPriority: 'growth',
      corridorSignal: 'refinance-stress',
      yieldCurveState: 'flat',
      equityAllocation: 45,
      defensiveAllocation: 55,
      policyDirection:
        'NHNN đóng vai trò Người cho vay cuối cùng bơm MB bù dự trữ R bị rút hụt để giữ ổn định thanh khoản hệ thống.',
      marginGuidance:
        'Trấn an khách hàng không FOMO tài sản vì sợ lạm phát giả; hạ margin ngắn hạn và lọc sang cổ phiếu ngân hàng đầu ngành CIR < 40%, NPL < 3%.',
    },
  },
  {
    id: 'cs-r09-us-svb-2023',
    regimeId: 'R09',
    region: 'Quốc tế',
    period: 'Tháng 3/2023',
    title: 'Mỹ 03/2023: Sụp đổ Silicon Valley Bank (SVB) — Bài học Lệch kỳ hạn & Giá Trái phiếu',
    shortSubtitle: 'Huy động ngắn hạn mua trái phiếu dài hạn lỗ nặng khi Fed tăng lãi suất -> Bank run 48 giờ',
    blindBriefing: {
      clueMetrics: [
        'Một ngân hàng công nghệ top 20 tại Mỹ dồn tiền gửi ngắn hạn của khách hàng mua trái phiếu chính phủ kỳ hạn dài 10 năm lúc lãi suất ~1,5%',
        'Khi Fed nâng lãi suất lên ~5%, giá thị trường danh mục trái phiếu dài hạn sụt giảm mạnh (lỗ chưa thực hiện hàng tỷ USD)',
        'Khách hàng doanh nghiệp đồng loạt rút 42 tỷ USD chỉ trong 1 ngày qua ngân hàng số (digital bank run)',
        'Fed lập tức tung cơ chế cho vay khẩn cấp BTFP định giá trái phiếu theo mệnh giá để chặn lan rộng',
      ],
      headlineClue:
        'Cú đổ vỡ điển hình không phải vì nợ xấu tín dụng mà vì "rủi ro lệch kỳ hạn + rủi ro lãi suất" khi giá trái phiếu dài hạn giảm mạnh ngược chiều lãi suất.',
      questionAction: 'Hai bài học trực tiếp từ sự kiện này cho việc chọn cổ phiếu ngân hàng & trái phiếu là gì?',
      actionOptions: [
        'Soi kỹ rủi ro lệch kỳ hạn (huy động ngắn – đầu tư dài) và nhớ quy luật giá trái phiếu giảm mạnh khi lãi suất tăng; tránh ngân hàng tập trung 1 nhóm khách hàng rút vốn nhanh',
        'Trái phiếu chính phủ không bao giờ giảm giá thị trường trước ngày đáo hạn',
        'Lãi suất tăng càng nhanh thì danh mục trái phiếu dài hạn của ngân hàng càng lãi lớn',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Tháng 3/2023, Silicon Valley Bank sụp đổ chỉ trong 48 giờ vì dùng tiền gửi không kỳ hạn của các startup mua trái phiếu dài hạn lãi suất thấp, dẫn tới lỗ nặng khi buộc phải bán cắt lỗ đáp ứng rút tiền. Fed và FDIC lập tức bảo lãnh toàn bộ người gửi và mở kênh BTFP.',
    transmissionChain:
      'Lãi suất tăng nhanh → giá trái phiếu dài hạn giảm mạnh → lỗ vốn khi bị rút tiền hàng loạt → Fed bơm thanh khoản khẩn cấp qua BTFP chặn hiệu ứng domino sang các ngân hàng lớn.',
    actualMarketOutcome:
      'Cổ phiếu ngân hàng khu vực Mỹ giảm 30%–50%, nhưng nhờ Fed chặn domino kịp thời, chỉ số S&P 500 và Nasdaq nhanh chóng hồi phục mạnh ngay trong quý 2/2023 khi thị trường kỳ vọng Fed sắp dừng tăng lãi suất.',
    brokerLesson:
      'Cả 2 nguyên lý quan trọng của tài liệu (Rủi ro thanh khoản lệch kỳ hạn ở Giai đoạn 3 và Giá trái phiếu nghịch chiều lãi suất ở Giai đoạn 5) đều hội tụ nguyên vẹn trong sự kiện SVB.',
    workbenchSeed: {
      inputType: 'Tin tức bất ngờ',
      macroAxis: 'AD',
      shifts: { adShift: -1, srasShift: 0, lrasShift: 0 },
      regulatorPriority: 'growth',
      corridorSignal: 'refinance-stress',
      yieldCurveState: 'inverted',
      equityAllocation: 50,
      defensiveAllocation: 50,
      policyDirection:
        'Fed mở kênh bơm thanh khoản đặc biệt BTFP chặn rủi ro lan truyền hệ thống ngân hàng khu vực.',
      marginGuidance:
        'Tránh ngân hàng nhỏ lệch kỳ hạn/phụ thuộc nguồn vốn tập trung; giữ bình tĩnh theo dõi thanh khoản hệ thống trước khi giải ngân lại vào nhóm dẫn dắt.',
    },
  },

  // ==================== R10: CURRENCY & SOVEREIGN DEBT CRISIS ====================
  {
    id: 'cs-r10-asia-1997',
    regimeId: 'R10',
    region: 'Quốc tế',
    period: '1997–1998',
    title: 'Khủng hoảng Tài chính Châu Á 1997: Vỡ chốt Tỷ giá Baht Thái & Bài học Bộ ba Bất khả thi',
    shortSubtitle: 'Vay ngắn hạn USD + neo tỷ giá cứng -> FII tháo chạy, cạn dự trữ FX, cầu cứu IMF',
    blindBriefing: {
      clueMetrics: [
        'Quốc gia duy trì tỷ giá neo cứng với USD trong khi mở cửa tự do dòng vốn và giữ lãi suất nội địa cao hút vốn nóng',
        'Doanh nghiệp & ngân hàng trong nước ồ ạt vay nợ ngắn hạn bằng USD (không phòng vệ tỷ giá) để đổ vào BĐS',
        'Thâm hụt tài khoản vãng lai (CA) vượt 8% GDP; dòng vốn ngoại FII đảo chiều rút ròng ồ ạt',
        'NHTW bán gần cạn dự trữ ngoại hối để giữ chốt tỷ giá nhưng thất bại, buộc thả nổi khiến nội tệ mất > 50% giá trị',
      ],
      headlineClue:
        'Ví dụ sách giáo khoa kinh điển nhất về việc vi phạm Bộ ba Bất khả thi: khi dự trữ ngoại hối cạn dưới ngưỡng 3 tháng nhập khẩu, đồng nội tệ vỡ trận và kéo sập các doanh nghiệp vay nợ USD.',
      questionAction: 'Dấu hiệu cảnh báo sớm quan trọng nhất ở Bước C5 để tránh thảm họa này là gì?',
      actionOptions: [
        'Soi chặt Cán cân vãng lai (CA), tỷ lệ Nợ ngắn hạn/Dự trữ ngoại hối, ngưỡng đỏ FX < 3 tháng NK và loại ngay doanh nghiệp vay nợ USD không có doanh thu USD',
        'Chỉ cần xem tốc độ tăng trưởng GDP 8% là đủ an toàn, không cần quan tâm nợ ngoại tệ',
        'Khuyên doanh nghiệp vay thật nhiều USD lãi suất thấp để đầu tư BĐS nội địa',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Tháng 7/1997, Thái Lan cạn dự trữ ngoại hối và buộc thả nổi đồng Baht sau các đợt tấn công đầu cơ và dòng vốn FII tháo chạy. Khủng hoảng lập tức lây lan sang Indonesia, Hàn Quốc, Malaysia, buộc nhiều nước phải cầu cứu IMF.',
    transmissionChain:
      'CA thâm hụt + nợ ngắn hạn USD cao + FII rút ròng → cạn dự trữ FX → vỡ tỷ giá → doanh nghiệp nợ USD phá sản hàng loạt → ngân hàng đổ vỡ và suy thoái sâu.',
    actualMarketOutcome:
      'Đồng Baht, Rupiah, Won mất 40%–80% giá trị; thị trường chứng khoán Đông Nam Á giảm 60%–80% tính theo USD; Việt Nam (mốc #4 trong 8 bước ngoặt) ít thiệt hại trực tiếp nhưng rút ra bài học cốt tử về quản lý tỷ giá có biên độ (±5%) và dự trữ ngoại hối.',
    brokerLesson:
      'Luôn kiểm tra tỷ lệ Nợ ngoại tệ USD của doanh nghiệp (Bước E2) và dự trữ ngoại hối quốc gia (chuẩn IMF ≥ 3 tháng nhập khẩu) mỗi khi tỷ giá chịu áp lực.',
    workbenchSeed: {
      inputType: 'Tin tức bất ngờ',
      macroAxis: 'AD+SRAS',
      shifts: { adShift: -1, srasShift: -1, lrasShift: 0 },
      regulatorPriority: 'fx',
      corridorSignal: 'sbv-bill',
      yieldCurveState: 'inverted',
      equityAllocation: 25,
      defensiveAllocation: 75,
      policyDirection:
        'Cạn dự trữ ngoại hối buộc thả nổi tỷ giá, nâng vọt lãi suất nội tệ và thực thi thắt chặt tài khóa theo điều kiện IMF.',
      marginGuidance:
        'Hạ sạch margin, loại bỏ toàn bộ doanh nghiệp có nợ vay ngoại tệ USD lớn; ưu tiên Vàng, tài sản gắn ngoại tệ mạnh và nhóm xuất khẩu thu ròng USD.',
    },
  },
  {
    id: 'cs-r10-debt-greece-sl',
    regimeId: 'R10',
    region: 'Quốc tế',
    period: '2010–2012 & 2022',
    title: 'Khủng hoảng Nợ công Hy Lạp (2010–2012) & Sri Lanka (2022): Khi r >> g và cạn Ngoại tệ',
    shortSubtitle: 'Nợ công phình to > 120–170% GDP, thâm hụt kép, vỡ nợ quốc gia & thắt lưng buộc bụng',
    blindBriefing: {
      clueMetrics: [
        'Tỷ lệ Nợ công / GDP vượt 120%–150%, ngân sách thâm hụt kéo dài nhiều năm (p âm nặng)',
        'Chi phí lãi vay thực r vượt xa tốc độ tăng trưởng GDP thực g (r >> g) khiến tỷ lệ nợ tự phình to theo cấp số nhân',
        'Dự trữ ngoại hối sụt giảm xuống chỉ còn chưa đầy 1 tháng nhập khẩu (dưới xa chuẩn 3 tháng IMF)',
        'Lợi suất trái phiếu chính phủ nhảy vọt lên > 15%–30%, quốc gia mất khả năng vay mới trên thị trường quốc tế',
      ],
      headlineClue:
        'Bẫy bền vững nợ công n ≈ (r − g) × d − p bùng nổ: khi mất niềm tin trả nợ, lãi suất vay vọt lên đẩy quốc gia vào vòng xoáy vỡ nợ và thắt chặt tài khóa khắc nghiệt.',
      questionAction: 'Dựa vào công thức nợ công n ≈ (r − g) × d − p, điều kiện nào giúp Việt Nam (~30%–37% GDP) an toàn hơn hẳn kịch bản này?',
      actionOptions: [
        'Nợ công VN thấp hơn nhiều so với trần 60% GDP, chủ yếu vay trong nước và duy trì tốc độ tăng trưởng GDP thực g > lãi suất thực r',
        'Chỉ cần tăng nợ vay nước ngoài ngắn hạn thật nhanh là tỷ lệ nợ sẽ tự giảm',
        'Tỷ lệ nợ công/GDP bao nhiêu cũng không ảnh hưởng đến lợi suất trái phiếu',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Hy Lạp (2010–2012, không có đồng tiền riêng để phá giá) và Sri Lanka (2022, thâm hụt kép + cắt thuế đột ngột + cạn dự trữ FX do mất nguồn thu du lịch) đều rơi vào khủng hoảng nợ công nghiêm trọng và phải tái cơ cấu nợ cùng IMF.',
    transmissionChain:
      'r > g kéo dài + thâm hụt kép → mất niềm tin chủ nợ → lợi suất TPCP vọt cao → cắt giảm chi tiêu công & tăng thuế cực mạnh → suy thoái kéo dài nhiều năm.',
    actualMarketOutcome:
      'Chứng khoán Hy Lạp mất > 85% giá trị từ đỉnh và kinh tế thu hẹp ~25% GDP; tại Sri Lanka, lạm phát vọt trên 60% và thiếu hụt xăng dầu/điện diện rộng năm 2022.',
    brokerLesson:
      'Luôn đối chiếu công thức n ≈ (r − g) × d − p và trần nợ công (60% GDP ở VN) để phân biệt một quốc gia còn rộng dư địa đầu tư công (như VN) với một nền kinh tế đang rơi vào bẫy nợ.',
    workbenchSeed: {
      inputType: 'Số liệu định kỳ',
      macroAxis: 'AD+SRAS',
      shifts: { adShift: -1, srasShift: -1, lrasShift: 0 },
      regulatorPriority: 'fx',
      corridorSignal: 'sbv-bill',
      yieldCurveState: 'inverted',
      equityAllocation: 25,
      defensiveAllocation: 75,
      policyDirection:
        'Buộc tái cơ cấu nợ công, thắt chặt tài khóa sâu và nâng lãi suất nội tệ để ổn định cán cân thanh toán.',
      marginGuidance:
        'Phòng thủ tối đa, tránh trái phiếu chính phủ/doanh nghiệp có rủi ro tái tài trợ nợ ngoại tệ; ưu tiên Vàng và thanh khoản ngoại tệ mạnh.',
    },
  },

  // ==================== R11: TRADE WAR & TARIFF SHOCK ====================
  {
    id: 'cs-r11-tradewar-2018',
    regimeId: 'R11',
    region: 'Quốc tế',
    period: '2018–2019 & 2025–2026',
    title: 'Chiến tranh Thuế quan Mỹ–Trung (2018–2019) & Làn sóng Thuế đối ứng (2025–2026)',
    shortSubtitle: 'Thuế nhập khẩu tăng gây sốc tâm lý ngắn hạn, nhưng thúc đẩy làn sóng FDI China+1',
    blindBriefing: {
      clueMetrics: [
        'Nền kinh tế lớn nhất thế giới công bố áp thuế quan diện rộng lên hàng hóa nhập khẩu từ đối tác thương mại lớn',
        'Tỷ giá các nước xuất khẩu châu Á biến động mạnh ngay sau mỗi tuyên bố thuế quan',
        'Cổ phiếu xuất khẩu có tỷ trọng doanh thu sang Mỹ cao (Dệt may, Thủy sản, Gỗ, Điện tử) rung lắc dữ dội',
        'Đồng thời dòng vốn FDI đa dạng hóa chuỗi cung ứng ("China+1") tìm kiếm đất khu công nghiệp tại Đông Nam Á',
      ],
      headlineClue:
        'Cú sốc thuế quan tạo tác động hai mặt cực rõ: rủi ro thu hẹp đơn hàng & rà soát xuất xứ ngắn hạn cho nhóm xuất khẩu lệ thuộc Mỹ, nhưng mở cơ hội dài hạn cho hạ tầng Khu công nghiệp và cầu nội địa.',
      questionAction: 'Cách sàng lọc cổ phiếu sắc bén nhất cho khách hàng tại Việt Nam trong kịch bản thuế quan là gì?',
      actionOptions: [
        'Đo tỷ trọng doanh thu xuất sang Mỹ từng mã để hạ nhóm rủi ro thuế/xuất xứ cao; chuyển trọng tâm sang Đầu tư công, Tiêu dùng nội địa và BĐS Khu công nghiệp đón FDI thực chất',
        'Mua đuổi các công ty gia công phụ thuộc 90% linh kiện nhập khẩu để xuất sang Mỹ',
        'Bán toàn bộ cổ phiếu nội địa và đầu tư công vì thuế quan Mỹ làm dừng xây cao tốc trong nước',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Từ chiến tranh thương mại Mỹ–Trung 2018–2019 cho tới các vòng đàm phán thuế quan đối ứng 2025–2026, chính sách bảo hộ thương mại trở thành biến số vĩ mô thường trực chi phối dòng vốn FII, tỷ giá và cấu trúc xuất khẩu của Việt Nam (thị trường Mỹ chiếm 30%–40% kim ngạch xuất khẩu).',
    transmissionChain:
      'Thuế quan tăng → tăng chi phí hàng hóa (SRAS dịch trái ở nước nhập) & áp lực đơn hàng (AD/NX ở nhóm bị áp thuế) → phân hóa cực mạnh theo tỷ trọng thị trường xuất khẩu và hàm lượng nội địa hóa.',
    actualMarketOutcome:
      'Giai đoạn 2018–2019, chứng khoán rung lắc mạnh theo từng dòng tweet thuế quan, nhưng nhóm BĐS Khu công nghiệp (NTC, SZC, KBC, IDC...) và doanh nghiệp nội địa/công nghệ tăng vượt trội nhờ làn sóng dịch chuyển nhà máy sang Việt Nam.',
    brokerLesson:
      'Trong môi trường thuế quan, không được đánh đồng cả nhóm "Xuất khẩu" — phải bóc tách sâu từng doanh nghiệp về tỷ trọng xuất Mỹ, tỷ lệ nội địa hóa nguyên liệu và chủ động hạ margin trước các ngày công bố thuế.',
    workbenchSeed: {
      inputType: 'Tin tức bất ngờ',
      macroAxis: 'AD+SRAS',
      shifts: { adShift: -1, srasShift: -1, lrasShift: 1 },
      regulatorPriority: 'fx',
      corridorSignal: 'neutral',
      yieldCurveState: 'flat',
      equityAllocation: 50,
      defensiveAllocation: 50,
      policyDirection:
        'Chính phủ đẩy mạnh đàm phán thương mại, kiểm soát xuất xứ hàng hóa và dùng đầu tư công/tiêu dùng nội địa bù đắp tăng trưởng.',
      marginGuidance:
        'Hạ margin trước các mốc công bố thuế quan; ưu tiên Đầu tư công, Tiêu dùng nội địa và BĐS Khu công nghiệp đón FDI.',
    },
  },
  {
    id: 'cs-r11-vn-fta-2016',
    regimeId: 'R11',
    region: 'Việt Nam',
    period: '2016–2023',
    title: 'Việt Nam 2016–2023: Mạng lưới FTA Thế hệ mới (CPTPP, EVFTA) & Bùng nổ Xuất khẩu FDI',
    shortSubtitle: 'Mặt tích cực của địa kinh tế: Mở rộng thị trường NX và đưa FDI vào chuỗi công nghệ',
    blindBriefing: {
      clueMetrics: [
        'Quốc gia liên tiếp ký kết và thực thi các hiệp định thương mại tự do thế hệ mới với EU, khu vực Thái Bình Dương và châu Á',
        'Thuế suất xuất khẩu hàng dệt may, thủy sản, gỗ, điện tử sang châu Âu và đối tác giảm dần về 0%',
        'Vốn FDI thực hiện tăng đều lên > 20–23 tỷ USD/năm, cán cân thương mại chuyển sang xuất siêu bền vững',
        'Dự trữ ngoại hối được bồi đắp mạnh mẽ nhờ thặng dư thương mại và FDI dài hạn',
      ],
      headlineClue:
        'Ngược chiều với chiến tranh thuế quan, việc mở rộng mạng lưới FTA vừa đẩy Tổng cầu xuất khẩu (NX) dịch phải, vừa nâng cấp chuỗi sản xuất và năng lực dài hạn LRAS.',
      questionAction: 'Nhóm ngành nào hưởng lợi cấu trúc nhiều năm từ cú hích FTA & FDI này?',
      actionOptions: [
        'BĐS Khu công nghiệp, Cảng biển – Logistics và nhóm Xuất khẩu đáp ứng tiêu chuẩn xanh/xuất xứ sang EU & CPTPP',
        'Chỉ các doanh nghiệp độc quyền nội địa không liên quan gì tới thương mại quốc tế',
        'Bán tháo nhóm Cảng biển và Khu công nghiệp vì giảm thuế làm giảm lưu lượng hàng hóa',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Giai đoạn 2016–2023 (mốc #7 trong 8 bước ngoặt kinh tế VN), Việt Nam trở thành một trong những nền kinh tế mở nhất thế giới với 16 FTA, biến xuất siêu hàng hóa và dòng vốn FDI ổn định thành bệ đỡ vĩ mô vững chắc.',
    transmissionChain:
      'Giảm thuế quan FTA → tăng đơn hàng NX (AD dịch phải) + thu hút nhà máy FDI chuyển giao công nghệ (LRAS dịch phải) → cải thiện Tài khoản vãng lai CA và Dự trữ FX.',
    actualMarketOutcome:
      'Kim ngạch xuất nhập khẩu Việt Nam vượt mốc 700 tỷ USD và tiến tới vùng nghìn tỷ USD; nhóm Cảng biển – Logistics (GMD, HAH), BĐS KCN và Doanh nghiệp xuất khẩu đầu ngành tăng trưởng mạnh mẽ.',
    brokerLesson:
      'Phân biệt dòng vốn FDI (nhà máy, dài hạn, bồi đắp LRAS và cán cân thanh toán) với FII (ngắn hạn, dễ đảo chiều) giúp nhìn ra những siêu sóng hạ tầng KCN – Cảng biển kéo dài nhiều năm.',
    workbenchSeed: {
      inputType: 'Thay đổi chính sách',
      macroAxis: 'LRAS',
      shifts: { adShift: 1, srasShift: 0, lrasShift: 1 },
      regulatorPriority: 'growth',
      corridorSignal: 'neutral',
      yieldCurveState: 'normal',
      equityAllocation: 70,
      defensiveAllocation: 30,
      policyDirection:
        'Chính phủ cải cách thủ tục đầu tư, nâng cấp hạ tầng cảng biển – cao tốc để đón dòng vốn FDI chất lượng cao.',
      marginGuidance:
        'Nắm giữ trung–dài hạn nhóm BĐS Khu công nghiệp, Cảng biển – Logistics và Xuất khẩu đạt chuẩn xuất xứ FTA.',
    },
  },

  // ==================== R12: PRODUCTIVITY BOOM & STRUCTURAL REFORM ====================
  {
    id: 'cs-r12-ai-2023',
    regimeId: 'R12',
    region: 'Quốc tế',
    period: '2023–2026',
    title: 'Toàn cầu 2023–2026: Siêu chu kỳ Hạ tầng AI & Phân hóa Công nghệ vs. Truyền thống',
    shortSubtitle: 'Đầu tư trung tâm dữ liệu/bán dẫn tăng tốc bất chấp lãi suất thực dương 4%–4,5%',
    blindBriefing: {
      clueMetrics: [
        'Lạm phát dai dẳng quanh 3%–3,5%, mặt bằng lãi suất chính sách giữ quanh 4%–4,5% (lãi suất thực dương vừa phải)',
        'Các tập đoàn công nghệ chi hàng trăm tỷ USD đầu tư chip bán dẫn, trung tâm dữ liệu và điện năng cho AI',
        'Nhóm cổ phiếu Công nghệ, Bán dẫn và Điện năng bứt phá mạnh lợi nhuận và vốn hóa',
        'Ngược lại, sản xuất truyền thống và bất động sản thương mại hồi phục rất chậm dưới lãi suất cao',
      ],
      headlineClue:
        'Bối cảnh tiền tệ hiện đại (Bàn tròn kinh tế — Giai đoạn 4): mặt bằng lãi suất không còn về 0% nhưng cuộc cách mạng năng suất mới vẫn tạo siêu sóng phân hóa cực mạnh.',
      questionAction: 'Tư duy chọn ngành sắc bén nhất trong giai đoạn phân hóa cấu trúc này là gì?',
      actionOptions: [
        'Bám sát trục mở rộng năng suất dài hạn (Công nghệ – Chuyển đổi số, Hạ tầng dữ liệu, Điện/Năng lượng); tránh mua bình quân giá vào ngành truyền thống suy yếu vì lãi suất cao',
        'Bỏ qua hoàn toàn nhóm Công nghệ vì lãi suất 4,5% nên mọi cổ phiếu đều phải giảm giống nhau',
        'Chỉ mua BĐS thương mại vay nợ cao vì kỳ vọng lãi suất sẽ lập tức về 0%',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Giai đoạn 2023–2026 cho thấy một hiện tượng mới được nhấn mạnh trong bản cập nhật 36 bài: ngay cả khi lạm phát dai dẳng quanh 3%–3,5% và lãi suất thực dương, làn sóng đầu tư AI & hạ tầng năng lượng vẫn đẩy LRAS mở rộng và tạo phân hóa sâu sắc giữa nhóm ngành.',
    transmissionChain:
      'Đầu tư Capex công nghệ & năng lượng (tăng I và mở rộng LRAS) → tăng trưởng tập trung vào nhóm doanh nghiệp sở hữu công nghệ/hạ tầng số trong khi nhóm thâm dụng nợ vay cũ chịu áp lực chi phí vốn.',
    actualMarketOutcome:
      'Cổ phiếu Bán dẫn (NVDA, TSMC), Công nghệ đám mây và Hạ tầng điện/viễn thông (tại VN tiêu biểu như FPT và chuỗi hạ tầng công nghệ) dẫn dắt thị trường vượt xa nhóm sản xuất truyền thống.',
    brokerLesson:
      'Không áp dụng công thức vĩ mô máy móc kiểu "lãi suất 4,5% thì không mua cổ phiếu tăng trưởng" — phải nhận diện được đâu là động lực mở rộng LRAS đang tạo tăng trưởng lợi nhuận thực vượt chi phí vốn.',
    workbenchSeed: {
      inputType: 'Số liệu định kỳ',
      macroAxis: 'LRAS',
      shifts: { adShift: 1, srasShift: 1, lrasShift: 1 },
      regulatorPriority: 'growth',
      corridorSignal: 'neutral',
      yieldCurveState: 'normal',
      equityAllocation: 70,
      defensiveAllocation: 30,
      policyDirection:
        'Duy trì lãi suất thực dương vừa phải (4%–4,5%) để kiểm soát lạm phát dai dẳng đồng thời khuyến khích đầu tư công nghệ và năng lượng.',
      marginGuidance:
        'Tập trung vốn thật vào nhóm dẫn dắt Công nghệ – Chuyển đổi số & Hạ tầng điện; theo dõi chặt định giá để tránh lặp lại bong bóng 1999.',
    },
  },
  {
    id: 'cs-r12-vn-reform-2030',
    regimeId: 'R12',
    region: 'Việt Nam',
    period: '2025–2030+',
    title: 'Việt Nam 2025–2030+: Chuyển đổi Mô hình, Hạ tầng Chiến lược & Nâng hạng TTCK (120% GDP)',
    shortSubtitle: 'Mở "bình thông nhau" thị trường vốn minh bạch song song với bất động sản',
    blindBriefing: {
      clueMetrics: [
        'Nợ công/GDP thấp (~30%–36% so với trần 60%), tạo dư địa đầu tư công mạnh vào cao tốc Bắc–Nam, sân bay, đường sắt và năng lượng',
        'Giá BĐS đã lên vùng cao so với thu nhập bình quân đầu người, nền kinh tế cần kênh dẫn vốn sản xuất minh bạch hơn',
        'Chính phủ đặt mục tiêu nâng hạng thị trường chứng khoán và đưa vốn hóa TTCK từ ~70% lên 120% GDP vào năm 2030',
        'Cải cách thể chế, chuyển đổi số và tinh gọn bộ máy nhằm nâng năng suất thực của khu vực tư nhân',
      ],
      headlineClue:
        'Bước ngoặt thứ 8 của kinh tế Việt Nam: chuyển từ tăng trưởng dựa trên vốn rẻ/gia công sang năng suất, hạ tầng chiến lược và thị trường vốn minh bạch.',
      questionAction: 'Định vị dài hạn cho khách hàng tích sản 3–5 năm tới nên đặt trọng tâm vào đâu?',
      actionOptions: [
        'Xây tháp tài sản 3 tầng (Thanh khoản – An toàn – Tăng trưởng), tích lũy dài hạn cổ phiếu đầu ngành hưởng lợi nâng hạng TTCK, hạ tầng chiến lược, công nghệ và ngân hàng quản trị minh bạch',
        'Bỏ qua hoàn toàn thị trường chứng khoán vì cho rằng Việt Nam chỉ có duy nhất kênh đất đai',
        'Giao dịch lướt sóng T+ dùng full margin mỗi ngày bất chấp chu kỳ vĩ mô',
      ],
      correctActionIndex: 0,
    },
    historicalContext:
      'Giai đoạn hiện tại → 2030 (mốc #8 trong 8 bước ngoặt kinh tế VN): khi bất động sản tiệm cận ngưỡng thu nhập người dân, thị trường chứng khoán được định vị trở thành "bình thông nhau" huy động vốn trung–dài hạn cho doanh nghiệp sản xuất (so với quy mô Mỹ 170%–180% GDP).',
    transmissionChain:
      'Cải cách thể chế + Đầu tư hạ tầng chiến lược (G) + Minh bạch hóa thị trường vốn → đẩy LRAS sang phải + hút dòng vốn tổ chức/quỹ ngoại dài hạn khi nâng hạng thị trường.',
    actualMarketOutcome:
      'Xu hướng cấu trúc dài hạn ủng hộ sự trưởng thành của nhà đầu tư tổ chức, cổ phiếu Chứng khoán – Ngân hàng đầu ngành, Hạ tầng – Năng lượng và Công nghệ chuyển đổi số.',
    brokerLesson:
      'Kết nối tầm nhìn dài hạn (Giai đoạn 4 & 5) với kỷ luật chu kỳ ngắn hạn (4 Mùa): tư vấn khách hàng dùng tư duy tích sản tài sản sinh dòng tiền thật thay vì chạy theo tin đồn ngắn hạn.',
    workbenchSeed: {
      inputType: 'Thay đổi chính sách',
      macroAxis: 'LRAS',
      shifts: { adShift: 1, srasShift: 1, lrasShift: 1 },
      regulatorPriority: 'growth',
      corridorSignal: 'neutral',
      yieldCurveState: 'normal',
      equityAllocation: 70,
      defensiveAllocation: 30,
      policyDirection:
        'Tận dụng dư địa nợ công thấp đẩy mạnh đầu tư công hạ tầng chiến lược, cải cách thể chế và nâng hạng thị trường chứng khoán.',
      marginGuidance:
        'Tư duy tích sản dài hạn theo tháp tài sản 3 tầng; chỉ điều chỉnh tỷ trọng & margin linh hoạt theo nhịp ngắn hạn của tỷ giá và lạm phát.',
    },
  },
];
