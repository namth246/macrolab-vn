import { useMemo, useState } from 'react';
import {
  CheckSquare,
  Copy,
  Download,
  FilePlus2,
  Save,
  Sparkles,
} from 'lucide-react';
import { AdAsChart } from '../components/AdAsChart';
import { SeasonCompass } from '../components/SeasonCompass';
import { CHECKLIST_ITEMS, STEP_METADATA } from '../data/checklistAtoZ';
import { SECTOR_PROFILES } from '../data/curriculum';
import { PRESET_SCENARIOS } from '../data/scenarios';
import { requestAiFeedback } from '../engine/aiAdvisorClient';
import { generateClientBrief } from '../engine/briefGenerator';
import {
  exportChecklistToCsv,
  triggerFileDownload,
} from '../engine/csvExporter';
import {
  createBlankDraft,
  createDraftFromScenario,
  diagnoseSeason,
  evaluateChecklist,
  evaluateMonetarySignals,
  formatMacroImpact,
  SEASON_PROFILES,
} from '../engine/scoringEngine';
import type {
  AiConfig,
  ClientStatus,
  CorridorSignal,
  InputCategory,
  LogbookEntry,
  RegulatorKpiFocus,
  SignalRating,
  StepId,
  WorkbenchDraft,
  YieldCurveSignal,
} from '../types/macro';

interface WorkbenchViewProps {
  draft: WorkbenchDraft;
  onChangeDraft: (next: WorkbenchDraft) => void;
  onSaveToLogbook: (entry: LogbookEntry) => void;
  aiConfig: AiConfig;
  onOpenAiSettings: () => void;
  onNotify: (msg: string) => void;
}

const SECTOR_OPTIONS = [
  'Nhóm Chu kỳ (Thép, VLXD, BĐS)',
  'Tài chính – Ngân hàng',
  'Bán lẻ & Tiêu dùng',
  'Thương mại điện tử',
  'Nhóm Phòng thủ (Điện, Nước, Y tế)',
  'Đầu tư công & Hạ tầng',
  'Nhóm Xuất khẩu',
  'Năng lượng & Dầu khí',
  'Vận tải & Hàng không',
  'Doanh nghiệp đòn bẩy nợ cao / Nợ USD',
];

export function WorkbenchView({
  draft,
  onChangeDraft,
  onSaveToLogbook,
  aiConfig,
  onOpenAiSettings,
  onNotify,
}: WorkbenchViewProps) {
  const [activeStep, setActiveStep] = useState<StepId>('A');
  const [aiReviewing, setAiReviewing] = useState(false);
  const [aiReviewResult, setAiReviewResult] = useState<string>('');

  const summary = useMemo(
    () => evaluateChecklist(draft.answers),
    [draft.answers]
  );
  const activeSeason = useMemo(
    () => diagnoseSeason(draft, summary),
    [draft, summary]
  );
  const monetaryAssessment = useMemo(
    () => evaluateMonetarySignals(draft),
    [draft]
  );
  const seasonProfile = SEASON_PROFILES[activeSeason];

  const autoBrief = useMemo(
    () => generateClientBrief(draft, summary, activeSeason),
    [draft, summary, activeSeason]
  );

  const displayedBrief =
    draft.customBrief !== undefined ? draft.customBrief : autoBrief;

  const stepMeta = STEP_METADATA.find((s) => s.id === activeStep)!;
  const stepItems = CHECKLIST_ITEMS.filter((i) => i.step === activeStep);

  const updateAnswer = (
    code: string,
    patch: Partial<{
      status: 'pending' | 'done';
      signal: SignalRating;
      note: string;
    }>
  ) => {
    const current = draft.answers[code] ?? {
      status: 'pending',
      signal: 'neutral',
      note: '',
    };
    onChangeDraft({
      ...draft,
      answers: {
        ...draft.answers,
        [code]: {
          ...current,
          ...patch,
        },
      },
    });
  };

  const toggleSector = (
    field: 'beneficiarySectors' | 'riskSectors',
    sectorName: string
  ) => {
    const current = draft[field];
    const exists = current.includes(sectorName);
    const next = exists
      ? current.filter((s) => s !== sectorName)
      : [...current, sectorName];
    onChangeDraft({ ...draft, [field]: next });
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(displayedBrief);
      onNotify('Đã sao chép Bản tin 5 phần vào clipboard — sẵn sàng dán gửi khách hàng.');
    } catch {
      onNotify('Không sao chép tự động được, bạn hãy bôi đen và copy trực tiếp từ khung bản tin.');
    }
  };

  const handleSaveEntry = () => {
    const title =
      draft.eventTitle.trim() || 'Sự kiện vĩ mô chưa đặt tiêu đề';
    const entry: LogbookEntry = {
      id: draft.id,
      date: draft.date,
      inputType: draft.inputType,
      eventTitle: title,
      macroImpact: formatMacroImpact(draft),
      season: activeSeason,
      seasonLabel: seasonProfile.label,
      policyDirection:
        draft.policyDirection.trim() ||
        'Theo dõi phản ứng chính sách tiền tệ & tài khóa',
      beneficiarySectors:
        draft.beneficiarySectors.join(', ') || 'Đang chọn lọc theo mùa',
      riskSectors:
        draft.riskSectors.join(', ') || 'Doanh nghiệp đòn bẩy nợ cao',
      portfolioAndMargin: `${draft.equityAllocation}% CP / ${draft.defensiveAllocation}% Phòng thủ — ${draft.marginGuidance}`,
      clientStatus: draft.clientStatus,
      netScore: summary.netScore,
      completedCount: summary.completedCount,
      briefText: displayedBrief,
      draftSnapshot: draft,
    };
    onSaveToLogbook(entry);
    onNotify('Đã lưu phiên phân tích A–Z vào Nhật ký.');
  };

  const handleExportChecklistCsv = () => {
    const csv = exportChecklistToCsv(draft);
    const safeDate = draft.date || 'hom-nay';
    triggerFileDownload(csv, `checklist-vimo-A-Z-${safeDate}.csv`);
    onNotify('Đã tải xuống file Checklist 22 câu dạng CSV (mở chuẩn tiếng Việt trên Excel/Google Sheets).');
  };

  const handleAiReviewBrief = async () => {
    if (!aiConfig.apiKey.trim()) {
      onOpenAiSettings();
      return;
    }
    setAiReviewing(true);
    setAiReviewResult('');
    try {
      const response = await requestAiFeedback(
        aiConfig,
        'Bạn là giám đốc phân tích vĩ mô tại công ty chứng khoán Việt Nam. Hãy rà soát ngắn gọn bản tin 5 phần dưới đây theo đúng khung AD-AS, 4 mùa kinh tế và kỷ luật quản trị margin: chỉ ra 2 điểm mạnh, 2 lỗ hổng logic cần kiểm chứng thêm và gợi ý rút gọn văn phong gửi khách hàng.',
        displayedBrief
      );
      setAiReviewResult(response);
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Không thể kết nối AI lúc này.'
      );
    } finally {
      setAiReviewing(false);
    }
  };

  return (
    <div>
      <header className="page-header">
        <div>
          <h2 className="page-title">Bàn Thực hành Phân tích Vĩ mô A–Z</h2>
          <p className="page-desc">
            Chạy trọn quy trình 6 bước (22 tiêu chí từ Google Sheet của bạn), dịch chuyển
            mô hình AD–AS, định vị 4 Mùa và xuất ngay Bản tin tư vấn 5 phần.
          </p>
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="btn"
            onClick={() => {
              onChangeDraft(createBlankDraft());
              setAiReviewResult('');
              onNotify('Đã tạo phiếu thực hành mới trống.');
            }}
          >
            <FilePlus2 size={15} />
            <span>Tạo phiếu mới</span>
          </button>
          <button
            type="button"
            className="btn"
            onClick={handleExportChecklistCsv}
          >
            <Download size={15} />
            <span>Xuất Checklist CSV</span>
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleSaveEntry}
          >
            <Save size={15} />
            <span>Lưu vào Nhật ký</span>
          </button>
        </div>
      </header>

      {/* Preset Case Strip */}
      <div className="scenario-strip" aria-label="Nạp nhanh tình huống mẫu">
        <span
          style={{
            fontSize: 12.5,
            fontWeight: 600,
            color: 'var(--ink-secondary)',
            alignSelf: 'center',
            marginRight: 4,
          }}
        >
          Nạp nhanh tình huống mẫu:
        </span>
        {PRESET_SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            className="scenario-chip"
            onClick={() => {
              onChangeDraft(createDraftFromScenario(sc));
              setActiveStep('A');
              setAiReviewResult('');
              onNotify(`Đã nạp tình huống: ${sc.title}`);
            }}
          >
            {sc.title}
          </button>
        ))}
      </div>

      {/* Progress & Net Signal Summary Bar (mirrors Sheet top bar) */}
      <section
        className="panel"
        style={{
          marginBottom: 18,
          display: 'grid',
          gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
          gap: 12,
          padding: '13px 18px',
        }}
      >
        <div>
          <div style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>
            Tiến độ Checklist
          </div>
          <div className="mono" style={{ fontSize: 18, fontWeight: 700 }}>
            {summary.completedCount}/{summary.totalItems}{' '}
            <span style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--ink-muted)' }}>
              ({Math.round(summary.completionRate * 100)}%)
            </span>
          </div>
        </div>
        <div>
          <div style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>
            Tín hiệu Tích cực
          </div>
          <div
            className="mono"
            style={{ fontSize: 18, fontWeight: 700, color: 'var(--season-spring)' }}
          >
            +{summary.positiveCount}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>
            Tín hiệu Trung tính
          </div>
          <div className="mono" style={{ fontSize: 18, fontWeight: 700 }}>
            {summary.neutralCount}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>
            Tín hiệu Tiêu cực
          </div>
          <div
            className="mono"
            style={{ fontSize: 18, fontWeight: 700, color: 'var(--season-stagflation)' }}
          >
            -{summary.negativeCount}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>
            Điểm cân bằng (Ròng)
          </div>
          <div
            className="mono"
            style={{
              fontSize: 18,
              fontWeight: 700,
              color:
                summary.netScore > 0
                  ? 'var(--season-spring)'
                  : summary.netScore < 0
                    ? 'var(--season-stagflation)'
                    : 'var(--ink-primary)',
            }}
          >
            {summary.netScore > 0 ? `+${summary.netScore}` : summary.netScore}
          </div>
        </div>
      </section>

      <div className="workbench-grid">
        {/* LEFT COLUMN: Event Input + 6-Step 22-Item Checklist */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <section className="panel">
            <h3 className="panel-title" style={{ marginBottom: 12 }}>
              Thông tin Sự kiện / Số liệu đang phân tích
            </h3>
            <div className="grid-2" style={{ marginBottom: 10 }}>
              <div>
                <label className="field-label" htmlFor="evt-title">
                  Tên sự kiện / số liệu / chính sách
                </label>
                <input
                  id="evt-title"
                  className="input"
                  value={draft.eventTitle}
                  onChange={(e) =>
                    onChangeDraft({ ...draft, eventTitle: e.target.value })
                  }
                  placeholder="Ví dụ: NHNN giữ nguyên lãi suất điều hành / CPI tháng này..."
                />
              </div>
              <div className="grid-2" style={{ gap: 10 }}>
                <div>
                  <label className="field-label" htmlFor="evt-type">
                    Loại đầu vào
                  </label>
                  <select
                    id="evt-type"
                    className="select"
                    value={draft.inputType}
                    onChange={(e) =>
                      onChangeDraft({
                        ...draft,
                        inputType: e.target.value as InputCategory,
                      })
                    }
                  >
                    <option value="Tin tức bất ngờ">Tin tức bất ngờ</option>
                    <option value="Số liệu định kỳ">Số liệu định kỳ</option>
                    <option value="Thay đổi chính sách">Thay đổi chính sách</option>
                  </select>
                </div>
                <div>
                  <label className="field-label" htmlFor="evt-date">
                    Ngày ghi nhận
                  </label>
                  <input
                    id="evt-date"
                    type="date"
                    className="input mono"
                    value={draft.date}
                    onChange={(e) =>
                      onChangeDraft({ ...draft, date: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="grid-2">
              <div>
                <label className="field-label" htmlFor="evt-summary">
                  Tóm tắt sự kiện & số liệu chính thống (1–2 câu)
                </label>
                <textarea
                  id="evt-summary"
                  rows={2}
                  className="textarea"
                  value={draft.eventSummary}
                  onChange={(e) =>
                    onChangeDraft({ ...draft, eventSummary: e.target.value })
                  }
                  placeholder="Nêu nguồn chính thống (GSO, NHNN, Bộ Tài chính, Fed...) và con số cốt lõi."
                />
              </div>
              <div>
                <label className="field-label" htmlFor="evt-policy">
                  Kịch bản phản ứng Chính sách (Tiền tệ & Tài khóa)
                </label>
                <textarea
                  id="evt-policy"
                  rows={2}
                  className="textarea"
                  value={draft.policyDirection}
                  onChange={(e) =>
                    onChangeDraft({ ...draft, policyDirection: e.target.value })
                  }
                  placeholder="Dự báo NHNN mở/siết 4 van tiền tệ và Chính phủ điều chỉnh thuế/đầu tư công ra sao?"
                />
              </div>
            </div>

            {/* 3 Practical Monetary & Bond Switches (from 36-lesson integrated guide) */}
            <div
              style={{
                marginTop: 14,
                paddingTop: 14,
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <div
                style={{
                  fontSize: 12.8,
                  fontWeight: 650,
                  color: 'var(--accent-primary)',
                  marginBottom: 10,
                }}
              >
                3 Công tắc Tiền tệ & Trái phiếu thực chiến (tự động đưa vào Bản tin 5 phần)
              </div>
              <div className="grid-3" style={{ gap: 10 }}>
                <div>
                  <label className="field-label" htmlFor="sw-kpi">
                    KPI Nhà điều hành lo ngại nhất
                  </label>
                  <select
                    id="sw-kpi"
                    className="select"
                    value={draft.regulatorPriority ?? 'growth'}
                    onChange={(e) =>
                      onChangeDraft({
                        ...draft,
                        regulatorPriority: e.target.value as RegulatorKpiFocus,
                      })
                    }
                  >
                    <option value="growth">Sức khỏe kinh tế (Hỗ trợ tăng trưởng)</option>
                    <option value="inflation">Lạm phát (Kiểm soát CPI 2%–4%)</option>
                    <option value="fx">Tỷ giá & FX (Biên độ ±5%, Bộ ba bất khả thi)</option>
                  </select>
                </div>

                <div>
                  <label className="field-label" htmlFor="sw-corridor">
                    Tín hiệu Hành lang Lãi suất (TT2)
                  </label>
                  <select
                    id="sw-corridor"
                    className="select"
                    value={draft.corridorSignal ?? 'neutral'}
                    onChange={(e) =>
                      onChangeDraft({
                        ...draft,
                        corridorSignal: e.target.value as CorridorSignal,
                      })
                    }
                  >
                    <option value="neutral">Cân bằng ổn định giữa Sàn – Trần</option>
                    <option value="sbv-bill">Hút tiền Sàn mềm (Tín phiếu SBV-bill)</option>
                    <option value="omo-inject">Bơm thanh khoản Trần OMO / Repo</option>
                    <option value="refinance-stress">Căng thẳng / Tái cấp vốn / Cứu Bank Run</option>
                  </select>
                </div>

                <div>
                  <label className="field-label" htmlFor="sw-yc">
                    Đường cong Lợi suất (Yield Curve)
                  </label>
                  <select
                    id="sw-yc"
                    className="select"
                    value={draft.yieldCurveState ?? 'normal'}
                    onChange={(e) =>
                      onChangeDraft({
                        ...draft,
                        yieldCurveState: e.target.value as YieldCurveSignal,
                      })
                    }
                  >
                    <option value="normal">Bình thường (Dốc lên — Kinh tế khỏe)</option>
                    <option value="flat">Phẳng (Đi ngang — Chờ chuyển pha)</option>
                    <option value="inverted">Đảo ngược (Cảnh báo đỏ suy thoái)</option>
                  </select>
                </div>
              </div>

              {monetaryAssessment.alerts.length > 0 && (
                <div
                  style={{
                    marginTop: 10,
                    padding: '9px 12px',
                    borderRadius: 6,
                    background: 'var(--season-summer-bg)',
                    borderLeft: '3px solid var(--season-summer)',
                    fontSize: 12.6,
                    display: 'grid',
                    gap: 4,
                  }}
                >
                  {monetaryAssessment.alerts.map((al) => (
                    <div key={al}>{al}</div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* 6 Step Tabs */}
          <section className="panel">
            <div className="step-tabs" role="tablist" aria-label="6 bước phân tích A đến F">
              {STEP_METADATA.map((s) => {
                const stat = summary.byStep.find((b) => b.step === s.id)!;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={activeStep === s.id}
                    className={`step-tab ${activeStep === s.id ? 'active' : ''}`}
                    onClick={() => setActiveStep(s.id)}
                  >
                    <div className="step-tab-head">
                      <span>Bước {s.id}</span>
                      <span className="mono" style={{ fontSize: 11.5 }}>
                        {stat.done}/{stat.total}
                      </span>
                    </div>
                    <span className="step-tab-meta">
                      {s.shortTitle.replace(/^[A-F]\.\s*/, '')}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              style={{
                padding: '10px 12px',
                borderRadius: 6,
                background: 'var(--accent-soft)',
                marginBottom: 14,
              }}
            >
              <div style={{ fontWeight: 650, fontSize: 14.2, color: 'var(--accent-primary)' }}>
                {stepMeta.title}
              </div>
              <div style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>
                {stepMeta.objective}
              </div>
            </div>

            <div className="checklist-list">
              {stepItems.map((item) => {
                const ans = draft.answers[item.code] ?? {
                  status: 'pending',
                  signal: 'neutral',
                  note: '',
                };
                return (
                  <div
                    key={item.code}
                    className={`checklist-item ${ans.status === 'done' ? 'is-done' : ''}`}
                  >
                    <div className="checklist-item-top">
                      <div style={{ display: 'flex', gap: 9, alignItems: 'flex-start' }}>
                        <input
                          type="checkbox"
                          checked={ans.status === 'done'}
                          aria-label={`Đánh dấu hoàn thành ${item.code}`}
                          onChange={(e) =>
                            updateAnswer(item.code, {
                              status: e.target.checked ? 'done' : 'pending',
                            })
                          }
                          style={{ marginTop: 4, width: 16, height: 16 }}
                        />
                        <div>
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 8,
                              marginBottom: 3,
                            }}
                          >
                            <span className="check-code">{item.code}</span>
                            <strong style={{ fontSize: 13.8 }}>{item.pillar}</strong>
                          </div>
                          <div style={{ fontSize: 13.5 }}>{item.question}</div>
                        </div>
                      </div>

                      <div className="signal-group" role="group" aria-label={`Đánh giá tín hiệu ${item.code}`}>
                        {(
                          [
                            ['positive', 'Tích cực'],
                            ['neutral', 'Trung tính'],
                            ['negative', 'Tiêu cực'],
                          ] as const
                        ).map(([sig, label]) => (
                          <button
                            key={sig}
                            type="button"
                            className={`signal-btn ${
                              ans.signal === sig ? `active-${sig}` : ''
                            }`}
                            onClick={() =>
                              updateAnswer(item.code, {
                                signal: sig,
                                status: 'done',
                              })
                            }
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="guidance-box">
                      <div>
                        <strong>Ngưỡng chuẩn / cách tra:</strong> {item.guidance}
                      </div>
                      <div style={{ marginTop: 3 }}>
                        <strong>Hàm ý tư vấn:</strong> {item.advisoryImplication}
                      </div>
                    </div>

                    <input
                      className="input"
                      value={ans.note}
                      onChange={(e) =>
                        updateAnswer(item.code, {
                          note: e.target.value,
                          status: e.target.value.trim() ? 'done' : ans.status,
                        })
                      }
                      placeholder={`Ghi nhận số liệu / lập luận thực tế cho mục ${item.code}...`}
                    />
                  </div>
                );
              })}
            </div>

            {/* Extra actionable controls on Steps E & F */}
            {(activeStep === 'E' || activeStep === 'F') && (
              <div
                style={{
                  marginTop: 16,
                  paddingTop: 16,
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'grid',
                  gap: 14,
                }}
              >
                <div className="grid-2">
                  <div>
                    <div className="field-label">Chọn nhóm ngành hưởng lợi (Bước E)</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {SECTOR_OPTIONS.map((sec) => {
                        const selected = draft.beneficiarySectors.includes(sec);
                        return (
                          <button
                            key={sec}
                            type="button"
                            className={`btn btn-sm ${selected ? 'btn-primary' : ''}`}
                            onClick={() => toggleSector('beneficiarySectors', sec)}
                          >
                            {sec}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <div className="field-label">Chọn nhóm ngành rủi ro / thận trọng</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {SECTOR_OPTIONS.map((sec) => {
                        const selected = draft.riskSectors.includes(sec);
                        return (
                          <button
                            key={sec}
                            type="button"
                            className="btn btn-sm"
                            style={
                              selected
                                ? {
                                    background: 'var(--season-stagflation-bg)',
                                    borderColor: 'var(--season-stagflation)',
                                    color: 'var(--season-stagflation)',
                                  }
                                : undefined
                            }
                            onClick={() => toggleSector('riskSectors', sec)}
                          >
                            {sec}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="grid-2">
                  <div>
                    <label className="field-label" htmlFor="eq-range">
                      Tỷ trọng Cổ phiếu / Phòng thủ:{' '}
                      <span className="mono">
                        {draft.equityAllocation}% CP / {draft.defensiveAllocation}% Phòng thủ
                      </span>
                    </label>
                    <input
                      id="eq-range"
                      type="range"
                      min={10}
                      max={90}
                      step={5}
                      value={draft.equityAllocation}
                      onChange={(e) => {
                        const eq = Number(e.target.value);
                        onChangeDraft({
                          ...draft,
                          equityAllocation: eq,
                          defensiveAllocation: 100 - eq,
                        });
                      }}
                      style={{ width: '100%' }}
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="client-status">
                      Trạng thái Bản tin gửi Khách hàng
                    </label>
                    <select
                      id="client-status"
                      className="select"
                      value={draft.clientStatus}
                      onChange={(e) =>
                        onChangeDraft({
                          ...draft,
                          clientStatus: e.target.value as ClientStatus,
                        })
                      }
                    >
                      <option value="Nháp">Nháp</option>
                      <option value="Chờ rà soát">Chờ rà soát</option>
                      <option value="Đã gửi KH">Đã gửi KH</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="field-label" htmlFor="margin-rule">
                    Khuyến nghị Kỷ luật Margin & Hành động Danh mục (Bước F)
                  </label>
                  <input
                    id="margin-rule"
                    className="input"
                    value={draft.marginGuidance}
                    onChange={(e) =>
                      onChangeDraft({ ...draft, marginGuidance: e.target.value })
                    }
                  />
                </div>
              </div>
            )}
          </section>
        </div>

        {/* RIGHT STICKY COLUMN: AD-AS Chart + Season Compass + Sector Matrix + 5-Part Brief */}
        <div className="workbench-sticky">
          <AdAsChart
            shifts={draft.shifts}
            onChangeShifts={(nextShifts) =>
              onChangeDraft({ ...draft, shifts: nextShifts })
            }
            compact
          />

          <SeasonCompass
            activeSeason={activeSeason}
            overrideValue={draft.seasonOverride}
            onSelectOverride={(val) =>
              onChangeDraft({ ...draft, seasonOverride: val })
            }
          />

          <section className="panel">
            <div className="panel-header" style={{ marginBottom: 8 }}>
              <div>
                <h3 className="panel-title">
                  Gợi ý Phân hóa 6 Nhóm ngành ({seasonProfile.shortLabel})
                </h3>
                <p className="panel-subtitle" style={{ fontSize: 12.2 }}>
                  Tự động chiếu theo ma trận Bước E của tài liệu gốc.
                </p>
              </div>
            </div>
            <div>
              {SECTOR_PROFILES.map((sec) => {
                const isFav = sec.favorableSeasons.includes(activeSeason);
                const isRisk = sec.unfavorableSeasons.includes(activeSeason);
                return (
                  <div key={sec.id} className="sector-row">
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13.2 }}>
                        {sec.name}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                        {sec.examples}
                      </div>
                    </div>
                    <span
                      className={`pill ${
                        isFav
                          ? 'pill-spring'
                          : isRisk
                            ? 'pill-stagflation'
                            : 'pill-neutral'
                      }`}
                    >
                      {isFav ? 'Ưu tiên' : isRisk ? 'Thận trọng' : 'Trung lập'}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="panel">
            <div className="panel-header" style={{ marginBottom: 10 }}>
              <div>
                <h3 className="panel-title">Bản tin Tư vấn 5 phần (Bước F)</h3>
                <p className="panel-subtitle" style={{ fontSize: 12.2 }}>
                  Tự động ghép từ các bước A–F, có thể sửa tay trước khi sao chép gửi khách hàng.
                </p>
              </div>
              {draft.customBrief !== undefined && (
                <button
                  type="button"
                  className="btn btn-sm btn-ghost"
                  onClick={() =>
                    onChangeDraft({ ...draft, customBrief: undefined })
                  }
                >
                  Tạo lại tự động
                </button>
              )}
            </div>

            <textarea
              className="brief-preview"
              value={displayedBrief}
              onChange={(e) =>
                onChangeDraft({ ...draft, customBrief: e.target.value })
              }
              aria-label="Nội dung Bản tin Tư vấn 5 phần"
            />

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 8,
                marginTop: 10,
              }}
            >
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleCopyBrief}
              >
                <Copy size={14} />
                <span>Sao chép bản tin</span>
              </button>
              <button
                type="button"
                className="btn"
                onClick={handleSaveEntry}
              >
                <CheckSquare size={14} />
                <span>Lưu Nhật ký</span>
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={handleAiReviewBrief}
                disabled={aiReviewing}
              >
                <Sparkles size={14} />
                <span>
                  {aiReviewing
                    ? 'Đang rà soát...'
                    : aiConfig.apiKey
                      ? 'AI rà soát bản tin'
                      : 'Gắn AI phản biện (tùy chọn)'}
                </span>
              </button>
            </div>

            {aiReviewResult && (
              <div
                style={{
                  marginTop: 12,
                  padding: '10px 12px',
                  borderRadius: 6,
                  background: 'var(--accent-soft)',
                  fontSize: 13,
                  whiteSpace: 'pre-wrap',
                }}
              >
                <strong style={{ display: 'block', marginBottom: 4 }}>
                  Góp ý phản biện từ AI:
                </strong>
                {aiReviewResult}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
