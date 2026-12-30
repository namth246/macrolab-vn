import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Eye,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { AdAsChart } from '../components/AdAsChart';
import { HISTORICAL_CASE_STUDIES } from '../data/macroAtlasCases';
import { MACRO_REGIMES, REGIME_FAMILIES } from '../data/macroAtlasRegimes';
import {
  evaluateBlindDiagnosis,
  getCasesByRegime,
  type BlindEvaluationResult,
} from '../engine/macroAtlasEngine';
import type {
  AssetStance,
  AtlasPracticeProgress,
  HistoricalCaseStudy,
  RegimeFamilyId,
} from '../types/macroAtlas';

interface MacroAtlasViewProps {
  progress: AtlasPracticeProgress;
  onRecordPractice: (
    caseId: string,
    result: BlindEvaluationResult
  ) => void;
  onResetProgress: () => void;
  onPracticeCaseInWorkbench: (caseStudy: HistoricalCaseStudy) => void;
}

type AtlasTab = 'library' | 'blind' | 'matrix';

export function MacroAtlasView({
  progress,
  onRecordPractice,
  onResetProgress,
  onPracticeCaseInWorkbench,
}: MacroAtlasViewProps) {
  const [subTab, setSubTab] = useState<AtlasTab>('library');

  // Library Explorer state
  const [familyFilter, setFamilyFilter] = useState<RegimeFamilyId | 'all'>('all');
  const [query, setQuery] = useState('');
  const [selectedRegimeId, setSelectedRegimeId] = useState<string>('R01');

  // Blind Simulator state
  const [blindCaseIndex, setBlindCaseIndex] = useState<number>(0);
  const [pickedRegimeId, setPickedRegimeId] = useState<string>('');
  const [pickedActionIdx, setPickedActionIdx] = useState<number | null>(null);
  const [blindResult, setBlindResult] = useState<BlindEvaluationResult | null>(null);

  const completedSet = useMemo(
    () => new Set(progress.completedCaseIds),
    [progress.completedCaseIds]
  );

  const filteredRegimes = useMemo(() => {
    return MACRO_REGIMES.filter((r) => {
      if (familyFilter !== 'all' && r.family !== familyFilter) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const casesText = getCasesByRegime(r.id)
          .map((c) => `${c.title} ${c.period} ${c.region} ${c.shortSubtitle}`)
          .join(' ');
        const hay =
          `${r.code} ${r.name} ${r.englishName} ${r.tagline} ${r.winningSectors.join(' ')} ${casesText}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [familyFilter, query]);

  const activeRegime =
    filteredRegimes.find((r) => r.id === selectedRegimeId) ??
    filteredRegimes[0] ??
    MACRO_REGIMES[0];

  const activeRegimeCases = useMemo(
    () => getCasesByRegime(activeRegime.id),
    [activeRegime.id]
  );

  const currentBlindCase =
    HISTORICAL_CASE_STUDIES[blindCaseIndex] ?? HISTORICAL_CASE_STUDIES[0];

  const startBlindCase = (index: number) => {
    setBlindCaseIndex(index);
    setPickedRegimeId('');
    setPickedActionIdx(null);
    setBlindResult(null);
    setSubTab('blind');
  };

  const handleRandomBlindCase = () => {
    const unmasteredIndices = HISTORICAL_CASE_STUDIES.map((c, idx) => ({
      c,
      idx,
    }))
      .filter(({ c, idx }) => !completedSet.has(c.id) && idx !== blindCaseIndex)
      .map(({ idx }) => idx);

    const pool =
      unmasteredIndices.length > 0
        ? unmasteredIndices
        : HISTORICAL_CASE_STUDIES.map((_, idx) => idx).filter(
            (idx) => idx !== blindCaseIndex
          );
    const chosen = pool[Math.floor(Math.random() * pool.length)] ?? 0;
    startBlindCase(chosen);
  };

  const handleSubmitBlind = () => {
    if (!pickedRegimeId || pickedActionIdx === null) return;
    const res = evaluateBlindDiagnosis(
      currentBlindCase,
      pickedRegimeId,
      pickedActionIdx
    );
    setBlindResult(res);
    onRecordPractice(currentBlindCase.id, res);
  };

  const stancePill = (stance: AssetStance) => {
    if (stance === 'overweight')
      return <span className="pill pill-spring">Ưu tiên</span>;
    if (stance === 'underweight')
      return <span className="pill pill-stagflation">Hạ tỷ trọng</span>;
    return <span className="pill pill-neutral">Trung lập</span>;
  };

  return (
    <div>
      <header className="page-header">
        <div>
          <h2 className="page-title">
            Toàn cảnh 12 Trường hợp Vĩ mô & 24 Case Study Lịch sử
          </h2>
          <p className="page-desc">
            Tổng hợp đầy đủ mọi trạng thái vĩ mô từng xảy ra trong lịch sử hiện đại (từ 4 Mùa cơ bản,
            Đình lạm, Giảm phát, Bank Run, Khủng hoảng tỷ giá đến Thuế quan & Bùng nổ AI) kèm chế độ
            luyện Chẩn đoán Mù và đẩy 1-click sang Bàn Thực hành A–Z.
          </p>
        </div>
        <div className="header-actions">
          <span className="pill pill-spring">
            Đã chinh phục {completedSet.size}/{HISTORICAL_CASE_STUDIES.length} case
          </span>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleRandomBlindCase}
          >
            <Shuffle size={15} />
            <span>Rút ngẫu nhiên 1 Case thực hành</span>
          </button>
        </div>
      </header>

      <div className="subtabs" role="tablist">
        <button
          type="button"
          className={`subtab-btn ${subTab === 'library' ? 'active' : ''}`}
          onClick={() => setSubTab('library')}
        >
          Thư viện 12 Trường hợp & 24 Case Study
        </button>
        <button
          type="button"
          className={`subtab-btn ${subTab === 'blind' ? 'active' : ''}`}
          onClick={() => setSubTab('blind')}
        >
          Luyện Chẩn đoán Mù ({completedSet.size}/{HISTORICAL_CASE_STUDIES.length})
        </button>
        <button
          type="button"
          className={`subtab-btn ${subTab === 'matrix' ? 'active' : ''}`}
          onClick={() => setSubTab('matrix')}
        >
          Bảng So sánh Nhanh 12 Trường hợp
        </button>
      </div>

      {/* ==================== TAB 1: ATLAS EXPLORER ==================== */}
      {subTab === 'library' && (
        <div>
          {/* Filter Bar */}
          <section className="panel" style={{ marginBottom: 16 }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 8,
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 10,
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                <button
                  type="button"
                  className={`btn btn-sm ${familyFilter === 'all' ? 'btn-primary' : ''}`}
                  onClick={() => setFamilyFilter('all')}
                >
                  Tất cả 12 trường hợp
                </button>
                {REGIME_FAMILIES.map((fam) => (
                  <button
                    key={fam.id}
                    type="button"
                    className={`btn btn-sm ${familyFilter === fam.id ? 'btn-primary' : ''}`}
                    onClick={() => setFamilyFilter(fam.id)}
                  >
                    {fam.title.replace(/^Nhóm \d:\s*/, '')}
                  </button>
                ))}
              </div>
              <input
                className="input"
                style={{ maxWidth: 280 }}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm: 1997, 2008, SCB, SVB, Nhật Bản, AI..."
                aria-label="Tìm trường hợp vĩ mô hoặc case study"
              />
            </div>
            <div style={{ fontSize: 12.4, color: 'var(--ink-secondary)' }}>
              Đang hiển thị <strong>{filteredRegimes.length}/12</strong> trường hợp vĩ mô (
              {filteredRegimes.length * 2} case study Quốc tế & Việt Nam).
            </div>
          </section>

          {filteredRegimes.length === 0 ? (
            <div className="panel" style={{ textAlign: 'center', padding: 28 }}>
              Không tìm thấy trường hợp vĩ mô nào khớp từ khóa &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(265px, 0.44fr) minmax(0, 1fr)',
                gap: 18,
                alignItems: 'start',
              }}
            >
              {/* Left list of 12 Regimes */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {filteredRegimes.map((r) => {
                  const cases = getCasesByRegime(r.id);
                  const doneInRegime = cases.filter((c) =>
                    completedSet.has(c.id)
                  ).length;
                  const isActive = r.id === activeRegime.id;

                  return (
                    <button
                      key={r.id}
                      type="button"
                      className="panel"
                      style={{
                        textAlign: 'left',
                        padding: '11px 13px',
                        borderColor: isActive
                          ? 'var(--accent-primary)'
                          : 'var(--border-subtle)',
                        background: isActive ? 'var(--accent-soft)' : '#ffffff',
                      }}
                      onClick={() => setSelectedRegimeId(r.id)}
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
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span className="check-code">{r.code}</span>
                          <span style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
                            {r.familyLabel}
                          </span>
                        </div>
                        <span
                          className={`mono pill ${
                            doneInRegime === cases.length
                              ? 'pill-spring'
                              : 'pill-neutral'
                          }`}
                          style={{ fontSize: 11, padding: '1px 7px' }}
                        >
                          {doneInRegime}/{cases.length} case
                        </span>
                      </div>
                      <div style={{ fontWeight: 650, fontSize: 13.5 }}>{r.name}</div>
                      <div
                        style={{
                          fontSize: 12,
                          color: 'var(--ink-secondary)',
                          marginTop: 2,
                        }}
                      >
                        {r.tagline}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Detailed Regime Dossier + 2 Historical Case Studies */}
              <div style={{ display: 'grid', gap: 16 }}>
                <section className="panel">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      flexWrap: 'wrap',
                      gap: 10,
                      marginBottom: 10,
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                        <span className="check-code">{activeRegime.code}</span>
                        <span className={`pill pill-${activeRegime.seasonMapping}`}>
                          {activeRegime.familyLabel}
                        </span>
                        <span style={{ fontSize: 12.2, color: 'var(--ink-muted)' }}>
                          {activeRegime.englishName}
                        </span>
                      </div>
                      <h3 style={{ margin: '0 0 4px', fontSize: 20 }}>
                        {activeRegime.name}
                      </h3>
                      <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: 13.8 }}>
                        {activeRegime.tagline}
                      </p>
                    </div>
                  </div>

                  {/* 4-Axis Macro Fingerprint */}
                  <div className="grid-2" style={{ gap: 10, marginTop: 14, marginBottom: 14 }}>
                    <div className="guidance-box" style={{ margin: 0 }}>
                      <strong>GDP & Sản lượng:</strong> {activeRegime.macroFingerprint.gdp}
                    </div>
                    <div className="guidance-box" style={{ margin: 0 }}>
                      <strong>Lạm phát (CPI):</strong> {activeRegime.macroFingerprint.cpi}
                    </div>
                    <div className="guidance-box" style={{ margin: 0 }}>
                      <strong>Lãi suất & Trái phiếu:</strong>{' '}
                      {activeRegime.macroFingerprint.rates}
                    </div>
                    <div className="guidance-box" style={{ margin: 0 }}>
                      <strong>Tỷ giá & Thanh khoản:</strong>{' '}
                      {activeRegime.macroFingerprint.fxAndLiquidity}
                    </div>
                  </div>

                  <div className="grid-2" style={{ alignItems: 'start', marginBottom: 14 }}>
                    <AdAsChart shifts={activeRegime.shifts} compact />
                    <div style={{ display: 'grid', gap: 10 }}>
                      <div className="guidance-box" style={{ margin: 0 }}>
                        <strong>Cơ chế AD–AS:</strong> {activeRegime.adAsMechanism}
                      </div>
                      <div className="guidance-box" style={{ margin: 0 }}>
                        <strong>Phản ứng Chính sách:</strong> {activeRegime.policyReaction}
                      </div>
                      <div className="guidance-box" style={{ margin: 0 }}>
                        <strong>Tác động TTCK (EPS & P/E):</strong>{' '}
                        {activeRegime.equityImpact}
                      </div>
                    </div>
                  </div>

                  {/* 5-Asset Playbook Table */}
                  <h4 style={{ margin: '12px 0 8px', fontSize: 14.5 }}>
                    Bản đồ Phản ứng 5 Lớp Tài sản & Kỷ luật Quản trị
                  </h4>
                  <div
                    style={{
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 7,
                      overflow: 'hidden',
                      marginBottom: 14,
                    }}
                  >
                    <table className="indicator-table" style={{ fontSize: 13 }}>
                      <thead>
                        <tr>
                          <th style={{ width: 150 }}>Lớp tài sản</th>
                          <th style={{ width: 120 }}>Tỷ trọng</th>
                          <th>Hàm ý & lý do vận động</th>
                        </tr>
                      </thead>
                      <tbody>
                        {activeRegime.assetPlaybook.map((item) => (
                          <tr key={item.asset}>
                            <td style={{ fontWeight: 600 }}>{item.asset}</td>
                            <td>{stancePill(item.stance)}</td>
                            <td style={{ color: 'var(--ink-secondary)' }}>
                              {item.note}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="grid-2" style={{ gap: 12, marginBottom: 12 }}>
                    <div
                      style={{
                        border: '1px solid rgba(22, 121, 79, 0.25)',
                        background: 'var(--season-spring-bg)',
                        borderRadius: 7,
                        padding: '10px 12px',
                        fontSize: 13,
                      }}
                    >
                      <strong style={{ color: 'var(--season-spring)' }}>
                        Nhóm ngành hưởng lợi / ưu tiên:
                      </strong>
                      <div style={{ marginTop: 4 }}>
                        {activeRegime.winningSectors.join(' · ')}
                      </div>
                    </div>
                    <div
                      style={{
                        border: '1px solid rgba(185, 28, 28, 0.25)',
                        background: 'var(--season-stagflation-bg)',
                        borderRadius: 7,
                        padding: '10px 12px',
                        fontSize: 13,
                      }}
                    >
                      <strong style={{ color: 'var(--season-stagflation)' }}>
                        Nhóm ngành rủi ro / cần tránh:
                      </strong>
                      <div style={{ marginTop: 4 }}>
                        {activeRegime.avoidSectors.join(' · ')}
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      padding: '10px 12px',
                      borderRadius: 7,
                      background: 'var(--accent-soft)',
                      fontSize: 13,
                      display: 'grid',
                      gap: 4,
                    }}
                  >
                    <div>
                      <strong>Tỷ trọng cổ phiếu tham khảo:</strong> {activeRegime.equityRange}{' '}
                      | <strong>Kỷ luật Margin:</strong> {activeRegime.marginRule}
                    </div>
                    <div>
                      <strong>Tín hiệu cảnh báo sớm chuyển pha:</strong>{' '}
                      {activeRegime.earlyWarningSignals.join(' • ')}
                    </div>
                  </div>
                </section>

                {/* 2 Historical Case Studies for this Regime */}
                <section className="panel">
                  <div className="panel-header" style={{ marginBottom: 12 }}>
                    <div>
                      <h3 className="panel-title">
                        Case Study Lịch sử tiêu biểu cho [{activeRegime.code}]
                      </h3>
                      <p className="panel-subtitle">
                        Thực hành đối chiếu số liệu lịch sử hoặc đẩy thẳng lên Bàn Thực hành A–Z để viết Bản tin 5 phần.
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gap: 14 }}>
                    {activeRegimeCases.map((cs) => {
                      const globalIdx = HISTORICAL_CASE_STUDIES.findIndex(
                        (x) => x.id === cs.id
                      );
                      const mastered = completedSet.has(cs.id);
                      return (
                        <div
                          key={cs.id}
                          style={{
                            border: '1px solid var(--border-subtle)',
                            borderRadius: 8,
                            padding: '14px 16px',
                            background: 'var(--bg-canvas)',
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'flex-start',
                              flexWrap: 'wrap',
                              gap: 8,
                              marginBottom: 8,
                            }}
                          >
                            <div>
                              <div style={{ display: 'flex', gap: 6, marginBottom: 4 }}>
                                <span className="check-code">{cs.period}</span>
                                <span className="pill pill-neutral">{cs.region}</span>
                                {mastered && (
                                  <span className="pill pill-spring">Đã chinh phục</span>
                                )}
                              </div>
                              <strong style={{ fontSize: 15 }}>{cs.title}</strong>
                            </div>
                            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                              <button
                                type="button"
                                className="btn btn-sm"
                                onClick={() => startBlindCase(globalIdx)}
                              >
                                <Eye size={14} />
                                <span>Luyện Chẩn đoán Mù</span>
                              </button>
                              <button
                                type="button"
                                className="btn btn-sm btn-primary"
                                onClick={() => onPracticeCaseInWorkbench(cs)}
                              >
                                <ClipboardCheck size={14} />
                                <span>Nạp vào Bàn A–Z</span>
                              </button>
                            </div>
                          </div>

                          <div style={{ display: 'grid', gap: 6, fontSize: 13.2 }}>
                            <div>
                              <strong>Bối cảnh lịch sử:</strong> {cs.historicalContext}
                            </div>
                            <div>
                              <strong>Chuỗi truyền dẫn vĩ mô:</strong> {cs.transmissionChain}
                            </div>
                            <div>
                              <strong>Diễn biến thị trường thực tế:</strong>{' '}
                              {cs.actualMarketOutcome}
                            </div>
                            <div
                              style={{
                                marginTop: 4,
                                paddingTop: 8,
                                borderTop: '1px solid var(--border-subtle)',
                                color: 'var(--accent-primary)',
                              }}
                            >
                              <strong>Bài học cho Môi giới:</strong> {cs.brokerLesson}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================== TAB 2: BLIND CASE SIMULATOR ==================== */}
      {subTab === 'blind' && (
        <div style={{ display: 'grid', gap: 16 }}>
          <section
            className="panel"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div>
              <strong>
                Chế độ Chẩn đoán Mù (Case #{blindCaseIndex + 1}/
                {HISTORICAL_CASE_STUDIES.length})
              </strong>
              <div style={{ fontSize: 12.6, color: 'var(--ink-secondary)' }}>
                Tên sự kiện và năm lịch sử được ẩn đi — bạn chỉ đọc số liệu vĩ mô lúc đó,
                chẩn đoán đúng chế độ (R01–R12) và hành động danh mục trước khi lật mở lịch sử!
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
              <select
                className="select"
                style={{ width: 220 }}
                aria-label="Chọn nhanh một case ẩn"
                value={blindCaseIndex}
                onChange={(e) => startBlindCase(Number(e.target.value))}
              >
                {HISTORICAL_CASE_STUDIES.map((cs, idx) => (
                  <option key={cs.id} value={idx}>
                    Tình huống bí mật #{idx + 1} ({cs.region})
                    {completedSet.has(cs.id) ? ' ✓' : ''}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="btn btn-sm"
                onClick={handleRandomBlindCase}
              >
                <Shuffle size={14} />
                <span>Đổi case ngẫu nhiên</span>
              </button>
              {progress.totalAttempts > 0 && (
                <button
                  type="button"
                  className="btn btn-sm btn-ghost"
                  onClick={onResetProgress}
                >
                  <RotateCcw size={14} />
                  <span>Đặt lại tiến độ</span>
                </button>
              )}
            </div>
          </section>

          {/* Blind Clues Card */}
          <section className="panel">
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 10 }}>
              <span className="check-code">
                Tình huống #{blindCaseIndex + 1}
              </span>
              <span className="pill pill-neutral">
                Bối cảnh: {currentBlindCase.region} (Ẩn năm lịch sử)
              </span>
              {completedSet.has(currentBlindCase.id) && (
                <span className="pill pill-spring">Đã từng giải đúng</span>
              )}
            </div>

            <div
              style={{
                padding: '12px 14px',
                borderRadius: 8,
                background: 'var(--bg-canvas)',
                borderLeft: '4px solid var(--accent-primary)',
                marginBottom: 14,
              }}
            >
              <div style={{ fontWeight: 650, fontSize: 14.5, marginBottom: 8 }}>
                {currentBlindCase.blindBriefing.headlineClue}
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5 }}>
                {currentBlindCase.blindBriefing.clueMetrics.map((m) => (
                  <li key={m} style={{ marginBottom: 4 }}>
                    {m}
                  </li>
                ))}
              </ul>
            </div>

            {/* Step 1: Pick Regime from 12 */}
            <div style={{ marginBottom: 16 }}>
              <div className="field-label" style={{ fontSize: 13.5 }}>
                Bước 1 — Chẩn đoán đây thuộc Trường hợp Vĩ mô nào (12 chế độ)?
              </div>
              <div className="grid-2" style={{ gap: 8 }}>
                {MACRO_REGIMES.map((r) => {
                  const selected = pickedRegimeId === r.id;
                  let borderColor: string | undefined;
                  let bg: string | undefined;
                  if (blindResult) {
                    if (r.id === currentBlindCase.regimeId) {
                      borderColor = 'var(--season-spring)';
                      bg = 'var(--season-spring-bg)';
                    } else if (selected) {
                      borderColor = 'var(--season-stagflation)';
                      bg = 'var(--season-stagflation-bg)';
                    }
                  } else if (selected) {
                    borderColor = 'var(--accent-primary)';
                    bg = 'var(--accent-soft)';
                  }
                  return (
                    <button
                      key={r.id}
                      type="button"
                      className="scenario-chip"
                      style={{
                        padding: '8px 11px',
                        borderColor,
                        background: bg,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                      }}
                      onClick={() => !blindResult && setPickedRegimeId(r.id)}
                    >
                      <span className="check-code">{r.code}</span>
                      <span style={{ fontSize: 12.8, fontWeight: selected ? 650 : 500 }}>
                        {r.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Pick Best Broker Portfolio Action */}
            <div style={{ marginBottom: 16 }}>
              <div className="field-label" style={{ fontSize: 13.5 }}>
                Bước 2 — {currentBlindCase.blindBriefing.questionAction}
              </div>
              <div>
                {currentBlindCase.blindBriefing.actionOptions.map((opt, idx) => {
                  let cls = 'quiz-option';
                  if (blindResult) {
                    if (idx === currentBlindCase.blindBriefing.correctActionIndex) {
                      cls += ' correct';
                    } else if (idx === pickedActionIdx) {
                      cls += ' wrong';
                    }
                  } else if (pickedActionIdx === idx) {
                    cls += ' selected';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={cls}
                      onClick={() => !blindResult && setPickedActionIdx(idx)}
                    >
                      <span className="mono" style={{ fontWeight: 600 }}>
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {!blindResult ? (
              <button
                type="button"
                className="btn btn-primary"
                disabled={!pickedRegimeId || pickedActionIdx === null}
                onClick={handleSubmitBlind}
              >
                Chấm bài & Lật mở Lịch sử
              </button>
            ) : (
              <div
                style={{
                  border: '1px solid var(--border-strong)',
                  borderRadius: 8,
                  padding: '16px 18px',
                  background: blindResult.fullPass
                    ? 'var(--season-spring-bg)'
                    : 'var(--bg-canvas)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 8,
                    fontWeight: 700,
                    fontSize: 15,
                    color: blindResult.fullPass
                      ? 'var(--season-spring)'
                      : 'var(--season-summer)',
                  }}
                >
                  {blindResult.fullPass ? (
                    <CheckCircle2 size={18} />
                  ) : (
                    <XCircle size={18} />
                  )}
                  <span>
                    Kết quả: {blindResult.scoreEarned}/2 điểm —{' '}
                    {blindResult.fullPass
                      ? 'Chẩn đoán hoàn hảo! Đã đánh dấu chinh phục case này.'
                      : 'Xem giải mã lịch sử bên dưới để rút kinh nghiệm.'}
                  </span>
                </div>

                <div style={{ display: 'grid', gap: 6, fontSize: 13.4 }}>
                  <div>
                    <strong>Sự kiện lịch sử thật:</strong>{' '}
                    <span className="check-code">{currentBlindCase.period}</span>{' '}
                    <strong>{currentBlindCase.title}</strong>
                  </div>
                  <div>
                    <strong>Trường hợp chuẩn:</strong> [{blindResult.expectedRegime.code}]{' '}
                    {blindResult.expectedRegime.name}
                  </div>
                  <div>
                    <strong>Chuỗi truyền dẫn:</strong> {currentBlindCase.transmissionChain}
                  </div>
                  <div>
                    <strong>Thị trường thực tế đã diễn biến ra sao:</strong>{' '}
                    {currentBlindCase.actualMarketOutcome}
                  </div>
                  <div style={{ color: 'var(--accent-primary)' }}>
                    <strong>Bài học Môi giới:</strong> {currentBlindCase.brokerLesson}
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onPracticeCaseInWorkbench(currentBlindCase)}
                  >
                    <ClipboardCheck size={15} />
                    <span>Đẩy sang Bàn Thực hành A–Z viết Bản tin 5 phần</span>
                  </button>
                  <button
                    type="button"
                    className="btn"
                    onClick={handleRandomBlindCase}
                  >
                    <Shuffle size={15} />
                    <span>Làm tình huống bí mật tiếp theo</span>
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {/* ==================== TAB 3: CHEAT SHEET MATRIX ==================== */}
      {subTab === 'matrix' && (
        <section className="panel" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table className="indicator-table" style={{ fontSize: 12.8 }}>
              <thead>
                <tr>
                  <th style={{ width: 64 }}>Mã</th>
                  <th style={{ minWidth: 200 }}>Trường hợp Vĩ mô</th>
                  <th style={{ minWidth: 160 }}>Tài sản Ưu tiên nhất</th>
                  <th style={{ minWidth: 170 }}>Nhóm ngành Dẫn dắt</th>
                  <th style={{ minWidth: 155 }}>Tỷ trọng CP & Margin</th>
                  <th style={{ minWidth: 210 }}>2 Case Study đại diện</th>
                </tr>
              </thead>
              <tbody>
                {MACRO_REGIMES.map((r) => {
                  const cases = getCasesByRegime(r.id);
                  const topAssets = r.assetPlaybook
                    .filter((a) => a.stance === 'overweight')
                    .map((a) => a.asset)
                    .join(', ');

                  return (
                    <tr key={r.id}>
                      <td>
                        <button
                          type="button"
                          className="check-code"
                          style={{ border: 'none', cursor: 'pointer' }}
                          onClick={() => {
                            setSelectedRegimeId(r.id);
                            setSubTab('library');
                          }}
                        >
                          {r.code}
                        </button>
                      </td>
                      <td>
                        <div style={{ fontWeight: 650 }}>{r.name}</div>
                        <div style={{ fontSize: 11.8, color: 'var(--ink-muted)' }}>
                          {r.familyLabel}
                        </div>
                      </td>
                      <td style={{ fontWeight: 550, color: 'var(--season-spring)' }}>
                        {topAssets || 'Chọn lọc phòng thủ'}
                      </td>
                      <td>{r.winningSectors.slice(0, 2).join(', ')}</td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{r.equityRange}</div>
                        <div style={{ fontSize: 11.8, color: 'var(--ink-secondary)' }}>
                          {r.marginRule}
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'grid', gap: 4 }}>
                          {cases.map((cs) => (
                            <button
                              key={cs.id}
                              type="button"
                              className="btn btn-sm btn-ghost"
                              style={{
                                justifyContent: 'flex-start',
                                textAlign: 'left',
                                padding: '3px 6px',
                                fontSize: 12,
                                color: 'var(--accent-primary)',
                              }}
                              title="Bấm để nạp thẳng case này sang Bàn Thực hành A–Z"
                              onClick={() => onPracticeCaseInWorkbench(cs)}
                            >
                              • {cs.period}: {cs.region} ({cs.title.split(':')[0]})
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
