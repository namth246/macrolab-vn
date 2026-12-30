import { AlertTriangle, CheckCircle2, MinusCircle, Sparkles } from 'lucide-react';
import { MACRO_AXES } from '../../data/macroFrameworkData';
import {
  suggestKeySynthesis,
  summarizeIndicatorsByAxis,
} from '../../engine/macroFrameworkEngine';
import type {
  MacroIndicator,
  MacroThesisRecord,
  SignalStatus,
} from '../../types/macroFramework';

interface Step1AxesDiagnosisProps {
  record: MacroThesisRecord;
  onChange: (next: MacroThesisRecord) => void;
  onNotify: (msg: string) => void;
}

const STATUS_OPTIONS: {
  value: SignalStatus;
  label: string;
  activeClass: string;
}[] = [
  { value: 'positive', label: 'Tích cực', activeClass: 'active-positive' },
  { value: 'neutral', label: 'Trung tính', activeClass: 'active-neutral' },
  { value: 'red_flag', label: 'Red Flag', activeClass: 'active-negative' },
];

export function Step1AxesDiagnosis({
  record,
  onChange,
  onNotify,
}: Step1AxesDiagnosisProps) {
  const axisSummaries = summarizeIndicatorsByAxis(record);
  const totalRedFlags = record.indicators.filter(
    (i) => i.status === 'red_flag'
  ).length;
  const totalPositive = record.indicators.filter(
    (i) => i.status === 'positive'
  ).length;

  const updateIndicator = (id: string, patch: Partial<MacroIndicator>) => {
    onChange({
      ...record,
      indicators: record.indicators.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    });
  };

  const handleAutoSynthesize = () => {
    const suggested = suggestKeySynthesis(record);
    onChange({
      ...record,
      keyDriver: suggested.keyDriver,
      keyBottleneck: suggested.keyBottleneck,
    });
    onNotify('Đã tự động gom Động lực & Điểm nghẽn từ trạng thái 3 trục.');
  };

  return (
    <div className="fw-step-stack">
      {/* Summary Bar */}
      <div className="panel fw-summary-bar">
        <div>
          <h3 className="panel-title">
            Bước 1: Chẩn đoán 3 Trục Dữ liệu & Cảnh báo Điểm nghẽn
          </h3>
          <p className="panel-subtitle">
            Nhập giá trị hiện tại, đánh giá trạng thái tín hiệu và ghi nhận{' '}
            <strong>Độ lệch so với kỳ vọng</strong> để phát hiện sớm nút thắt vĩ mô.
          </p>
        </div>
        <div className="fw-summary-pills">
          <span className="pill pill-spring">
            <CheckCircle2 size={13} />
            {totalPositive} Tích cực
          </span>
          <span className="pill pill-neutral">
            <MinusCircle size={13} />
            {record.indicators.length - totalPositive - totalRedFlags} Trung tính
          </span>
          <span className="pill pill-stagflation">
            <AlertTriangle size={13} />
            {totalRedFlags} Red Flag
          </span>
        </div>
      </div>

      {/* 3 Axis Cards */}
      <div className="fw-axes-grid">
        {MACRO_AXES.map((axis) => {
          const items = record.indicators.filter((i) => i.axis === axis.id);
          const stats = axisSummaries.find((s) => s.axis === axis.id)!;

          return (
            <section key={axis.id} className="panel fw-axis-card">
              <div className="fw-axis-head">
                <div>
                  <span className="fw-axis-kicker">{axis.focusLabel}</span>
                  <h4 className="panel-title">{axis.title}</h4>
                  <p className="panel-subtitle">{axis.subtitle}</p>
                </div>
                <div className="fw-axis-badges">
                  {stats.redFlag > 0 && (
                    <span className="pill pill-stagflation">
                      <AlertTriangle size={12} />
                      {stats.redFlag} Red Flag
                    </span>
                  )}
                  {stats.positive > 0 && (
                    <span className="pill pill-spring">
                      {stats.positive} Tích cực
                    </span>
                  )}
                </div>
              </div>

              <div className="fw-indicator-list">
                {items.map((indicator) => (
                  <div
                    key={indicator.id}
                    className={`fw-indicator-card status-${indicator.status}`}
                  >
                    <div className="fw-indicator-top">
                      <div>
                        <div className="fw-indicator-name">{indicator.name}</div>
                        {indicator.redFlagHint && (
                          <div className="fw-indicator-hint">
                            {indicator.redFlagHint}
                          </div>
                        )}
                      </div>
                      <div
                        className="signal-group"
                        role="group"
                        aria-label={`Trạng thái ${indicator.name}`}
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            className={`signal-btn ${
                              indicator.status === opt.value
                                ? opt.activeClass
                                : ''
                            }`}
                            onClick={() =>
                              updateIndicator(indicator.id, {
                                status: opt.value,
                              })
                            }
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="fw-indicator-inputs">
                      <div>
                        <label
                          className="field-label"
                          htmlFor={`val-${indicator.id}`}
                        >
                          Giá trị hiện tại
                        </label>
                        <input
                          id={`val-${indicator.id}`}
                          type="text"
                          className="input mono"
                          placeholder="Ví dụ: 105,6 điểm / 4,82% / 26.150..."
                          value={indicator.value}
                          onChange={(e) =>
                            updateIndicator(indicator.id, {
                              value: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div>
                        <label
                          className="field-label"
                          htmlFor={`gap-${indicator.id}`}
                        >
                          Độ lệch so với kỳ vọng
                        </label>
                        <input
                          id={`gap-${indicator.id}`}
                          type="text"
                          className="input"
                          placeholder="Cao hơn/thấp hơn dự báo thế nào? Tác động gì tới thị trường?"
                          value={indicator.expectationGap}
                          onChange={(e) =>
                            updateIndicator(indicator.id, {
                              expectationGap: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom Synthesis Box */}
      <section className="panel fw-synthesis-panel">
        <div className="panel-header">
          <div>
            <h4 className="panel-title">Tóm tắt chốt nhanh cuối Bước 1</h4>
            <p className="panel-subtitle">
              Chốt lại 2 lực kéo quan trọng nhất để mang sang Bước 2 xác định Chế độ
              Chính sách.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-sm"
            onClick={handleAutoSynthesize}
          >
            <Sparkles size={14} />
            <span>Gom tự động từ 3 trục</span>
          </button>
        </div>

        <div className="grid-2">
          <div>
            <label className="field-label" htmlFor="fw-key-driver">
              Động lực mạnh nhất (Lực đẩy tăng trưởng / EPS)
            </label>
            <textarea
              id="fw-key-driver"
              className="textarea"
              rows={3}
              placeholder="Ví dụ: Đầu tư công giải ngân mạnh, FDI thực hiện lập kỷ lục, bán lẻ hồi phục..."
              value={record.keyDriver}
              onChange={(e) =>
                onChange({ ...record, keyDriver: e.target.value })
              }
            />
          </div>
          <div>
            <label className="field-label" htmlFor="fw-key-bottleneck">
              Điểm nghẽn rủi ro lớn nhất (Lực cản tiền tệ / P/E)
            </label>
            <textarea
              id="fw-key-bottleneck"
              className="textarea"
              rows={3}
              placeholder="Ví dụ: DXY > 105, US10Y áp sát 5%, USD/VND sát ngưỡng can thiệp và tín dụng tăng nhanh hơn huy động..."
              value={record.keyBottleneck}
              onChange={(e) =>
                onChange({ ...record, keyBottleneck: e.target.value })
              }
            />
          </div>
        </div>
      </section>
    </div>
  );
}
