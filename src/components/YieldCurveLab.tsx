import { useMemo, useState } from 'react';
import { calcYieldCurve } from '../engine/calculators';

const PRESETS: {
  id: string;
  label: string;
  desc: string;
  rates: [number, number, number, number];
  riskPremium: number;
}[] = [
  {
    id: 'normal',
    label: 'Bình thường (Dốc lên)',
    desc: 'Ví dụ tài liệu: 3% – 3% – 5% – 5% (kỳ vọng tăng trưởng khỏe)',
    rates: [3.0, 3.0, 5.0, 5.0],
    riskPremium: 0.1,
  },
  {
    id: 'flat',
    label: 'Phẳng (Chờ chuyển pha)',
    desc: 'Các kỳ hạn đi ngang quanh 3,5% — nghi ngờ động lực tăng trưởng',
    rates: [3.5, 3.5, 3.5, 3.5],
    riskPremium: 0,
  },
  {
    id: 'inverted',
    label: 'Đảo ngược (Cảnh báo suy thoái)',
    desc: 'Ví dụ tài liệu: 3% – 3% – 0% – 1% (kỳ vọng NHTW cắt mạnh lãi suất)',
    rates: [3.0, 3.0, 0.0, 1.0],
    riskPremium: 0,
  },
];

export function YieldCurveLab() {
  const [rates, setRates] = useState<[number, number, number, number]>([
    3.0, 3.0, 5.0, 5.0,
  ]);
  const [riskPremium, setRiskPremium] = useState(0.1);

  const curve = useMemo(
    () => calcYieldCurve(rates, riskPremium),
    [rates, riskPremium]
  );

  const updateRate = (index: 0 | 1 | 2 | 3, val: number) => {
    const next: [number, number, number, number] = [...rates];
    next[index] = Math.max(0, Math.min(12, val));
    setRates(next);
  };

  // SVG plot geometry
  const W = 540;
  const H = 232;
  const padL = 44;
  const padR = 26;
  const padT = 22;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const maxVal = Math.max(6, ...curve.points.map((p) => p.rate) ) + 0.6;
  const minVal = 0;

  const toX = (idx: number) =>
    padL + (idx / (curve.points.length - 1)) * plotW;
  const toY = (val: number) =>
    padT + plotH - ((val - minVal) / (maxVal - minVal)) * plotH;

  const linePath = curve.points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${toX(i).toFixed(1)},${toY(p.rate).toFixed(1)}`)
    .join(' ');

  const strokeColor =
    curve.shape === 'normal'
      ? '#16794f'
      : curve.shape === 'flat'
        ? '#b45309'
        : '#b91c1c';

  const pillClass =
    curve.shape === 'normal'
      ? 'pill-spring'
      : curve.shape === 'flat'
        ? 'pill-summer'
        : 'pill-stagflation';

  const yTicks = [0, 1.5, 3, 4.5, 6].filter((t) => t <= maxVal);

  return (
    <section className="panel">
      <div
        className="panel-header"
        style={{ flexWrap: 'wrap', alignItems: 'flex-start' }}
      >
        <div>
          <h3 className="panel-title">
            Phòng thí nghiệm Đường cong Lợi suất (Yield Curve — Nguyên lý Kỳ vọng)
          </h3>
          <p className="panel-subtitle">
            Chọn nhanh 3 hình thái kinh điển hoặc tự chỉnh kỳ vọng lãi suất 4 năm tới để
            quan sát cách thị trường trái phiếu phát tín hiệu suy thoái và chuyển pha chu kỳ.
          </p>
        </div>
        <span className={`pill ${pillClass}`}>{curve.label}</span>
      </div>

      {/* 3 Preset Buttons */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 8,
          marginBottom: 14,
        }}
      >
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            className="scenario-chip"
            style={{ padding: '9px 11px' }}
            onClick={() => {
              setRates(p.rates);
              setRiskPremium(p.riskPremium);
            }}
          >
            <div style={{ fontWeight: 650, fontSize: 13 }}>{p.label}</div>
            <div style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>
              {p.desc}
            </div>
          </button>
        ))}
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Left: SVG Yield Curve Chart */}
        <div>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            width="100%"
            style={{
              display: 'block',
              background: '#fafcfd',
              borderRadius: 8,
              border: '1px solid var(--border-subtle)',
            }}
            role="img"
            aria-label="Biểu đồ Đường cong Lợi suất Trái phiếu Chính phủ"
          >
            {yTicks.map((tick) => {
              const y = toY(tick);
              return (
                <g key={tick}>
                  <line
                    x1={padL}
                    y1={y}
                    x2={W - padR}
                    y2={y}
                    stroke="#e8eef4"
                    strokeWidth="1"
                  />
                  <text
                    x={padL - 8}
                    y={y + 4}
                    textAnchor="end"
                    fontSize="10.5"
                    fill="#4e6074"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {tick.toFixed(1)}%
                  </text>
                </g>
              );
            })}

            {/* Axes */}
            <line
              x1={padL}
              y1={padT}
              x2={padL}
              y2={padT + plotH}
              stroke="#94a3b8"
              strokeWidth="1.2"
            />
            <line
              x1={padL}
              y1={padT + plotH}
              x2={W - padR}
              y2={padT + plotH}
              stroke="#94a3b8"
              strokeWidth="1.2"
            />

            {/* Flat reference from 1Y rate */}
            <line
              x1={padL}
              y1={toY(curve.points[0].rate)}
              x2={W - padR}
              y2={toY(curve.points[0].rate)}
              stroke="#cbd5e1"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />

            {/* Yield Curve Path */}
            <path
              d={linePath}
              fill="none"
              stroke={strokeColor}
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Data Points & Labels */}
            {curve.points.map((pt, idx) => {
              const x = toX(idx);
              const y = toY(pt.rate);
              return (
                <g key={pt.tenor}>
                  <circle
                    cx={x}
                    cy={y}
                    r="5"
                    fill={strokeColor}
                    stroke="#ffffff"
                    strokeWidth="1.8"
                  />
                  <text
                    x={x}
                    y={y - 10}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill={strokeColor}
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {pt.rate.toFixed(2)}%
                  </text>
                  <text
                    x={x}
                    y={H - 10}
                    textAnchor="middle"
                    fontSize="11"
                    fill="#4e6074"
                  >
                    {pt.tenor}
                  </text>
                </g>
              );
            })}
          </svg>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: 8,
              fontSize: 12.5,
              color: 'var(--ink-secondary)',
            }}
          >
            <span>
              Chênh lệch 10Y − 1Y:{' '}
              <strong className="mono">
                {curve.spread10v1 > 0
                  ? `+${curve.spread10v1.toFixed(2)}%`
                  : `${curve.spread10v1.toFixed(2)}%`}
              </strong>
            </span>
            <span>Giá trái phiếu chạy ngược chiều lãi suất</span>
          </div>
        </div>

        {/* Right: Interactive Sliders + Advisory Signal */}
        <div style={{ display: 'grid', gap: 10 }}>
          <div className="grid-2" style={{ gap: 8 }}>
            {([0, 1, 2, 3] as const).map((yrIdx) => (
              <div
                key={yrIdx}
                style={{
                  background: 'var(--bg-canvas)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 6,
                  padding: '7px 9px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 12,
                    marginBottom: 4,
                  }}
                >
                  <span>Kỳ vọng Năm {yrIdx + 1}</span>
                  <strong className="mono">{rates[yrIdx].toFixed(1)}%</strong>
                </div>
                <input
                  type="range"
                  min={0}
                  max={8}
                  step={0.5}
                  value={rates[yrIdx]}
                  aria-label={`Kỳ vọng lãi suất năm ${yrIdx + 1}`}
                  onChange={(e) => updateRate(yrIdx, Number(e.target.value))}
                  style={{ width: '100%' }}
                />
              </div>
            ))}
          </div>

          <div
            style={{
              background: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 6,
              padding: '7px 10px',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 12.2,
                marginBottom: 4,
              }}
            >
              <span>Phần bù rủi ro kỳ hạn dài (Term Premium)</span>
              <strong className="mono">+{riskPremium.toFixed(2)}%/bậc</strong>
            </div>
            <input
              type="range"
              min={0}
              max={0.4}
              step={0.05}
              value={riskPremium}
              aria-label="Phần bù rủi ro kỳ hạn dài"
              onChange={(e) => setRiskPremium(Number(e.target.value))}
              style={{ width: '100%' }}
            />
          </div>

          <div className="guidance-box" style={{ margin: 0 }}>
            <div style={{ marginBottom: 5 }}>
              <strong>Ý nghĩa tín hiệu:</strong> {curve.signalNote}
            </div>
            <div>
              <strong>Gợi ý phân bổ tài sản:</strong> {curve.allocationAdvice}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
