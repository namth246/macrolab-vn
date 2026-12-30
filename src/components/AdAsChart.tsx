import type { MacroShiftState } from '../types/macro';

interface AdAsChartProps {
  shifts: MacroShiftState;
  onChangeShifts?: (next: MacroShiftState) => void;
  compact?: boolean;
}

export function AdAsChart({
  shifts,
  onChangeShifts,
  compact = false,
}: AdAsChartProps) {
  // Coordinate space: viewBox 0 0 380 250
  // Axes: origin at (46, 210), P-axis top at (46, 22), Y-axis right at (358, 210)
  const baseLrasX = 198;
  const shiftedLrasX = baseLrasX + shifts.lrasShift * 34;

  // Baseline equilibrium E0 at (198, 118)
  const e0x = 198;
  const e0y = 118;

  // AD slopes downward (dx = +100 -> dy = +74), SRAS slopes upward (dx = +100 -> dy = -74)
  // Shifting AD right (+1) moves AD line by +38px along x; shifting SRAS left (-1) moves SRAS line left by -38px
  const adDx = shifts.adShift * 38;
  const srasDx = shifts.srasShift * 38;

  // Intersection of AD1 (passes through (e0x + adDx, e0y) with slope +0.74)
  // and SRAS1 (passes through (e0x + srasDx, e0y) with slope -0.74)
  const e1x = e0x + (adDx + srasDx) / 2;
  const e1y = e0y + 0.74 * ((srasDx - adDx) / 2);

  const hasShift =
    shifts.adShift !== 0 || shifts.srasShift !== 0 || shifts.lrasShift !== 0;

  const yDelta = e1x - e0x;
  const pDelta = e0y - e1y; // positive means higher Price level P

  let verdictText = 'Điểm cân bằng E₀ nằm tại sản lượng tiềm năng (Y ≈ LRAS).';
  if (hasShift) {
    const yStr =
      yDelta > 3
        ? 'Sản lượng Y tăng'
        : yDelta < -3
          ? 'Sản lượng Y giảm'
          : 'Sản lượng Y ít đổi';
    const pStr =
      pDelta > 3
        ? 'Mức giá P tăng (áp lực lạm phát)'
        : pDelta < -3
          ? 'Mức giá P giảm (hạ nhiệt giá)'
          : 'Mức giá P ổn định';
    const gapStr =
      e1x > shiftedLrasX + 6
        ? 'Y > LRAS (rủi ro quá nóng)'
        : e1x < shiftedLrasX - 6
          ? 'Y < LRAS (dưới tiềm năng)'
          : 'Y tiến sát LRAS';
    verdictText = `${yStr} | ${pStr} | ${gapStr}`;
  }

  const setShift = (key: keyof MacroShiftState, val: -1 | 0 | 1) => {
    if (!onChangeShifts) return;
    onChangeShifts({ ...shifts, [key]: val });
  };

  return (
    <div className="adas-card">
      <div className="panel-header" style={{ marginBottom: 8 }}>
        <div>
          <h3 className="panel-title">Mô hình Tổng cầu – Tổng cung (AD–SRAS–LRAS)</h3>
          <p className="panel-subtitle" style={{ fontSize: 12.2 }}>
            {verdictText}
          </p>
        </div>
        {hasShift && onChangeShifts && (
          <button
            type="button"
            className="btn btn-sm btn-ghost"
            onClick={() =>
              onChangeShifts({ adShift: 0, srasShift: 0, lrasShift: 0 })
            }
          >
            Đặt lại
          </button>
        )}
      </div>

      <svg
        viewBox="0 0 380 248"
        width="100%"
        style={{
          maxHeight: compact ? 205 : 240,
          display: 'block',
          background: '#fafcfd',
          borderRadius: 6,
          border: '1px solid #e6ecf2',
        }}
        role="img"
        aria-label="Biểu đồ tương tác Tổng cầu AD, Tổng cung ngắn hạn SRAS và dài hạn LRAS"
      >
        {/* Subtle grid */}
        <line x1="46" y1="68" x2="352" y2="68" stroke="#eef2f6" strokeWidth="1" />
        <line x1="46" y1="118" x2="352" y2="118" stroke="#eef2f6" strokeWidth="1" />
        <line x1="46" y1="168" x2="352" y2="168" stroke="#eef2f6" strokeWidth="1" />

        {/* Axes */}
        <line x1="46" y1="210" x2="46" y2="20" stroke="#4e6074" strokeWidth="1.6" />
        <line x1="46" y1="210" x2="358" y2="210" stroke="#4e6074" strokeWidth="1.6" />
        <polygon points="46,16 42,24 50,24" fill="#4e6074" />
        <polygon points="362,210 354,206 354,214" fill="#4e6074" />

        {/* Axis labels */}
        <text x="14" y="28" fontSize="11" fontWeight="600" fill="#0f1e2e">
          Giá (P)
        </text>
        <text x="278" y="232" fontSize="11" fontWeight="600" fill="#0f1e2e">
          Sản lượng (Y)
        </text>

        {/* Baseline LRAS */}
        <line
          x1={baseLrasX}
          y1="26"
          x2={baseLrasX}
          y2="210"
          stroke="#94a3b8"
          strokeWidth="1.6"
          strokeDasharray="4 4"
        />
        <text
          x={baseLrasX - 15}
          y="22"
          fontSize="10.5"
          fontWeight="600"
          fill="#64748b"
        >
          LRAS₀
        </text>

        {/* Shifted LRAS */}
        {shifts.lrasShift !== 0 && (
          <>
            <line
              x1={shiftedLrasX}
              y1="26"
              x2={shiftedLrasX}
              y2="210"
              stroke="#145374"
              strokeWidth="2.2"
              style={{ transition: 'all 220ms ease' }}
            />
            <text
              x={shiftedLrasX - 15}
              y="36"
              fontSize="10.5"
              fontWeight="700"
              fill="#145374"
            >
              LRAS₁
            </text>
          </>
        )}

        {/* Baseline SRAS0 */}
        <line
          x1={e0x - 95}
          y1={e0y + 70}
          x2={e0x + 95}
          y2={e0y - 70}
          stroke={shifts.srasShift === 0 ? '#b45309' : '#d6b692'}
          strokeWidth={shifts.srasShift === 0 ? 2.1 : 1.4}
          strokeDasharray={shifts.srasShift === 0 ? undefined : '4 3'}
        />
        <text
          x={e0x + 98}
          y={e0y - 68}
          fontSize="10.5"
          fontWeight="600"
          fill={shifts.srasShift === 0 ? '#b45309' : '#a88c6d'}
        >
          SRAS₀
        </text>

        {/* Shifted SRAS1 */}
        {shifts.srasShift !== 0 && (
          <>
            <line
              x1={e0x + srasDx - 95}
              y1={e0y + 70}
              x2={e0x + srasDx + 95}
              y2={e0y - 70}
              stroke="#b91c1c"
              strokeWidth="2.4"
              style={{ transition: 'all 220ms ease' }}
            />
            <text
              x={Math.min(335, e0x + srasDx + 72)}
              y={e0y - 76}
              fontSize="11"
              fontWeight="700"
              fill="#b91c1c"
            >
              SRAS₁
            </text>
          </>
        )}

        {/* Baseline AD0 */}
        <line
          x1={e0x - 95}
          y1={e0y - 70}
          x2={e0x + 95}
          y2={e0y + 70}
          stroke={shifts.adShift === 0 ? '#145374' : '#9bb7c7'}
          strokeWidth={shifts.adShift === 0 ? 2.1 : 1.4}
          strokeDasharray={shifts.adShift === 0 ? undefined : '4 3'}
        />
        <text
          x={e0x + 98}
          y={e0y + 74}
          fontSize="10.5"
          fontWeight="600"
          fill={shifts.adShift === 0 ? '#145374' : '#7b99ab'}
        >
          AD₀
        </text>

        {/* Shifted AD1 */}
        {shifts.adShift !== 0 && (
          <>
            <line
              x1={e0x + adDx - 95}
              y1={e0y - 70}
              x2={e0x + adDx + 95}
              y2={e0y + 70}
              stroke="#16794f"
              strokeWidth="2.4"
              style={{ transition: 'all 220ms ease' }}
            />
            <text
              x={Math.min(340, e0x + adDx + 76)}
              y={e0y + 84}
              fontSize="11"
              fontWeight="700"
              fill="#16794f"
            >
              AD₁
            </text>
          </>
        )}

        {/* Equilibrium E0 */}
        <circle
          cx={e0x}
          cy={e0y}
          r={hasShift ? 4 : 5.5}
          fill={hasShift ? '#94a3b8' : '#0f1e2e'}
        />
        <text
          x={e0x + 8}
          y={e0y + 4}
          fontSize="11"
          fontWeight="700"
          fill={hasShift ? '#64748b' : '#0f1e2e'}
        >
          E₀
        </text>

        {/* Shifted Equilibrium E1 & projection lines */}
        {(shifts.adShift !== 0 || shifts.srasShift !== 0) && (
          <>
            <line
              x1="46"
              y1={e1y}
              x2={e1x}
              y2={e1y}
              stroke="#0f1e2e"
              strokeWidth="1"
              strokeDasharray="2 3"
            />
            <line
              x1={e1x}
              y1={e1y}
              x2={e1x}
              y2="210"
              stroke="#0f1e2e"
              strokeWidth="1"
              strokeDasharray="2 3"
            />
            <circle cx={e1x} cy={e1y} r="5.5" fill="#0f1e2e" />
            <text
              x={e1x + 8}
              y={e1y - 6}
              fontSize="11.5"
              fontWeight="700"
              fill="#0f1e2e"
            >
              E₁
            </text>
            <text x="20" y={e1y + 4} fontSize="10" fontWeight="600" fill="#0f1e2e">
              P₁
            </text>
            <text x={e1x - 5} y="224" fontSize="10" fontWeight="600" fill="#0f1e2e">
              Y₁
            </text>
          </>
        )}
      </svg>

      {onChangeShifts && (
        <div className="adas-controls">
          <div className="shift-control">
            <div className="shift-control-label">
              <span>Tổng cầu (AD)</span>
            </div>
            <div className="shift-seg">
              <button
                type="button"
                className={shifts.adShift === -1 ? 'active' : ''}
                onClick={() => setShift('adShift', -1)}
              >
                Trái
              </button>
              <button
                type="button"
                className={shifts.adShift === 0 ? 'active' : ''}
                onClick={() => setShift('adShift', 0)}
              >
                Gốc
              </button>
              <button
                type="button"
                className={shifts.adShift === 1 ? 'active' : ''}
                onClick={() => setShift('adShift', 1)}
              >
                Phải
              </button>
            </div>
          </div>

          <div className="shift-control">
            <div className="shift-control-label">
              <span>Tổng cung (SRAS)</span>
            </div>
            <div className="shift-seg">
              <button
                type="button"
                className={shifts.srasShift === -1 ? 'active' : ''}
                onClick={() => setShift('srasShift', -1)}
              >
                Trái
              </button>
              <button
                type="button"
                className={shifts.srasShift === 0 ? 'active' : ''}
                onClick={() => setShift('srasShift', 0)}
              >
                Gốc
              </button>
              <button
                type="button"
                className={shifts.srasShift === 1 ? 'active' : ''}
                onClick={() => setShift('srasShift', 1)}
              >
                Phải
              </button>
            </div>
          </div>

          <div className="shift-control">
            <div className="shift-control-label">
              <span>Dài hạn (LRAS)</span>
            </div>
            <div className="shift-seg">
              <button
                type="button"
                className={shifts.lrasShift === -1 ? 'active' : ''}
                onClick={() => setShift('lrasShift', -1)}
              >
                Thu hẹp
              </button>
              <button
                type="button"
                className={shifts.lrasShift === 0 ? 'active' : ''}
                onClick={() => setShift('lrasShift', 0)}
              >
                Gốc
              </button>
              <button
                type="button"
                className={shifts.lrasShift === 1 ? 'active' : ''}
                onClick={() => setShift('lrasShift', 1)}
              >
                Mở rộng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
