import { AlertTriangle, CheckCircle2, Compass, Scale } from 'lucide-react';
import { POLICY_REGIMES } from '../../data/macroFrameworkData';
import { getRedFlagIndicators } from '../../engine/macroFrameworkEngine';
import type {
  MacroThesisRecord,
  PolicyRegimeId,
} from '../../types/macroFramework';

interface Step2PolicyRegimeProps {
  record: MacroThesisRecord;
  onChange: (next: MacroThesisRecord) => void;
}

export function Step2PolicyRegime({
  record,
  onChange,
}: Step2PolicyRegimeProps) {
  const redFlags = getRedFlagIndicators(record);

  const selectRegime = (policyRegime: PolicyRegimeId) => {
    onChange({ ...record, policyRegime });
  };

  return (
    <div className="fw-step-stack">
      <div className="panel fw-summary-bar">
        <div>
          <h3 className="panel-title">
            Bước 2: Giải mã Hàm phản ứng Chính sách (Policy Reaction Function)
          </h3>
          <p className="panel-subtitle">
            Đối chiếu bức tranh 3 trục ở Bước 1 để chọn đúng 1 chế độ điều hành tiền
            tệ – tài khóa đang chi phối thị trường.
          </p>
        </div>
        <div className="fw-formula-callout" aria-label="Nguyên lý định giá cổ phiếu">
          <Scale size={15} />
          <span className="mono">
            Giá cổ phiếu = EPS (Vĩ mô thực) × P/E (Vĩ mô tiền tệ)
          </span>
        </div>
      </div>

      {/* Carryover context from Step 1 */}
      {(record.keyDriver.trim() ||
        record.keyBottleneck.trim() ||
        redFlags.length > 0) && (
        <div className="panel fw-context-strip">
          <div className="fw-context-col">
            <span className="fw-mini-label">Động lực mạnh nhất (Bước 1)</span>
            <p className="fw-mini-text">
              {record.keyDriver.trim() || 'Chưa chốt ở Bước 1.'}
            </p>
          </div>
          <div className="fw-context-col">
            <span className="fw-mini-label">Điểm nghẽn rủi ro (Bước 1)</span>
            <p className="fw-mini-text">
              {record.keyBottleneck.trim() || 'Chưa chốt ở Bước 1.'}
            </p>
          </div>
          <div className="fw-context-col">
            <span className="fw-mini-label">
              Red Flag kích hoạt ({redFlags.length})
            </span>
            <div className="fw-tag-wrap">
              {redFlags.length > 0 ? (
                redFlags.map((rf) => (
                  <span key={rf.id} className="pill pill-stagflation">
                    <AlertTriangle size={11} />
                    {rf.name}
                  </span>
                ))
              ) : (
                <span className="pill pill-neutral">Không có Red Flag</span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 4 Policy Regime Radio Cards */}
      <div
        className="grid-2"
        role="radiogroup"
        aria-label="Chọn Chế độ Chính sách"
      >
        {POLICY_REGIMES.map((regime) => {
          const isSelected = record.policyRegime === regime.id;
          return (
            <button
              key={regime.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`fw-regime-card tone-${regime.tone} ${
                isSelected ? 'is-selected' : ''
              }`}
              onClick={() => selectRegime(regime.id)}
            >
              <div className="fw-regime-head">
                <div className="fw-regime-title-wrap">
                  <span className={`pill pill-${regime.tone}`}>
                    <Compass size={12} />
                    Chế độ {regime.order}
                  </span>
                  <h4 className="fw-regime-title">{regime.title}</h4>
                </div>
                <span
                  className={`fw-radio-dot ${isSelected ? 'checked' : ''}`}
                  aria-hidden="true"
                >
                  {isSelected && <CheckCircle2 size={18} />}
                </span>
              </div>

              <dl className="fw-regime-details">
                <div>
                  <dt>Dấu hiệu nhận diện</dt>
                  <dd>{regime.signals}</dd>
                </div>
                <div>
                  <dt>Công cụ điều hành</dt>
                  <dd>{regime.tools}</dd>
                </div>
                <div>
                  <dt>Tác động EPS / P/E</dt>
                  <dd className="fw-regime-impact">{regime.epsPeImpact}</dd>
                </div>
              </dl>
            </button>
          );
        })}
      </div>

      {/* Forecast Input */}
      <section className="panel">
        <div className="panel-header">
          <div>
            <h4 className="panel-title">
              Dự báo hành động của NHNN & Chính phủ trong 1–2 quý tới
            </h4>
            <p className="panel-subtitle">
              Mô tả cụ thể kỳ vọng về lãi suất điều hành, OMO/tín phiếu, tỷ giá và
              tốc độ giải ngân tài khóa.
            </p>
          </div>
        </div>
        <textarea
          id="fw-policy-forecast"
          className="textarea"
          rows={4}
          placeholder="Ví dụ: NHNN giữ ổn định lãi suất điều hành nhưng điều tiết OMO giữ liên ngân hàng vùng 4%–4,8% để bảo vệ tỷ giá; Chính phủ đẩy mạnh giải ngân đầu tư công và hỗ trợ thuế phí..."
          value={record.policyForecast}
          onChange={(e) =>
            onChange({ ...record, policyForecast: e.target.value })
          }
        />
      </section>
    </div>
  );
}
