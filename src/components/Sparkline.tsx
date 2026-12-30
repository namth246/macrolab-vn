import type { HistoricalPoint } from '../types/macro';

interface SparklineProps {
  points: HistoricalPoint[];
  width?: number;
  height?: number;
  stroke?: string;
  referenceLine?: number;
  ariaLabel?: string;
}

export function Sparkline({
  points,
  width = 112,
  height = 32,
  stroke = '#145374',
  referenceLine,
  ariaLabel = 'Biểu đồ xu hướng mini',
}: SparklineProps) {
  if (points.length < 2) {
    return null;
  }

  const values = points.map((p) => p.value);
  const allVals =
    referenceLine !== undefined ? [...values, referenceLine] : values;
  const rawMin = Math.min(...allVals);
  const rawMax = Math.max(...allVals);
  const span = rawMax - rawMin || 1;
  const pad = span * 0.14;
  const min = rawMin - pad;
  const max = rawMax + pad;

  const padX = 4;
  const padY = 4;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const toX = (idx: number) =>
    padX + (idx / Math.max(1, points.length - 1)) * innerW;
  const toY = (val: number) =>
    padY + innerH - ((val - min) / (max - min)) * innerH;

  const coords = points.map((p, i) => ({
    x: toX(i),
    y: toY(p.value),
  }));

  const linePath = coords
    .map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x.toFixed(1)},${c.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${(
    height - padY
  ).toFixed(1)} L${coords[0].x.toFixed(1)},${(height - padY).toFixed(1)} Z`;

  const lastCoord = coords[coords.length - 1];
  const refY = referenceLine !== undefined ? toY(referenceLine) : null;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={ariaLabel}
      style={{ display: 'block', overflow: 'visible' }}
    >
      {refY !== null && (
        <line
          x1={padX}
          y1={refY}
          x2={width - padX}
          y2={refY}
          stroke="#94a3b8"
          strokeWidth="1"
          strokeDasharray="2 2"
        />
      )}
      <path d={areaPath} fill={stroke} fillOpacity="0.1" />
      <path
        d={linePath}
        fill="none"
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={lastCoord.x} cy={lastCoord.y} r="2.8" fill={stroke} />
    </svg>
  );
}
