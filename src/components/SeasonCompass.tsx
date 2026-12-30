import { SEASON_PROFILES } from '../engine/scoringEngine';
import type { EconomicSeason } from '../types/macro';

interface SeasonCompassProps {
  activeSeason: EconomicSeason;
  overrideValue: EconomicSeason | 'auto';
  onSelectOverride?: (value: EconomicSeason | 'auto') => void;
}

const SEASON_ORDER: EconomicSeason[] = [
  'spring',
  'summer',
  'autumn',
  'winter',
  'stagflation',
];

export function SeasonCompass({
  activeSeason,
  overrideValue,
  onSelectOverride,
}: SeasonCompassProps) {
  const profile = SEASON_PROFILES[activeSeason];

  return (
    <div className="panel">
      <div className="panel-header" style={{ marginBottom: 10 }}>
        <div>
          <h3 className="panel-title">La bàn Thời tiết Kinh tế (4 Mùa + Đình lạm)</h3>
          <p className="panel-subtitle" style={{ fontSize: 12.2 }}>
            {overrideValue === 'auto'
              ? 'Đang tự chẩn đoán theo tín hiệu Bước A–C (bấm chọn mùa nếu muốn chốt tay)'
              : 'Đang dùng chế độ chốt tay (bấm Tự động để tính lại theo checklist)'}
          </p>
        </div>
        {onSelectOverride && overrideValue !== 'auto' && (
          <button
            type="button"
            className="btn btn-sm btn-ghost"
            onClick={() => onSelectOverride('auto')}
          >
            Tự động
          </button>
        )}
      </div>

      <div className="compass-grid" role="group" aria-label="Chọn mùa kinh tế">
        {SEASON_ORDER.map((seasonId) => {
          const item = SEASON_PROFILES[seasonId];
          const isActive = activeSeason === seasonId;
          return (
            <button
              key={seasonId}
              type="button"
              className={`compass-cell ${isActive ? `active-${seasonId}` : ''}`}
              onClick={() =>
                onSelectOverride?.(overrideValue === seasonId ? 'auto' : seasonId)
              }
            >
              {item.shortLabel}
            </button>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 12,
          paddingTop: 12,
          borderTop: '1px solid var(--border-subtle)',
          display: 'grid',
          gap: 6,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <strong style={{ fontSize: 14 }}>{profile.label}</strong>
          <span className={`pill pill-${activeSeason}`}>{profile.posture}</span>
        </div>
        <div style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>
          {profile.equilibriumNote}. {profile.summary}
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 14,
            fontSize: 12.5,
            marginTop: 4,
            color: 'var(--ink-primary)',
          }}
        >
          <span>
            <strong>Tỷ trọng gợi ý:</strong> {profile.defaultEquityRange}
          </span>
          <span>
            <strong>Kỷ luật Margin:</strong> {profile.defaultMarginRule}
          </span>
        </div>
      </div>
    </div>
  );
}
