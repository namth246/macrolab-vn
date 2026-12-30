import { useMemo, useState } from 'react';
import type { HistoricalPoint, ThresholdBand } from '../types/macro';

export interface ChartSeriesSpec {
  id: string;
  name: string;
  unit: string;
  points: HistoricalPoint[];
  thresholds?: ThresholdBand[];
}

interface MacroTrendChartProps {
  primary: ChartSeriesSpec;
  secondary?: ChartSeriesSpec | null;
}

function formatNum(val: number, unit: string): string {
  if (unit === 'VND' || Math.abs(val) >= 1000) {
    return val.toLocaleString('vi-VN');
  }
  return Number.isInteger(val) ? String(val) : val.toFixed(2);
}

export function MacroTrendChart({ primary, secondary }: MacroTrendChartProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const points = primary.points;
  const activeIdx =
    hoverIdx !== null && hoverIdx < points.length
      ? hoverIdx
      : Math.max(0, points.length - 1);

  // Align secondary points by matching period label (or tail alignment if same length)
  const alignedSecondary = useMemo(() => {
    if (!secondary || secondary.points.length === 0) return null;
    const byPeriod = new Map(secondary.points.map((p) => [p.period, p.value]));
    return points.map((p, idx) => {
      const matched = byPeriod.get(p.period);
      if (matched !== undefined) return matched;
      if (secondary.points.length === points.length) {
        return secondary.points[idx].value;
      }
      return null;
    });
  }, [points, secondary]);

  const W = 760;
  const H = 278;
  const padL = 56;
  const padR = secondary ? 58 : 22;
  const padT = 22;
  const padB = 36;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  // Primary scale (includes threshold lines/bands so thresholds are always legible, except extreme far ceilings like 60% debt when data is 36-38%)
  const primaryVals = points.map((p) => p.value);
  const rawMin1 = Math.min(...primaryVals);
  const rawMax1 = Math.max(...primaryVals);
  const dataSpan1 = Math.max(0.5, rawMax1 - rawMin1);

  const visibleThresholds = (primary.thresholds ?? []).filter((t) => {
    // Only pull axis to include threshold if it isn't hugely far away (still render if within range)
    const target = t.line ?? t.max ?? t.min ?? rawMax1;
    return Math.abs(target - rawMax1) <= dataSpan1 * 4 || Math.abs(target - rawMin1) <= dataSpan1 * 4;
  });

  const scaleCandidates1 = [...primaryVals];
  for (const t of visibleThresholds) {
    if (t.line !== undefined) scaleCandidates1.push(t.line);
    if (t.min !== undefined) scaleCandidates1.push(t.min);
    if (t.max !== undefined) scaleCandidates1.push(t.max);
  }
  const min1Raw = Math.min(...scaleCandidates1);
  const max1Raw = Math.max(...scaleCandidates1);
  const span1 = max1Raw - min1Raw || 1;
  const min1 = min1Raw - span1 * 0.14;
  const max1 = max1Raw + span1 * 0.14;

  // Secondary scale
  let min2 = 0;
  let max2 = 1;
  if (alignedSecondary) {
    const valid2 = alignedSecondary.filter((v): v is number => v !== null);
    if (valid2.length > 0) {
      const rMin = Math.min(...valid2);
      const rMax = Math.max(...valid2);
      const sp = rMax - rMin || 1;
      min2 = rMin - sp * 0.16;
      max2 = rMax + sp * 0.16;
    }
  }

  const toX = (idx: number) =>
    points.length <= 1
      ? padL + plotW / 2
      : padL + (idx / (points.length - 1)) * plotW;
  const toY1 = (val: number) =>
    padT + plotH - ((val - min1) / (max1 - min1)) * plotH;
  const toY2 = (val: number) =>
    padT + plotH - ((val - min2) / (max2 - min2)) * plotH;

  const yTicks1 = [0, 0.25, 0.5, 0.75, 1].map((t) => min1 + t * (max1 - min1));
  const yTicks2 = [0, 0.25, 0.5, 0.75, 1].map((t) => min2 + t * (max2 - min2));

  const primaryPath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${toX(i).toFixed(1)},${toY1(p.value).toFixed(1)}`)
    .join(' ');

  const primaryArea =
    points.length >= 2
      ? `${primaryPath} L${toX(points.length - 1).toFixed(1)},${(padT + plotH).toFixed(
          1
        )} L${toX(0).toFixed(1)},${(padT + plotH).toFixed(1)} Z`
      : '';

  const secondaryPath = alignedSecondary
    ? alignedSecondary
        .map((v, i) => {
          if (v === null) return '';
          const prevValid = i > 0 && alignedSecondary[i - 1] !== null;
          return `${prevValid ? 'L' : 'M'}${toX(i).toFixed(1)},${toY2(v).toFixed(1)}`;
        })
        .filter(Boolean)
        .join(' ')
    : '';

  const activePoint = points[activeIdx];
  const prevPoint = activeIdx > 0 ? points[activeIdx - 1] : null;
  const activeDelta =
    activePoint && prevPoint
      ? Number((activePoint.value - prevPoint.value).toFixed(2))
      : 0;
  const activeSecVal = alignedSecondary ? alignedSecondary[activeIdx] : null;

  const toneColor = (tone: ThresholdBand['tone']) => {
    if (tone === 'safe') return '#16794f';
    if (tone === 'watch') return '#b45309';
    return '#b91c1c';
  };

  return (
    <div>
      {/* Live Readout Strip */}
      {activePoint && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            padding: '9px 12px',
            borderRadius: 7,
            background: 'var(--bg-canvas)',
            border: '1px solid var(--border-subtle)',
            marginBottom: 10,
            fontSize: 13,
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14 }}>
            <span className="check-code">{activePoint.period}</span>
            <span>
              <span
                style={{
                  display: 'inline-block',
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  background: '#145374',
                  marginRight: 6,
                }}
              />
              <strong>{primary.name}:</strong>{' '}
              <span className="mono" style={{ fontWeight: 700 }}>
                {formatNum(activePoint.value, primary.unit)} {primary.unit}
              </span>
              {prevPoint && (
                <span
                  className="mono"
                  style={{
                    marginLeft: 6,
                    fontSize: 12,
                    color:
                      activeDelta > 0
                        ? 'var(--season-summer)'
                        : activeDelta < 0
                          ? 'var(--accent-primary)'
                          : 'var(--ink-muted)',
                  }}
                >
                  ({activeDelta > 0 ? `+${activeDelta}` : activeDelta} so với {prevPoint.period})
                </span>
              )}
            </span>

            {secondary && activeSecVal !== null && (
              <span>
                <span
                  style={{
                    display: 'inline-block',
                    width: 9,
                    height: 9,
                    borderRadius: '50%',
                    background: '#b45309',
                    marginRight: 6,
                  }}
                />
                <strong>{secondary.name}:</strong>{' '}
                <span className="mono" style={{ fontWeight: 700 }}>
                  {formatNum(activeSecVal, secondary.unit)} {secondary.unit}
                </span>
              </span>
            )}
          </div>

          <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
            Di chuột lên các kỳ để soi số liệu lịch sử
          </span>
        </div>
      )}

      {/* Main SVG Plot */}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        style={{
          display: 'block',
          maxHeight: 295,
          background: '#ffffff',
          borderRadius: 8,
          border: '1px solid var(--border-subtle)',
        }}
        role="img"
        aria-label={`Biểu đồ xu hướng lịch sử ${primary.name}`}
        onMouseLeave={() => setHoverIdx(null)}
      >
        {/* Horizontal grid & Left Y-Axis ticks */}
        {yTicks1.map((tick, idx) => {
          const y = toY1(tick);
          return (
            <g key={idx}>
              <line
                x1={padL}
                y1={y}
                x2={W - padR}
                y2={y}
                stroke="#edf2f7"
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
                {formatNum(Number(tick.toFixed(1)), primary.unit)}
              </text>
            </g>
          );
        })}

        {/* Right Y-Axis ticks when comparing secondary indicator */}
        {secondary &&
          yTicks2.map((tick, idx) => {
            const y = toY2(tick);
            return (
              <text
                key={idx}
                x={W - padR + 8}
                y={y + 4}
                textAnchor="start"
                fontSize="10.5"
                fill="#b45309"
                fontFamily="JetBrains Mono, monospace"
              >
                {formatNum(Number(tick.toFixed(1)), secondary.unit)}
              </text>
            );
          })}

        {/* Threshold Bands & Reference Lines */}
        {visibleThresholds.map((th) => {
          const color = toneColor(th.tone);
          if (th.min !== undefined && th.max !== undefined) {
            const yTop = Math.max(padT, toY1(th.max));
            const yBot = Math.min(padT + plotH, toY1(th.min));
            if (yBot <= yTop) return null;
            return (
              <g key={th.label}>
                <rect
                  x={padL}
                  y={yTop}
                  width={plotW}
                  height={yBot - yTop}
                  fill={color}
                  fillOpacity="0.09"
                />
                <text
                  x={padL + 6}
                  y={yTop + 12}
                  fontSize="10"
                  fontWeight="600"
                  fill={color}
                >
                  {th.label}
                </text>
              </g>
            );
          }
          if (th.line !== undefined) {
            const y = toY1(th.line);
            if (y < padT || y > padT + plotH) return null;
            return (
              <g key={th.label}>
                <line
                  x1={padL}
                  y1={y}
                  x2={W - padR}
                  y2={y}
                  stroke={color}
                  strokeWidth="1.3"
                  strokeDasharray="5 4"
                />
                <text
                  x={W - padR - 4}
                  y={y - 5}
                  textAnchor="end"
                  fontSize="10"
                  fontWeight="600"
                  fill={color}
                >
                  {th.label}
                </text>
              </g>
            );
          }
          return null;
        })}

        {/* Axes lines */}
        <line
          x1={padL}
          y1={padT}
          x2={padL}
          y2={padT + plotH}
          stroke="#c2cdd8"
          strokeWidth="1"
        />
        <line
          x1={padL}
          y1={padT + plotH}
          x2={W - padR}
          y2={padT + plotH}
          stroke="#c2cdd8"
          strokeWidth="1"
        />

        {/* Area fill under primary */}
        {primaryArea && (
          <path d={primaryArea} fill="#145374" fillOpacity="0.07" />
        )}

        {/* Secondary line */}
        {secondaryPath && (
          <path
            d={secondaryPath}
            fill="none"
            stroke="#b45309"
            strokeWidth="2.1"
            strokeDasharray="6 3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Primary line */}
        {primaryPath && (
          <path
            d={primaryPath}
            fill="none"
            stroke="#145374"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Active vertical crosshair */}
        {activePoint && (
          <line
            x1={toX(activeIdx)}
            y1={padT}
            x2={toX(activeIdx)}
            y2={padT + plotH}
            stroke="#94a3b8"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
        )}

        {/* Data points & interactive hover columns */}
        {points.map((p, i) => {
          const x = toX(i);
          const y1 = toY1(p.value);
          const secVal = alignedSecondary ? alignedSecondary[i] : null;
          const isCurrent = i === activeIdx;
          const colW = plotW / Math.max(1, points.length - 1);

          return (
            <g key={`${p.period}-${i}`}>
              {/* X-axis label */}
              <text
                x={x}
                y={H - 12}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight={isCurrent ? '700' : '400'}
                fill={isCurrent ? '#0f1e2e' : '#6e7f91'}
                fontFamily="JetBrains Mono, monospace"
              >
                {p.period}
              </text>

              {/* Secondary dot */}
              {secVal !== null && (
                <circle
                  cx={x}
                  cy={toY2(secVal)}
                  r={isCurrent ? 4.8 : 3}
                  fill="#b45309"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              )}

              {/* Primary dot */}
              <circle
                cx={x}
                cy={y1}
                r={isCurrent ? 5.2 : 3.4}
                fill="#145374"
                stroke="#ffffff"
                strokeWidth="1.6"
              />

              {/* Invisible wide hit-zone for effortless hovering/tapping */}
              <rect
                x={x - colW / 2}
                y={padT}
                width={colW}
                height={plotH + padB}
                fill="transparent"
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoverIdx(i)}
                onClick={() => setHoverIdx(i)}
              />
            </g>
          );
        })}
      </svg>

      {/* Threshold Legend for out-of-range thresholds (e.g. Public Debt 60% ceiling) */}
      {(primary.thresholds?.length ?? 0) > 0 && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 10,
            marginTop: 8,
            fontSize: 12,
            color: 'var(--ink-secondary)',
          }}
        >
          {primary.thresholds!.map((th) => (
            <span
              key={th.label}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
            >
              <span
                style={{
                  width: 10,
                  height: 3,
                  borderRadius: 2,
                  background: toneColor(th.tone),
                  display: 'inline-block',
                }}
              />
              {th.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
