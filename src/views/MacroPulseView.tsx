import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ClipboardCheck,
  FileSpreadsheet,
  LineChart,
  Plus,
  RefreshCw,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { DataUpdateModal } from '../components/DataUpdateModal';
import {
  MacroTrendChart,
  type ChartSeriesSpec,
} from '../components/MacroTrendChart';
import { Sparkline } from '../components/Sparkline';
import { INITIAL_MACRO_INDICATORS } from '../data/macroIndicators';
import { PRESET_SCENARIOS } from '../data/scenarios';
import { calcRealInterestRate } from '../engine/calculators';
import { syncAllLiveSources } from '../engine/liveDataSync';
import {
  analyzeSeriesTrend,
  buildRealRateHistory,
  diagnoseMacroPulseSeason,
  evaluateRegulatorKpis,
  SEASON_PROFILES,
} from '../engine/scoringEngine';
import type {
  HistoricalPoint,
  MacroIndicator,
  PresetScenario,
} from '../types/macro';

interface MacroPulseViewProps {
  indicators: MacroIndicator[];
  onChangeIndicators: (next: MacroIndicator[]) => void;
  savedSheetUrl: string;
  onSaveSheetUrl: (url: string) => void;
  onLaunchQuarterlyDraft: () => void;
  onLoadScenario: (scenario: PresetScenario) => void;
  onNotify: (msg: string) => void;
}

const REAL_RATE_SERIES_ID = '__vn_real_rate__';

const COMPARE_PRESETS: {
  label: string;
  primaryId: string;
  secondaryId: string;
}[] = [
  {
    label: 'LS Điều hành vs. CPI VN',
    primaryId: 'vn-policy-rate',
    secondaryId: 'vn-cpi',
  },
  {
    label: 'GDP thực vs. PMI VN',
    primaryId: 'vn-gdp',
    secondaryId: 'vn-pmi',
  },
  {
    label: 'Fed Funds vs. USD/VND',
    primaryId: 'us-fed-rate',
    secondaryId: 'vn-usdvnd',
  },
  {
    label: 'Nợ xấu NPL vs. Dự trữ FX',
    primaryId: 'vn-bank-npl',
    secondaryId: 'vn-fx-months',
  },
];

function computeIndicatorStatus(
  id: string,
  val: number,
  fallback: MacroIndicator['status']
): MacroIndicator['status'] {
  if (id === 'vn-cpi') {
    return val >= 4.5 ? 'alert' : val >= 3.8 ? 'watch' : 'safe';
  }
  if (id === 'vn-pmi') {
    return val < 48.5 ? 'alert' : val < 50 ? 'watch' : 'safe';
  }
  if (id === 'vn-fx-months') {
    return val < 3 ? 'alert' : val < 3.5 ? 'watch' : 'safe';
  }
  if (id === 'vn-bank-npl') {
    return val >= 3 ? 'alert' : val >= 2.3 ? 'watch' : 'safe';
  }
  if (id === 'vn-gdp') {
    return val < 4.5 ? 'alert' : val > 8.5 || val < 5.8 ? 'watch' : 'safe';
  }
  if (id === 'us-cpi') {
    return val >= 3.5 ? 'alert' : val >= 2.6 ? 'watch' : 'safe';
  }
  return fallback;
}

export function MacroPulseView({
  indicators,
  onChangeIndicators,
  savedSheetUrl,
  onSaveSheetUrl,
  onLaunchQuarterlyDraft,
  onLoadScenario,
  onNotify,
}: MacroPulseViewProps) {
  const [syncing, setSyncing] = useState(false);
  const [chartModalOpen, setChartModalOpen] = useState(false);
  const [dataModalOpen, setDataModalOpen] = useState(false);
  const [primaryId, setPrimaryId] = useState<string>('vn-gdp');
  const [secondaryId, setSecondaryId] = useState<string>('vn-pmi');
  const [timeframe, setTimeframe] = useState<'quarterly' | 'annual'>('quarterly');
  const [showHistoryEditor, setShowHistoryEditor] = useState(false);
  const [newPeriodLabel, setNewPeriodLabel] = useState('Q3/25');
  const [newPeriodValue, setNewPeriodValue] = useState('');

  // Close chart pop-up with Escape key
  useEffect(() => {
    if (!chartModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setChartModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [chartModalOpen]);

  const pulse = useMemo(
    () => diagnoseMacroPulseSeason(indicators),
    [indicators]
  );
  const regulatorKpis = useMemo(
    () => evaluateRegulatorKpis(indicators),
    [indicators]
  );
  const seasonProfile = SEASON_PROFILES[pulse.season];

  const vnIndicators = indicators.filter((i) => i.region === 'VN');
  const usIndicators = indicators.filter((i) => i.region === 'US');

  const vnRate =
    indicators.find((i) => i.id === 'vn-policy-rate')?.value ?? 4.5;
  const vnCpi = indicators.find((i) => i.id === 'vn-cpi')?.value ?? 3.31;
  const realRate = calcRealInterestRate(vnRate, vnCpi);
  const realRateHistory = useMemo(
    () => buildRealRateHistory(indicators),
    [indicators]
  );
  const realRateTrend = useMemo(
    () => analyzeSeriesTrend(realRateHistory),
    [realRateHistory]
  );

  const debtInd = indicators.find((i) => i.id === 'vn-public-debt');
  const fxInd = indicators.find((i) => i.id === 'vn-fx-months');
  const nplInd = indicators.find((i) => i.id === 'vn-bank-npl');

  const selectedPrimaryIndicator = indicators.find((i) => i.id === primaryId);
  const canUseAnnual = Boolean(
    selectedPrimaryIndicator?.annualHistory &&
      selectedPrimaryIndicator.annualHistory.length >= 2
  );
  const effectiveTimeframe =
    timeframe === 'annual' && canUseAnnual ? 'annual' : 'quarterly';

  const buildSeriesSpec = (
    id: string,
    mode: 'quarterly' | 'annual'
  ): ChartSeriesSpec | null => {
    if (!id) return null;
    if (id === REAL_RATE_SERIES_ID) {
      return {
        id: REAL_RATE_SERIES_ID,
        name: 'Lãi suất thực VN (LS - CPI)',
        unit: '%/năm',
        points: realRateHistory,
        thresholds: [
          {
            label: 'Mốc Lãi suất thực = 0% (âm -> tìm đến Vàng)',
            line: 0,
            tone: 'alert',
          },
        ],
      };
    }
    const ind = indicators.find((i) => i.id === id);
    if (!ind) return null;
    const pts =
      mode === 'annual' && ind.annualHistory && ind.annualHistory.length >= 2
        ? ind.annualHistory
        : ind.history;
    return {
      id: ind.id,
      name: ind.name,
      unit: ind.unit,
      points: pts,
      thresholds: ind.thresholds,
    };
  };

  const primarySeries =
    buildSeriesSpec(primaryId, effectiveTimeframe) ??
    buildSeriesSpec('vn-gdp', 'quarterly')!;
  const secondarySeries =
    secondaryId && secondaryId !== primaryId
      ? buildSeriesSpec(secondaryId, effectiveTimeframe)
      : null;

  const openChartModal = (id: string, compareWith = '') => {
    setPrimaryId(id);
    setSecondaryId(compareWith);
    if (id === REAL_RATE_SERIES_ID) {
      setTimeframe('quarterly');
      setShowHistoryEditor(false);
    }
    setChartModalOpen(true);
  };

  const updateIndicatorHistory = (
    id: string,
    updater: (history: HistoricalPoint[]) => HistoricalPoint[],
    periodNote?: string
  ) => {
    const next = indicators.map((item) => {
      if (item.id !== id) return item;
      const updatedHist = updater(item.history);
      if (updatedHist.length === 0) return item;
      const latest = updatedHist[updatedHist.length - 1];
      const prev =
        updatedHist.length >= 2
          ? updatedHist[updatedHist.length - 2].value
          : latest.value;
      return {
        ...item,
        history: updatedHist,
        value: latest.value,
        previousValue: prev,
        period: periodNote ?? `${latest.period} (Cập nhật)`,
        status: computeIndicatorStatus(id, latest.value, item.status),
      };
    });
    onChangeIndicators(next);
  };

  const handleUpdateLatestValue = (id: string, raw: string) => {
    const num = Number(raw);
    if (!Number.isFinite(num)) return;
    updateIndicatorHistory(
      id,
      (hist) =>
        hist.map((pt, idx) =>
          idx === hist.length - 1 ? { ...pt, value: num } : pt
        ),
      'Cập nhật thủ công'
    );
  };

  const handleEditHistoryPoint = (idx: number, rawVal: string) => {
    if (!selectedPrimaryIndicator) return;
    const num = Number(rawVal);
    if (!Number.isFinite(num)) return;
    updateIndicatorHistory(selectedPrimaryIndicator.id, (hist) =>
      hist.map((pt, i) => (i === idx ? { ...pt, value: num } : pt))
    );
  };

  const handleDeleteHistoryPoint = (idx: number) => {
    if (
      !selectedPrimaryIndicator ||
      selectedPrimaryIndicator.history.length <= 2
    ) {
      onNotify('Cần giữ tối thiểu 2 kỳ lịch sử để vẽ xu hướng.');
      return;
    }
    updateIndicatorHistory(selectedPrimaryIndicator.id, (hist) =>
      hist.filter((_, i) => i !== idx)
    );
    onNotify('Đã xóa điểm lịch sử đã chọn.');
  };

  const handleAddHistoryPoint = () => {
    if (!selectedPrimaryIndicator) return;
    const label = newPeriodLabel.trim();
    const val = Number(newPeriodValue);
    if (!label || !Number.isFinite(val) || newPeriodValue.trim() === '') {
      onNotify('Hãy nhập tên kỳ (vd: Q3/25) và giá trị số hợp lệ.');
      return;
    }
    updateIndicatorHistory(
      selectedPrimaryIndicator.id,
      (hist) => [...hist, { period: label, value: val }],
      `${label} (Thêm mới)`
    );
    setNewPeriodValue('');
    onNotify(
      `Đã thêm kỳ ${label} (${val} ${selectedPrimaryIndicator.unit}) vào chuỗi ${selectedPrimaryIndicator.shortName}.`
    );
  };

  const handleSyncLiveSources = async () => {
    setSyncing(true);
    try {
      const report = await syncAllLiveSources(indicators);
      onChangeIndicators(report.updatedIndicators);
      onNotify(report.summaryText);
    } finally {
      setSyncing(false);
    }
  };

  const renderStatusPill = (status: MacroIndicator['status']) => {
    if (status === 'safe')
      return <span className="pill pill-spring">Vùng an toàn</span>;
    if (status === 'watch')
      return <span className="pill pill-summer">Theo dõi sát</span>;
    return <span className="pill pill-stagflation">Cảnh báo</span>;
  };

  const strokeForStatus = (status: MacroIndicator['status']) => {
    if (status === 'safe') return '#16794f';
    if (status === 'watch') return '#b45309';
    return '#b91c1c';
  };

  const renderTable = (rows: MacroIndicator[]) => (
    <div style={{ overflowX: 'auto' }}>
      <table className="indicator-table">
        <thead>
          <tr>
            <th>Chỉ số</th>
            <th style={{ width: 132 }}>Giá trị hiện tại</th>
            <th style={{ width: 84 }}>Kỳ trước</th>
            <th style={{ width: 160 }}>Xu hướng lịch sử</th>
            <th style={{ width: 108 }}>Trạng thái</th>
            <th>Ngưỡng chuẩn & hàm ý</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((ind) => {
            const diff = Number((ind.value - ind.previousValue).toFixed(2));
            const trend = analyzeSeriesTrend(ind.history);
            const firstPeriod = ind.history[0]?.period ?? '';
            const lastPeriod = ind.history[ind.history.length - 1]?.period ?? '';
            const refLine = ind.thresholds?.find((t) => t.line !== undefined)?.line;

            return (
              <tr key={ind.id}>
                <td>
                  <div style={{ fontWeight: 600 }}>{ind.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                    {ind.period} ({ind.source})
                  </div>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <input
                      type="number"
                      step="0.1"
                      aria-label={ind.name}
                      className="inline-num-input"
                      value={ind.value}
                      onChange={(e) =>
                        handleUpdateLatestValue(ind.id, e.target.value)
                      }
                    />
                    <span style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>
                      {ind.unit}
                    </span>
                  </div>
                </td>
                <td className="mono" style={{ fontSize: 12.5 }}>
                  <div>{ind.previousValue}</div>
                  <div
                    style={{
                      fontSize: 11.5,
                      color:
                        diff > 0
                          ? 'var(--season-summer)'
                          : diff < 0
                            ? 'var(--accent-primary)'
                            : 'var(--ink-muted)',
                    }}
                  >
                    {diff > 0 ? `+${diff}` : diff}
                  </div>
                </td>
                <td>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{
                      border: 'none',
                      padding: 0,
                      textAlign: 'left',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 2,
                    }}
                    title={`Bấm để mở Pop-up biểu đồ ${ind.name}`}
                    onClick={() => openChartModal(ind.id)}
                  >
                    <Sparkline
                      points={ind.history}
                      width={120}
                      height={28}
                      stroke={strokeForStatus(ind.status)}
                      referenceLine={refLine}
                      ariaLabel={`Xu hướng ${ind.name}`}
                    />
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        width: 120,
                        fontSize: 11,
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      <span>{trend.shortLabel}</span>
                      <span className="mono" style={{ color: 'var(--ink-muted)' }}>
                        {firstPeriod}–{lastPeriod}
                      </span>
                    </div>
                  </button>
                </td>
                <td>{renderStatusPill(ind.status)}</td>
                <td style={{ fontSize: 12.8, color: 'var(--ink-secondary)' }}>
                  <div>{ind.thresholdNote}</div>
                  <button
                    type="button"
                    className="btn btn-sm btn-ghost"
                    style={{
                      padding: '2px 0',
                      marginTop: 3,
                      color: 'var(--accent-primary)',
                    }}
                    onClick={() => openChartModal(ind.id)}
                  >
                    <LineChart size={13} />
                    <span>Mở biểu đồ & lịch sử</span>
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  return (
    <div>
      <header className="page-header">
        <div>
          <h2 className="page-title">Tổng quan & Bản đồ Thời tiết Vĩ mô</h2>
          <p className="page-desc">
            Dữ liệu chuẩn hóa tới cuối 2026 (Q1/24–T12/26). Đồng bộ trực tuyến 4 chỉ số Mỹ
            (FRED), USD/VND hằng ngày, World Bank đa năm hoặc nhập kỳ mới / Google Sheet VN.
          </p>
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="btn"
            onClick={handleSyncLiveSources}
            disabled={syncing}
            title="Kéo tự động 4 chỉ số Mỹ từ FRED, tỷ giá USD/VND hôm nay và chuỗi nhiều năm World Bank"
          >
            <RefreshCw size={15} />
            <span>
              {syncing ? 'Đang đồng bộ...' : 'Đồng bộ trực tuyến (FRED · FX · WB)'}
            </span>
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => setDataModalOpen(true)}
          >
            <FileSpreadsheet size={15} />
            <span>Cập nhật số liệu VN</span>
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => openChartModal(primaryId, secondaryId)}
          >
            <LineChart size={15} />
            <span>Biểu đồ so sánh</span>
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              onChangeIndicators(INITIAL_MACRO_INDICATORS);
              onNotify('Đã khôi phục bộ chỉ số thực tế chuẩn hóa đến cuối năm 2026.');
            }}
          >
            <RotateCcw size={15} />
            <span>Khôi phục 2026</span>
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={onLaunchQuarterlyDraft}
          >
            <ClipboardCheck size={15} />
            <span>Thực hành A–Z</span>
          </button>
        </div>
      </header>

      {/* HERO BANNER: Multi-period Season Diagnosis + 4 Sparkline KPI Cards */}
      <section className="pulse-banner" data-season={pulse.season}>
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              flexWrap: 'wrap',
              marginBottom: 8,
            }}
          >
            <span className={`pill pill-${pulse.season}`}>
              Chẩn đoán tự động: {seasonProfile.shortLabel}
            </span>
            <span className="pill pill-neutral">{seasonProfile.posture}</span>
          </div>
          <h3 style={{ margin: '0 0 6px', fontSize: 19 }}>
            {seasonProfile.label}
          </h3>
          <p style={{ margin: '0 0 6px', color: 'var(--ink-secondary)', fontSize: 13.5 }}>
            {pulse.rationale}
          </p>
          <div
            style={{
              fontSize: 12.8,
              color: 'var(--accent-primary)',
              fontWeight: 550,
              marginBottom: 8,
            }}
          >
            {pulse.transitionNote}
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 6,
              marginBottom: 10,
            }}
          >
            {pulse.trendSignals.map((sig) => (
              <button
                key={sig.id}
                type="button"
                className="pill pill-neutral"
                style={{ cursor: 'pointer', fontSize: 12 }}
                title={`Bấm để xem biểu đồ xu hướng ${sig.label}`}
                onClick={() => openChartModal(sig.id)}
              >
                <strong>{sig.label}:</strong> {sig.trendText}
              </button>
            ))}
          </div>

          <div style={{ fontSize: 12.8, color: 'var(--ink-primary)' }}>
            <strong>Tỷ trọng gợi ý:</strong> {seasonProfile.defaultEquityRange} ·{' '}
            <strong>Kỷ luật Margin:</strong> {seasonProfile.defaultMarginRule}
          </div>

          {/* Historical Season Timeline Strip */}
          {pulse.seasonTimeline.length > 0 && (
            <div style={{ marginTop: 12 }}>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: 'var(--ink-secondary)',
                }}
              >
                Dải dịch chuyển 4 Mùa qua các kỳ (di chuột xem GDP · CPI · PMI · LS):
              </div>
              <div className="season-timeline-strip">
                {pulse.seasonTimeline.map((pt) => (
                  <div
                    key={pt.period}
                    className={`season-tick season-tick-${pt.season}`}
                    title={`${pt.period} — ${SEASON_PROFILES[pt.season].shortLabel}\nGDP: ${pt.gdp}% | CPI: ${pt.cpi}% | PMI: ${pt.pmi} | LS: ${pt.rate}%`}
                  >
                    <div className="mono" style={{ fontSize: 10.5, fontWeight: 600 }}>
                      {pt.period}
                    </div>
                    <div style={{ fontWeight: 600 }}>
                      {SEASON_PROFILES[pt.season].shortLabel.replace('Mùa ', '')}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 4 Clickable KPI Cards with Historical Sparklines (open Pop-up on click) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 10,
            alignContent: 'start',
          }}
        >
          <button
            type="button"
            className="kpi-card-btn"
            title="Bấm để mở Pop-up biểu đồ Lãi suất thực VN"
            onClick={() => openChartModal(REAL_RATE_SERIES_ID, 'vn-cpi')}
          >
            <div style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>
              Lãi suất thực VN (LS - CPI)
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <span className="mono" style={{ fontSize: 19, fontWeight: 700 }}>
                {realRate.realRate > 0
                  ? `+${realRate.realRate}%`
                  : `${realRate.realRate}%`}
              </span>
              <Sparkline
                points={realRateHistory}
                width={86}
                height={26}
                stroke={realRate.realRate < 0 ? '#b91c1c' : '#16794f'}
                referenceLine={0}
                ariaLabel="Xu hướng Lãi suất thực VN"
              />
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
              {realRateTrend.shortLabel} ·{' '}
              {realRate.realRate < 0 ? 'Âm: hỗ trợ Vàng' : 'Dương: giữ sức mua'}
            </div>
          </button>

          {debtInd && (
            <button
              type="button"
              className="kpi-card-btn"
              title="Bấm để mở Pop-up biểu đồ Nợ công VN"
              onClick={() => openChartModal(debtInd.id)}
            >
              <div style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>
                Dư địa Nợ công VN (trần 60%)
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  gap: 8,
                }}
              >
                <span className="mono" style={{ fontSize: 19, fontWeight: 700 }}>
                  {debtInd.value}%
                </span>
                <Sparkline
                  points={debtInd.history}
                  width={86}
                  height={26}
                  stroke="#16794f"
                  ariaLabel="Xu hướng Nợ công VN"
                />
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
                {analyzeSeriesTrend(debtInd.history).shortLabel} · Rộng dư địa đầu tư công
              </div>
            </button>
          )}

          {fxInd && (
            <button
              type="button"
              className="kpi-card-btn"
              title="Bấm để mở Pop-up biểu đồ Dự trữ ngoại hối & USD/VND"
              onClick={() => openChartModal(fxInd.id, 'vn-usdvnd')}
            >
              <div style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>
                Dự trữ ngoại hối (chuẩn 3–6T)
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  gap: 8,
                }}
              >
                <span className="mono" style={{ fontSize: 19, fontWeight: 700 }}>
                  {fxInd.value} tháng
                </span>
                <Sparkline
                  points={fxInd.history}
                  width={86}
                  height={26}
                  stroke={strokeForStatus(fxInd.status)}
                  referenceLine={3.0}
                  ariaLabel="Xu hướng Dự trữ ngoại hối VN"
                />
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
                {analyzeSeriesTrend(fxInd.history).shortLabel} · Soi cùng USD/VND
              </div>
            </button>
          )}

          {nplInd && (
            <button
              type="button"
              className="kpi-card-btn"
              title="Bấm để mở Pop-up biểu đồ Nợ xấu Ngân hàng"
              onClick={() => openChartModal(nplInd.id)}
            >
              <div style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>
                Nợ xấu Hệ thống NH (NPL &lt; 3%)
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  gap: 8,
                }}
              >
                <span className="mono" style={{ fontSize: 19, fontWeight: 700 }}>
                  {nplInd.value}%
                </span>
                <Sparkline
                  points={nplInd.history}
                  width={86}
                  height={26}
                  stroke={strokeForStatus(nplInd.status)}
                  referenceLine={3.0}
                  ariaLabel="Xu hướng Nợ xấu Ngân hàng"
                />
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
                {analyzeSeriesTrend(nplInd.history).shortLabel} · Chuẩn an toàn &lt; 3%
              </div>
            </button>
          )}
        </div>
      </section>

      {/* 3 REGULATOR KPIS STRIP (PDF Page 2: 70% Data Reading Rule) */}
      <section className="panel" style={{ marginBottom: 18 }}>
        <div className="panel-header" style={{ marginBottom: 10, flexWrap: 'wrap' }}>
          <div>
            <h3 className="panel-title">
              3 KPI Cốt lõi của Nhà điều hành Việt Nam (Quy tắc 70% đọc dữ liệu)
            </h3>
            <p className="panel-subtitle">
              Nhìn nhanh nhà điều hành đang lo ngại KPI nào nhất để dự báo hướng đi của Hành lang lãi suất 6 công cụ.
            </p>
          </div>
          <span className="pill pill-summer">
            Trọng tâm áp lực:{' '}
            {regulatorKpis.topConcern === 'fx'
              ? 'Tỷ giá & FX'
              : regulatorKpis.topConcern === 'inflation'
                ? 'Lạm phát (CPI)'
                : 'Sức khỏe kinh tế'}
          </span>
        </div>

        <div className="grid-3" style={{ gap: 12, marginBottom: 12 }}>
          {regulatorKpis.cards.map((card) => (
            <div
              key={card.id}
              style={{
                border: '1px solid var(--border-subtle)',
                borderLeft:
                  card.id === regulatorKpis.topConcern
                    ? '3px solid var(--season-summer)'
                    : '1px solid var(--border-subtle)',
                borderRadius: 8,
                padding: '11px 13px',
                background: 'var(--bg-canvas)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 6,
                  marginBottom: 4,
                }}
              >
                <strong style={{ fontSize: 13.2 }}>{card.title}</strong>
                {renderStatusPill(card.level)}
              </div>
              <div className="mono" style={{ fontSize: 13.5, fontWeight: 700, marginBottom: 4 }}>
                {card.metricSummary}
              </div>
              <div style={{ fontSize: 12.4, color: 'var(--ink-secondary)' }}>
                {card.reading}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            padding: '9px 12px',
            borderRadius: 6,
            background: 'var(--accent-soft)',
            fontSize: 13,
          }}
        >
          <strong>Dự báo bước đi tiếp theo của NHNN:</strong> {regulatorKpis.sbvOutlook}
        </div>
      </section>

      {/* QUICK SCENARIOS */}
      <section className="panel" style={{ marginBottom: 18 }}>
        <div className="panel-header">
          <div>
            <h3 className="panel-title">
              Bắt đầu nhanh với {PRESET_SCENARIOS.length} Tình huống Thực chiến (gồm 3 case Tiền tệ – Trái phiếu mới)
            </h3>
            <p className="panel-subtitle">
              Chọn 1 tình huống để mở ngay trên Bàn Thực hành A–Z với 3 công tắc Tiền tệ, gợi ý chấm điểm và đồ thị AD–AS tương ứng.
            </p>
          </div>
        </div>
        <div className="grid-2">
          {PRESET_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              className="scenario-chip"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: 10,
                padding: '12px 14px',
              }}
              onClick={() => onLoadScenario(sc)}
            >
              <div>
                <div style={{ fontWeight: 650, marginBottom: 3 }}>{sc.title}</div>
                <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>
                  {sc.subtitle}
                </div>
              </div>
              <ArrowUpRight
                size={16}
                style={{ flexShrink: 0, color: 'var(--accent-primary)', marginTop: 2 }}
              />
            </button>
          ))}
        </div>
      </section>

      {/* VN & US INDICATOR TABLES */}
      <div style={{ display: 'grid', gap: 18 }}>
        <section className="panel">
          <div className="panel-header">
            <div>
              <h3 className="panel-title">Bảng chỉ số Vĩ mô Việt Nam (8 trục cốt lõi)</h3>
              <p className="panel-subtitle">
                Sửa trực tiếp số mới nhất hoặc bấm vào cột Xu hướng lịch sử để mở Pop-up biểu đồ chi tiết.
              </p>
            </div>
          </div>
          {renderTable(vnIndicators)}
        </section>

        <section className="panel">
          <div className="panel-header">
            <div>
              <h3 className="panel-title">Bảng chỉ số Mỹ & Đối ngoại (4 trục theo dõi)</h3>
              <p className="panel-subtitle">
                Mỹ chiếm 30%–40% kim ngạch xuất khẩu VN; lãi suất Fed & CPI/PCE chi phối trực tiếp tỷ giá và dòng vốn FII.
              </p>
            </div>
          </div>
          {renderTable(usIndicators)}
        </section>
      </div>

      {/* POP-UP MODAL: INTERACTIVE TREND CHART & HISTORY EDITOR */}
      {chartModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Biểu đồ xu hướng lịch sử vĩ mô"
          onClick={() => setChartModalOpen(false)}
        >
          <div
            className="modal-card modal-card-wide"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="panel-header"
              style={{
                flexWrap: 'wrap',
                alignItems: 'flex-start',
                marginBottom: 12,
              }}
            >
              <div>
                <h3 className="panel-title" style={{ fontSize: 17 }}>
                  Biểu đồ Xu hướng Lịch sử: {primarySeries.name}
                </h3>
                <p className="panel-subtitle">
                  Di chuột lên từng kỳ để soi số liệu quá khứ, so sánh trục kép hoặc thêm kỳ mới (bấm Esc để đóng).
                </p>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={() => setChartModalOpen(false)}
                aria-label="Đóng Pop-up biểu đồ"
              >
                <X size={18} />
              </button>
            </div>

            {/* Timeframe & History Editor Toolbar */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: 8,
                marginBottom: 12,
                alignItems: 'center',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                <span style={{ fontSize: 12.2, color: 'var(--ink-secondary)', fontWeight: 600 }}>
                  Cặp so sánh nhanh:
                </span>
                {COMPARE_PRESETS.map((preset) => {
                  const active =
                    primaryId === preset.primaryId &&
                    secondaryId === preset.secondaryId;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      className={`btn btn-sm ${active ? 'btn-primary' : ''}`}
                      onClick={() => {
                        setPrimaryId(preset.primaryId);
                        setSecondaryId(preset.secondaryId);
                        setTimeframe('quarterly');
                      }}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                <button
                  type="button"
                  className={`btn btn-sm ${effectiveTimeframe === 'quarterly' ? 'btn-primary' : ''}`}
                  onClick={() => setTimeframe('quarterly')}
                >
                  Theo Quý (
                  {primaryId === REAL_RATE_SERIES_ID
                    ? realRateHistory.length
                    : selectedPrimaryIndicator?.history.length ?? 0}{' '}
                  kỳ)
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${effectiveTimeframe === 'annual' ? 'btn-primary' : ''}`}
                  disabled={!canUseAnnual}
                  title={
                    canUseAnnual
                      ? 'Xem chuỗi nhiều năm (đồng bộ từ World Bank)'
                      : 'Chỉ số này theo dõi theo Quý; chọn GDP/CPI/Nợ công để xem chuỗi nhiều năm'
                  }
                  onClick={() => setTimeframe('annual')}
                >
                  Theo Năm (World Bank
                  {selectedPrimaryIndicator?.annualHistory
                    ? ` · ${selectedPrimaryIndicator.annualHistory.length} năm`
                    : ''}
                  )
                </button>
                {selectedPrimaryIndicator && effectiveTimeframe === 'quarterly' && (
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => setShowHistoryEditor((v) => !v)}
                  >
                    <Plus size={14} />
                    <span>
                      {showHistoryEditor ? 'Ẩn sửa kỳ' : 'Thêm / sửa kỳ'}
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Indicator Selectors */}
            <div className="grid-2" style={{ marginBottom: 14 }}>
              <div>
                <label className="field-label" htmlFor="modal-chart-primary">
                  Chỉ số chính (Trục trái · đường xanh đậm)
                </label>
                <select
                  id="modal-chart-primary"
                  className="select"
                  value={primaryId}
                  onChange={(e) => {
                    const nextId = e.target.value;
                    setPrimaryId(nextId);
                    if (nextId === secondaryId) setSecondaryId('');
                  }}
                >
                  <option value={REAL_RATE_SERIES_ID}>
                    VN — Lãi suất thực (LS Điều hành - CPI)
                  </option>
                  {indicators.map((ind) => (
                    <option key={ind.id} value={ind.id}>
                      {ind.region} — {ind.name} ({ind.unit})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="field-label" htmlFor="modal-chart-secondary">
                  So sánh thêm chỉ số thứ 2 (Trục phải · đường nét đứt cam)
                </label>
                <select
                  id="modal-chart-secondary"
                  className="select"
                  value={secondaryId}
                  onChange={(e) => setSecondaryId(e.target.value)}
                >
                  <option value="">Không so sánh (chỉ xem 1 chỉ số)</option>
                  {primaryId !== REAL_RATE_SERIES_ID && (
                    <option value={REAL_RATE_SERIES_ID}>
                      VN — Lãi suất thực (LS Điều hành - CPI)
                    </option>
                  )}
                  {indicators
                    .filter((i) => i.id !== primaryId)
                    .map((ind) => (
                      <option key={ind.id} value={ind.id}>
                        {ind.region} — {ind.name} ({ind.unit})
                      </option>
                    ))}
                </select>
              </div>
            </div>

            <MacroTrendChart primary={primarySeries} secondary={secondarySeries} />

            {/* Inline History Editor inside Pop-up */}
            {showHistoryEditor &&
              selectedPrimaryIndicator &&
              effectiveTimeframe === 'quarterly' && (
                <div
                  style={{
                    marginTop: 16,
                    paddingTop: 14,
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'flex-end',
                      justifyContent: 'space-between',
                      gap: 10,
                    }}
                  >
                    <div>
                      <strong style={{ fontSize: 13.5 }}>
                        Quản lý chuỗi lịch sử: {selectedPrimaryIndicator.name}
                      </strong>
                      <div style={{ fontSize: 12.2, color: 'var(--ink-secondary)' }}>
                        Sửa trực tiếp số của từng kỳ hoặc thêm kỳ mới (vd Q3/25) — biểu đồ và chẩn đoán 4 Mùa cập nhật ngay.
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 6,
                        alignItems: 'center',
                      }}
                    >
                      <input
                        className="input mono"
                        style={{ width: 92 }}
                        value={newPeriodLabel}
                        onChange={(e) => setNewPeriodLabel(e.target.value)}
                        placeholder="Q3/25"
                        aria-label="Tên kỳ mới"
                      />
                      <input
                        type="number"
                        step="0.1"
                        className="input mono"
                        style={{ width: 108 }}
                        value={newPeriodValue}
                        onChange={(e) => setNewPeriodValue(e.target.value)}
                        placeholder={`Giá trị (${selectedPrimaryIndicator.unit})`}
                        aria-label="Giá trị kỳ mới"
                      />
                      <button
                        type="button"
                        className="btn btn-sm btn-primary"
                        onClick={handleAddHistoryPoint}
                      >
                        <Plus size={14} />
                        <span>Thêm kỳ mới</span>
                      </button>
                    </div>
                  </div>

                  <div className="history-editor-grid">
                    {selectedPrimaryIndicator.history.map((pt, idx) => (
                      <div
                        key={`${pt.period}-${idx}`}
                        className="history-point-cell"
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                          }}
                        >
                          <span
                            className="mono"
                            style={{ fontSize: 12, fontWeight: 600 }}
                          >
                            {pt.period}
                          </span>
                          <button
                            type="button"
                            className="btn-ghost"
                            style={{ border: 'none', padding: 2 }}
                            title={`Xóa kỳ ${pt.period}`}
                            onClick={() => handleDeleteHistoryPoint(idx)}
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                        <input
                          type="number"
                          step="0.1"
                          className="input mono"
                          style={{ padding: '4px 6px', fontSize: 12.5 }}
                          value={pt.value}
                          aria-label={`Giá trị ${selectedPrimaryIndicator.shortName} kỳ ${pt.period}`}
                          onChange={(e) =>
                            handleEditHistoryPoint(idx, e.target.value)
                          }
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
          </div>
        </div>
      )}

      {/* DATA UPDATE MODAL: Quick Batch VN Update + Google Sheet Sync */}
      {dataModalOpen && (
        <DataUpdateModal
          indicators={indicators}
          savedSheetUrl={savedSheetUrl}
          onSaveSheetUrl={onSaveSheetUrl}
          onApplyIndicators={(next, msg) => {
            onChangeIndicators(next);
            onNotify(msg);
          }}
          onClose={() => setDataModalOpen(false)}
        />
      )}
    </div>
  );
}
