import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Database,
  History,
  RotateCcw,
  Save,
  Trash2,
} from 'lucide-react';
import { Step1AxesDiagnosis } from '../components/framework/Step1AxesDiagnosis';
import { Step2PolicyRegime } from '../components/framework/Step2PolicyRegime';
import { Step3TransmissionMatrix } from '../components/framework/Step3TransmissionMatrix';
import { Step4SectorAndAdvocate } from '../components/framework/Step4SectorAndAdvocate';
import { Step5OnePageThesis } from '../components/framework/Step5OnePageThesis';
import {
  createBlankThesis,
  createSampleThesis122026,
} from '../data/macroFrameworkData';
import {
  getPolicyRegimeDef,
  getRedFlagIndicators,
  normalizePeriodString,
  validateDevilsAdvocate,
} from '../engine/macroFrameworkEngine';
import type { MacroThesisRecord } from '../types/macroFramework';

type StepNumber = 1 | 2 | 3 | 4 | 5;

interface MacroFrameworkViewProps {
  record: MacroThesisRecord;
  history: MacroThesisRecord[];
  onChangeRecord: (next: MacroThesisRecord) => void;
  onSaveToHistory: (record: MacroThesisRecord) => void;
  onDeleteFromHistory: (id: string) => void;
  onNotify: (msg: string) => void;
}

const STEP_LIST: {
  id: StepNumber;
  short: string;
  label: string;
}[] = [
  { id: 1, short: 'Bước 1', label: '3 Trục Dữ liệu' },
  { id: 2, short: 'Bước 2', label: 'Chế độ Chính sách' },
  { id: 3, short: 'Bước 3', label: 'Ma trận Truyền dẫn' },
  { id: 4, short: 'Bước 4', label: 'Giỏ Ngành & Phản biện' },
  { id: 5, short: 'Đầu ra', label: 'Phiếu Luận điểm 1 Trang' },
];

export function MacroFrameworkView({
  record,
  history,
  onChangeRecord,
  onSaveToHistory,
  onDeleteFromHistory,
  onNotify,
}: MacroFrameworkViewProps) {
  const [activeStep, setActiveStep] = useState<StepNumber>(1);
  const [selectedHistoryId, setSelectedHistoryId] = useState<string>('');

  const redFlagCount = getRedFlagIndicators(record).length;
  const activeTransmissionCount = record.activeTransmissionIds.length;
  const advocate = validateDevilsAdvocate(record);
  const currentRegime = getPolicyRegimeDef(record.policyRegime);

  const handleLoadSample = () => {
    const sample = createSampleThesis122026();
    onChangeRecord(sample);
    setSelectedHistoryId('');
    onNotify(
      'Đã nạp case mẫu T12/2026 (đầy đủ 3 trục, Chế độ 2, Ma trận truyền dẫn, 3 Giỏ ngành & Phản biện).'
    );
  };

  const handleReset = () => {
    const blank = createBlankThesis(record.period);
    onChangeRecord(blank);
    setSelectedHistoryId('');
    setActiveStep(1);
    onNotify(`Đã tạo kỳ mới trống cho kỳ ${blank.period}.`);
  };

  const handleSelectHistory = (id: string) => {
    setSelectedHistoryId(id);
    if (!id) return;
    const found = history.find((item) => item.id === id);
    if (!found) return;
    onChangeRecord({ ...found });
    onNotify(`Đã mở lại Phiếu Luận điểm kỳ ${found.period} từ lịch sử.`);
  };

  const handleSaveCurrent = () => {
    const normalizedPeriod = normalizePeriodString(record.period) || record.period;
    const nextRecord: MacroThesisRecord = {
      ...record,
      period: normalizedPeriod,
      updatedAt: new Date().toISOString(),
    };
    onChangeRecord(nextRecord);
    onSaveToHistory(nextRecord);
    setSelectedHistoryId(nextRecord.id);
    onNotify(`Đã lưu Phiếu Luận điểm kỳ ${normalizedPeriod} vào lịch sử.`);
  };

  const handleDeleteSelectedHistory = () => {
    if (!selectedHistoryId) return;
    const target = history.find((item) => item.id === selectedHistoryId);
    onDeleteFromHistory(selectedHistoryId);
    setSelectedHistoryId('');
    if (target) {
      onNotify(`Đã xóa kỳ ${target.period} khỏi lịch sử.`);
    }
  };

  const getStepMeta = (stepId: StepNumber): string => {
    if (stepId === 1) {
      return redFlagCount > 0 ? `${redFlagCount} Red Flag` : '12 chỉ báo';
    }
    if (stepId === 2) {
      return `CĐ ${currentRegime.order}`;
    }
    if (stepId === 3) {
      return `${activeTransmissionCount}/6 bật`;
    }
    if (stepId === 4) {
      return `Phản biện ${advocate.completedCount}/3`;
    }
    return advocate.isComplete ? 'Sẵn sàng xuất' : 'Chờ phản biện';
  };

  return (
    <div className="fw-workspace">
      {/* Workspace Header + Quick Toolbar */}
      <header className="page-header no-print">
        <div>
          <h2 className="page-title">
            Workspace Thực hành Vĩ mô 4 Bước (Top-down Macro-to-Sector)
          </h2>
          <p className="page-desc">
            Chuyển hóa số liệu kinh tế vĩ mô qua 4 bước tuần tự thành Phiếu Luận điểm
            chọn ngành 1 trang, tự động lưu cục bộ và lưu lịch sử theo từng tháng để
            đối chiếu sau mỗi quý.
          </p>
        </div>

        <div className="fw-toolbar">
          <div className="fw-toolbar-group">
            <label className="fw-toolbar-label" htmlFor="fw-period-input">
              <Calendar size={14} />
              <span>Kỳ (MM/YYYY)</span>
            </label>
            <input
              id="fw-period-input"
              type="text"
              className="input mono fw-period-input"
              placeholder="12/2026"
              value={record.period}
              onChange={(e) =>
                onChangeRecord({
                  ...record,
                  period: e.target.value,
                  updatedAt: new Date().toISOString(),
                })
              }
              onBlur={() => {
                const normalized = normalizePeriodString(record.period);
                if (normalized && normalized !== record.period) {
                  onChangeRecord({ ...record, period: normalized });
                }
              }}
            />
          </div>

          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={handleLoadSample}
          >
            <Database size={14} />
            <span>Nạp case mẫu (T12/2026)</span>
          </button>

          <button type="button" className="btn btn-sm" onClick={handleReset}>
            <RotateCcw size={14} />
            <span>Tạo kỳ mới (Reset)</span>
          </button>

          <button
            type="button"
            className="btn btn-sm"
            onClick={handleSaveCurrent}
          >
            <Save size={14} />
            <span>Lưu kỳ</span>
          </button>

          <div className="fw-toolbar-group">
            <label className="fw-toolbar-label" htmlFor="fw-history-select">
              <History size={14} />
              <span>Lịch sử ({history.length})</span>
            </label>
            <select
              id="fw-history-select"
              className="select fw-history-select"
              value={selectedHistoryId}
              onChange={(e) => handleSelectHistory(e.target.value)}
            >
              <option value="">-- Lịch sử các kỳ đã lưu --</option>
              {history.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.period} · {getPolicyRegimeDef(item.policyRegime).shortTitle}
                </option>
              ))}
            </select>
            {selectedHistoryId && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                title="Xóa kỳ đang chọn khỏi lịch sử"
                onClick={handleDeleteSelectedHistory}
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* 5-Stage Stepper */}
      <nav
        className="fw-stepper no-print"
        aria-label="Tiến trình thực hành vĩ mô 4 bước"
      >
        {STEP_LIST.map((step) => {
          const isActive = activeStep === step.id;
          const isWarn =
            (step.id === 1 && redFlagCount > 0) ||
            (step.id === 4 && !advocate.isComplete);
          const isReady = step.id === 5 && advocate.isComplete;

          return (
            <button
              key={step.id}
              type="button"
              className={`fw-step-pill ${isActive ? 'active' : ''}`}
              aria-current={isActive ? 'step' : undefined}
              onClick={() => setActiveStep(step.id)}
            >
              <div className="fw-step-pill-top">
                <span className="fw-step-num mono">{step.short}</span>
                <span
                  className={`fw-step-badge ${
                    isReady ? 'ready' : isWarn ? 'warn' : ''
                  }`}
                >
                  {isReady && <CheckCircle2 size={11} />}
                  {isWarn && step.id === 1 && <AlertTriangle size={11} />}
                  {getStepMeta(step.id)}
                </span>
              </div>
              <div className="fw-step-pill-label">{step.label}</div>
            </button>
          );
        })}
      </nav>

      {/* Active Step Content */}
      <div className="fw-step-body">
        {activeStep === 1 && (
          <Step1AxesDiagnosis
            record={record}
            onChange={onChangeRecord}
            onNotify={onNotify}
          />
        )}

        {activeStep === 2 && (
          <Step2PolicyRegime record={record} onChange={onChangeRecord} />
        )}

        {activeStep === 3 && (
          <Step3TransmissionMatrix record={record} onChange={onChangeRecord} />
        )}

        {activeStep === 4 && (
          <Step4SectorAndAdvocate
            record={record}
            onChange={onChangeRecord}
            onNotify={onNotify}
          />
        )}

        {activeStep === 5 && (
          <Step5OnePageThesis
            record={record}
            history={history}
            onChange={onChangeRecord}
            onSaveHistory={handleSaveCurrent}
            onJumpToStep4={() => setActiveStep(4)}
            onNotify={onNotify}
          />
        )}
      </div>

      {/* Footer Step Navigation */}
      <footer className="fw-step-footer no-print">
        <button
          type="button"
          className="btn"
          disabled={activeStep === 1}
          onClick={() =>
            setActiveStep((prev) => Math.max(1, prev - 1) as StepNumber)
          }
        >
          <ArrowLeft size={15} />
          <span>Quay lại bước trước</span>
        </button>

        <div className="fw-autosave-note">
          Tự động lưu nháp trên trình duyệt · Kỳ hiện hành:{' '}
          <strong className="mono">{record.period}</strong>
        </div>

        {activeStep < 5 ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() =>
              setActiveStep((prev) => Math.min(5, prev + 1) as StepNumber)
            }
          >
            <span>
              Tiếp tục: {STEP_LIST[activeStep].label}
            </span>
            <ArrowRight size={15} />
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleSaveCurrent}
          >
            <Save size={15} />
            <span>Lưu kỳ {record.period} vào lịch sử</span>
          </button>
        )}
      </footer>
    </div>
  );
}
