import { useState } from 'react';

interface CorridorScenario {
  id: string;
  title: string;
  badge: string;
  activeToolIndices: number[]; // 1..6 corresponding to the 6 SBV corridor tools
  interbankPosition: 'low' | 'mid' | 'high' | 'ceiling';
  sbvAction: string;
  tt2Impact: string;
  tt1AndStockImpact: string;
  trilemmaLayer?: string;
}

const CORRIDOR_TOOLS = [
  {
    rank: 6,
    name: '6. Bù đắp thiếu hụt qua đêm (Trần cứng)',
    group: 'Trần',
    widthPct: 96,
    color: '#b91c1c',
    role: 'Trần cứng cao nhất trong thanh toán điện tử liên ngân hàng khi ngân hàng bị động thiếu vốn cuối ngày.',
  },
  {
    rank: 5,
    name: '5. Lãi suất Tái cấp vốn (Trần phạt nhẹ)',
    group: 'Trần',
    widthPct: 82,
    color: '#c2410c',
    role: 'Dành cho NHTM đã hết giấy tờ có giá (TPCP), mang hồ sơ tín dụng đến vay; cao hơn OMO ~1–1,5%.',
  },
  {
    rank: 4,
    name: '4. Lãi suất OMO / Repo (Trần linh hoạt)',
    group: 'Trần',
    widthPct: 68,
    color: '#1d4ed8',
    role: 'Bơm vốn linh hoạt mở hằng ngày, không giới hạn hạn mức (cần có TPCP / giấy tờ có giá đấu thầu).',
  },
  {
    rank: 3,
    name: '3. Lãi suất Tái chiết khấu (Trần có hạn mức)',
    group: 'Trần',
    widthPct: 54,
    color: '#2563eb',
    role: 'Kênh bơm vốn mềm có lãi suất thấp hơn OMO và tái cấp vốn; yêu cầu giấy tờ có giá và giới hạn hạn mức.',
  },
  {
    rank: 2,
    name: '2. Lãi suất Tín phiếu NHNN / SBV-bill (Sàn mềm)',
    group: 'Sàn',
    widthPct: 30,
    color: '#0f766e',
    role: 'Hút tiền linh động trên Thị trường 2 khi thừa thanh khoản hoặc cần kéo lãi suất liên ngân hàng lên giữ tỷ giá.',
  },
  {
    rank: 1,
    name: '1. Lãi suất trả cho dự trữ (Sàn cứng)',
    group: 'Sàn',
    widthPct: 16,
    color: '#0d9488',
    role: 'Sàn cứng thấp nhất tạo điểm tựa đáy cho vốn dư thừa tại NHNN.',
  },
];

const SCENARIOS: CorridorScenario[] = [
  {
    id: 'excess-liquidity',
    title: '1. Thừa thanh khoản Thị trường 2 (LS liên ngân hàng tụt sâu)',
    badge: 'Kích hoạt Sàn mềm SBV-bill',
    activeToolIndices: [2],
    interbankPosition: 'low',
    sbvAction:
      'NHNN phát hành Tín phiếu NHNN (SBV-bill) để hút bớt VND dư thừa trên Thị trường 2, tạo Sàn mềm kéo lãi suất qua đêm bật lên.',
    tt2Impact:
      'Thanh khoản dư thừa được trung hòa; lãi suất liên ngân hàng nhích lên khỏi vùng đáy, thu hẹp chênh lệch âm giữa lãi suất VND và USD.',
    tt1AndStockImpact:
      'Lãi suất Thị trường 1 (huy động/cho vay) chưa tăng ngay nhưng tâm lý chứng khoán ngắn hạn thường dè dặt hơn khi thấy tin "NHNN hút tiền qua tín phiếu".',
  },
  {
    id: 'normal-liquidity-need',
    title: '2. Thiếu thanh khoản mùa vụ (Ngân hàng vẫn còn TPCP)',
    badge: 'Bơm vốn qua OMO & Tái chiết khấu',
    activeToolIndices: [3, 4],
    interbankPosition: 'mid',
    sbvAction:
      'NHNN mở kênh OMO / Repo hằng ngày (không giới hạn hạn mức) hoặc Tái chiết khấu để bơm vốn ngắn hạn có tài sản bảo đảm là Trái phiếu Chính phủ.',
    tt2Impact:
      'Lãi suất Thị trường 2 được ghìm ổn định quanh Trần OMO, tránh căng thẳng thanh khoản hệ thống cuối quý/dịp lễ Tết.',
    tt1AndStockImpact:
      'Mặt bằng lãi suất Thị trường 1 giữ ổn định; dòng tiền chứng khoán yên tâm không bị sốc chi phí vốn.',
  },
  {
    id: 'stressed-bank',
    title: '3. Ngân hàng thiếu vốn nặng & đã hết giấy tờ có giá (TPCP)',
    badge: 'Vay Tái cấp vốn (Phạt +1–1,5%)',
    activeToolIndices: [5, 6],
    interbankPosition: 'ceiling',
    sbvAction:
      'NHTM hết TPCP để đấu thầu OMO buộc phải mang hồ sơ tín dụng lên NHNN vay qua kênh Tái cấp vốn (hoặc chịu lãi phạt Trần cứng bù đắp thiếu hụt qua đêm).',
    tt2Impact:
      'Lãi suất Thị trường 2 tăng vọt sát nhóm Trần trên; tín hiệu cảnh báo cục bộ thanh khoản căng thẳng trong hệ thống ngân hàng.',
    tt1AndStockImpact:
      'Chi phí vốn huy động Thị trường 1 có nguy cơ nhích lên; cổ phiếu ngân hàng nhỏ chịu áp lực kẹp NIM và thị trường chung ưu tiên phòng thủ.',
  },
  {
    id: 'fx-ceiling-trilemma',
    title: '4. Tỷ giá chạm Trần ±5% & Dự trữ FX sát mốc đỏ 80–85 tỷ USD',
    badge: 'Bộ ba Bất khả thi — 3 Lớp can thiệp',
    activeToolIndices: [2, 4],
    interbankPosition: 'high',
    sbvAction:
      'NHNN kết hợp linh hoạt: giữ Trần OMO để hỗ trợ tăng trưởng nhưng nâng Sàn Tín phiếu SBV-bill để ghìm tỷ giá, đồng thời kích hoạt 3 lớp can thiệp tỷ giá.',
    tt2Impact:
      'Bán USD từ dự trữ ngoại hối đồng thời hút VND về khiến thanh khoản nội tệ TT2 thu hẹp; lãi suất liên ngân hàng duy trì ở mặt bằng cao hơn.',
    tt1AndStockImpact:
      'Dư địa hạ lãi suất Thị trường 1 bị thu hẹp rõ rệt; áp lực bán ròng khối ngoại FII tăng -> ưu tiên hạ margin, lọc kỹ doanh nghiệp có nợ USD và nhóm xuất khẩu hưởng lợi.',
    trilemmaLayer:
      '3 lớp can thiệp khi chạm Trần ±5%: (1) Nâng Tỷ giá trung tâm / nới biên độ -> (2) Bán USD từ Dự trữ FX (giới hạn cứng ở vùng cảnh báo đỏ 80–85 tỷ USD ~3 tháng NK) -> (3) Hy sinh tính độc lập tiền tệ (hút VND qua SBV-bill, nâng lãi suất TT2/điều hành).',
  },
];

export function SbvCorridorLab() {
  const [selectedId, setSelectedId] = useState<string>(SCENARIOS[3].id);
  const scenario =
    SCENARIOS.find((s) => s.id === selectedId) ?? SCENARIOS[0];

  const interbankLabel =
    scenario.interbankPosition === 'low'
      ? 'Thị trường 2 đang sát Sàn mềm (SBV-bill kéo lên)'
      : scenario.interbankPosition === 'mid'
        ? 'Thị trường 2 vận hành ổn định giữa Sàn – Trần OMO'
        : scenario.interbankPosition === 'high'
          ? 'Thị trường 2 bị kéo lên cao để bảo vệ tỷ giá'
          : 'Thị trường 2 áp sát nhóm Trần trên (căng thanh khoản)';

  return (
    <section className="panel">
      <div
        className="panel-header"
        style={{ flexWrap: 'wrap', alignItems: 'flex-start' }}
      >
        <div>
          <h3 className="panel-title">
            Mô phỏng Hành lang Lãi suất 6 Công cụ NHNN & Bộ ba Bất khả thi
          </h3>
          <p className="panel-subtitle">
            Bấm từng kịch bản điều hành thực tế tại Việt Nam để xem NHNN kích hoạt công cụ
            Sàn/Trần nào và cách tín hiệu lan từ Thị trường 2 sang Thị trường 1 & Chứng khoán.
          </p>
        </div>
        <span className="pill pill-neutral">{scenario.badge}</span>
      </div>

      {/* 4 Scenario Selector Buttons */}
      <div className="grid-2" style={{ gap: 8, marginBottom: 16 }}>
        {SCENARIOS.map((sc) => {
          const active = sc.id === scenario.id;
          return (
            <button
              key={sc.id}
              type="button"
              className="scenario-chip"
              style={{
                padding: '9px 12px',
                borderColor: active ? 'var(--accent-primary)' : undefined,
                background: active ? 'var(--accent-soft)' : undefined,
              }}
              onClick={() => setSelectedId(sc.id)}
            >
              <div style={{ fontWeight: 650, fontSize: 13 }}>{sc.title}</div>
              <div style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>
                {sc.badge}
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Left: Visual 6-Tool Interest Rate Corridor (Figure 1) */}
        <div
          style={{
            background: '#fafcfd',
            border: '1px solid var(--border-subtle)',
            borderRadius: 8,
            padding: '13px 14px',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 10,
              fontSize: 12.2,
              fontWeight: 600,
              color: 'var(--ink-secondary)',
            }}
          >
            <span>Cấu trúc Hành lang 6 Công cụ (2 Sàn — 4 Trần)</span>
            <span className="mono">Thấp → Cao</span>
          </div>

          <div style={{ display: 'grid', gap: 7 }}>
            {CORRIDOR_TOOLS.map((tool) => {
              const isActive = scenario.activeToolIndices.includes(tool.rank);
              return (
                <div key={tool.rank}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 12.2,
                      fontWeight: isActive ? 700 : 500,
                      color: isActive ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                      marginBottom: 3,
                    }}
                  >
                    <span>{tool.name}</span>
                    {isActive && (
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          color: tool.color,
                        }}
                      >
                        Đang kích hoạt
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      height: 11,
                      background: '#e9eef4',
                      borderRadius: 4,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${tool.widthPct}%`,
                        height: '100%',
                        background: tool.color,
                        opacity: isActive ? 1 : 0.34,
                        borderRadius: 4,
                        transition: 'opacity 180ms ease',
                      }}
                    />
                  </div>
                  {isActive && (
                    <div
                      style={{
                        fontSize: 11.8,
                        color: 'var(--ink-secondary)',
                        marginTop: 3,
                      }}
                    >
                      {tool.role}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div
            style={{
              marginTop: 12,
              padding: '7px 10px',
              borderRadius: 6,
              background: '#eef2f6',
              fontSize: 12.2,
              fontWeight: 600,
              color: 'var(--ink-primary)',
            }}
          >
            Vị trí Lãi suất Liên ngân hàng (TT2): {interbankLabel}
          </div>
        </div>

        {/* Right: Transmission Chain & Impossible Trinity */}
        <div style={{ display: 'grid', gap: 10 }}>
          <div className="guidance-box" style={{ margin: 0 }}>
            <strong>Bước 1 — Hành động của NHNN (SBV):</strong>
            <div style={{ marginTop: 3 }}>{scenario.sbvAction}</div>
          </div>

          <div className="guidance-box" style={{ margin: 0 }}>
            <strong>Bước 2 — Phản ứng trên Thị trường 2 (Liên ngân hàng):</strong>
            <div style={{ marginTop: 3 }}>{scenario.tt2Impact}</div>
          </div>

          <div className="guidance-box" style={{ margin: 0 }}>
            <strong>Bước 3 — Lan tỏa sang Thị trường 1 & Chứng khoán:</strong>
            <div style={{ marginTop: 3 }}>{scenario.tt1AndStockImpact}</div>
          </div>

          <div
            style={{
              padding: '10px 12px',
              borderRadius: 6,
              background: 'var(--accent-soft)',
              borderLeft: '3px solid var(--accent-primary)',
              fontSize: 12.5,
            }}
          >
            <strong>Bộ ba Bất khả thi (Impossible Trinity):</strong> Một quốc gia không thể
            cùng lúc giữ <em>Tự do dòng vốn</em> + <em>Tỷ giá ổn định (±5%)</em> +{' '}
            <em>Tiền tệ độc lập</em>. Dự trữ ngoại hối ở tâm tam giác có giới hạn an toàn
            IMF ≥ 3 tháng nhập khẩu (~85–90 tỷ USD).
            {scenario.trilemmaLayer && (
              <div style={{ marginTop: 5 }}>{scenario.trilemmaLayer}</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
