import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRightLeft,
  CheckCircle2,
  Copy,
  Download,
  Printer,
  Save,
  ShieldAlert,
} from 'lucide-react';
import {
  BUCKET_META,
  TRANSMISSION_VARIABLES,
} from '../../data/macroFrameworkData';
import { triggerFileDownload } from '../../engine/csvExporter';
import {
  buildThesisMarkdown,
  getPolicyRegimeDef,
  getRedFlagIndicators,
  validateDevilsAdvocate,
} from '../../engine/macroFrameworkEngine';
import type {
  MacroThesisRecord,
  SectorBucket,
} from '../../types/macroFramework';

interface Step5OnePageThesisProps {
  record: MacroThesisRecord;
  history: MacroThesisRecord[];
  onChange: (next: MacroThesisRecord) => void;
  onSaveHistory: () => void;
  onJumpToStep4: () => void;
  onNotify: (msg: string) => void;
}

const BUCKET_ORDER: SectorBucket[] = ['priority', 'selective', 'cautious'];

export function Step5OnePageThesis({
  record,
  history,
  onChange,
  onSaveHistory,
  onJumpToStep4,
  onNotify,
}: Step5OnePageThesisProps) {
  const [comparePeriodId, setComparePeriodId] = useState<string>('');

  const regime = getPolicyRegimeDef(record.policyRegime);
  const redFlags = getRedFlagIndicators(record);
  const advocateStatus = validateDevilsAdvocate(record);
  const activeTransmissions = TRANSMISSION_VARIABLES.filter((v) =>
    record.activeTransmissionIds.includes(v.id)
  );

  const comparableHistory = useMemo(
    () =>
      history.filter(
        (item) => item.id !== record.id && item.period !== record.period
      ),
    [history, record.id, record.period]
  );

  const comparedRecord = useMemo(
    () => comparableHistory.find((item) => item.id === comparePeriodId) ?? null,
    [comparableHistory, comparePeriodId]
  );

  const markdownText = useMemo(() => buildThesisMarkdown(record), [record]);

  const handleCopyMarkdown = async () => {
    if (!advocateStatus.isComplete) {
      onNotify('Vui lòng hoàn thành đủ 3 câu hỏi Tự Phản biện ở Bước 4 trước khi xuất phiếu.');
      return;
    }
    try {
      await navigator.clipboard.writeText(markdownText);
      onNotify(
        `Đã copy Markdown Phiếu Luận điểm kỳ ${record.period} — sẵn sàng dán vào Notion hoặc bản tin.`
      );
    } catch {
      onNotify('Trình duyệt không cho phép copy tự động, hãy dùng nút Tải file .md.');
    }
  };

  const handleDownloadMd = () => {
    if (!advocateStatus.isComplete) {
      onNotify('Vui lòng hoàn thành đủ 3 câu hỏi Tự Phản biện ở Bước 4 trước khi tải file.');
      return;
    }
    const safePeriod = record.period.replace(/[^0-9A-Za-z_-]/g, '-');
    triggerFileDownload(
      markdownText,
      `phieu-luan-diem-vi-mo-${safePeriod}.md`,
      'text/markdown;charset=utf-8;'
    );
    onNotify(`Đã tải file phieu-luan-diem-vi-mo-${safePeriod}.md.`);
  };

  const handlePrintPdf = () => {
    if (!advocateStatus.isComplete) {
      onNotify('Vui lòng hoàn thành đủ 3 câu hỏi Tự Phản biện ở Bước 4 trước khi in PDF.');
      return;
    }
    window.print();
  };

  const defaultBaseScenario = `Duy trì ${regime.shortTitle}: ${regime.epsPeImpact}`;
  const defaultRiskScenario = `Các điểm nghẽn chính (${
    record.keyBottleneck.trim() || 'tỷ giá / lãi suất'
  }) chuyển nặng hơn dự kiến khiến P/E toàn thị trường bị chiết khấu.`;

  return (
    <div className="fw-step-stack">
      {/* Action & Gate Toolbar (hidden in print) */}
      <div className="panel fw-export-bar no-print">
        <div>
          <h3 className="panel-title">
            Đầu ra: Phiếu Luận điểm Vĩ mô 1 Trang — Kỳ {record.period}
          </h3>
          <p className="panel-subtitle">
            Tự động tổng hợp 5 mục từ Bước 1 → Bước 4. Sẵn sàng sao chép Markdown,
            tải file `.md`, in PDF hoặc lưu lịch sử đối chiếu theo quý.
          </p>
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="btn"
            onClick={handleCopyMarkdown}
            disabled={!advocateStatus.isComplete}
            title={
              advocateStatus.isComplete
                ? 'Copy Markdown'
                : 'Cần điền đủ Bộ 3 câu hỏi Tự Phản biện ở Bước 4'
            }
          >
            <Copy size={15} />
            <span>Copy Markdown</span>
          </button>
          <button
            type="button"
            className="btn"
            onClick={handleDownloadMd}
            disabled={!advocateStatus.isComplete}
          >
            <Download size={15} />
            <span>Tải file .md</span>
          </button>
          <button
            type="button"
            className="btn"
            onClick={handlePrintPdf}
            disabled={!advocateStatus.isComplete}
          >
            <Printer size={15} />
            <span>In / Lưu PDF</span>
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={onSaveHistory}
          >
            <Save size={15} />
            <span>Lưu vào Lịch sử kỳ này</span>
          </button>
        </div>
      </div>

      {/* Mandatory Devil's Advocate Gate */}
      {!advocateStatus.isComplete && (
        <div className="panel fw-gate-alert no-print">
          <div className="fw-gate-alert-text">
            <ShieldAlert size={18} />
            <div>
              <strong>
                Chưa thể xuất phiếu: Bộ 3 Câu hỏi Tự Phản biện mới điền{' '}
                {advocateStatus.completedCount}/3
              </strong>
              <div>Thiếu: {advocateStatus.missingLabels.join(' · ')}</div>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={onJumpToStep4}
          >
            <ArrowLeft size={14} />
            <span>Quay lại Bước 4 để điền đủ</span>
          </button>
        </div>
      )}

      {/* Optional Scenario Editor (no-print helper for section 5) */}
      <section className="panel no-print">
        <div className="panel-header" style={{ marginBottom: 10 }}>
          <div>
            <h4 className="panel-title">
              Tùy chỉnh Kịch bản Cơ sở vs. Kịch bản Rủi ro (Mục 5 trên phiếu)
            </h4>
            <p className="panel-subtitle">
              Để trống nếu muốn phiếu tự điền theo Chế độ Chính sách & Điểm nghẽn đã
              chốt.
            </p>
          </div>
        </div>
        <div className="grid-2">
          <div>
            <label className="field-label" htmlFor="fw-base-scenario">
              Kịch bản Cơ sở
            </label>
            <textarea
              id="fw-base-scenario"
              className="textarea"
              rows={2}
              placeholder={defaultBaseScenario}
              value={record.baseScenarioNote ?? ''}
              onChange={(e) =>
                onChange({ ...record, baseScenarioNote: e.target.value })
              }
            />
          </div>
          <div>
            <label className="field-label" htmlFor="fw-risk-scenario">
              Kịch bản Rủi ro
            </label>
            <textarea
              id="fw-risk-scenario"
              className="textarea"
              rows={2}
              placeholder={defaultRiskScenario}
              value={record.riskScenarioNote ?? ''}
              onChange={(e) =>
                onChange({ ...record, riskScenarioNote: e.target.value })
              }
            />
          </div>
        </div>
      </section>

      {/* Printable 1-Page Macro Thesis Sheet */}
      <article className="panel fw-thesis-sheet" id="macro-thesis-print-sheet">
        <header className="fw-sheet-header">
          <div>
            <div className="fw-sheet-kicker">
              MACROLAB VN · TOP-DOWN MACRO-TO-SECTOR FRAMEWORK
            </div>
            <h2 className="fw-sheet-title">
              PHIẾU LUẬN ĐIỂM VĨ MÔ 1 TRANG — KỲ {record.period}
            </h2>
          </div>
          <div className="fw-sheet-meta">
            <span className={`pill pill-${regime.tone}`}>{regime.title}</span>
            <span className="mono fw-sheet-date">
              Cập nhật: {new Date(record.updatedAt).toLocaleDateString('vi-VN')}
            </span>
          </div>
        </header>

        {/* Section 1 */}
        <section className="fw-sheet-section">
          <h3 className="fw-sheet-sec-title">
            1. Điểm nghẽn & Động lực chính
          </h3>
          <div className="grid-2 fw-sheet-two-col">
            <div className="fw-sheet-box tone-spring">
              <div className="fw-sheet-box-label">Động lực mạnh nhất</div>
              <p>{record.keyDriver.trim() || 'Chưa cập nhật ở Bước 1.'}</p>
            </div>
            <div className="fw-sheet-box tone-stagflation">
              <div className="fw-sheet-box-label">Điểm nghẽn rủi ro lớn nhất</div>
              <p>{record.keyBottleneck.trim() || 'Chưa cập nhật ở Bước 1.'}</p>
            </div>
          </div>

          <div className="fw-sheet-redflags">
            <span className="fw-sheet-rf-label">
              Chỉ báo Red Flag đang bật ({redFlags.length}):
            </span>
            {redFlags.length > 0 ? (
              <div className="fw-tag-wrap">
                {redFlags.map((rf) => (
                  <span key={rf.id} className="pill pill-stagflation">
                    <AlertTriangle size={12} />
                    <strong>{rf.name}:</strong> {rf.value || 'Chưa nhập số liệu'}
                  </span>
                ))}
              </div>
            ) : (
              <span className="pill pill-spring">
                <CheckCircle2 size={12} />
                Không có Red Flag nổi bật
              </span>
            )}
          </div>
        </section>

        {/* Section 2 */}
        <section className="fw-sheet-section">
          <h3 className="fw-sheet-sec-title">
            2. Chế độ Chính sách & Phản ứng dự kiến
          </h3>
          <div className="fw-sheet-policy-grid">
            <div>
              <div className="fw-sheet-box-label">Chế độ điều hành lựa chọn</div>
              <div className="fw-sheet-policy-name">{regime.title}</div>
              <p className="fw-sheet-muted">
                <strong>Công cụ:</strong> {regime.tools}
              </p>
              <p className="fw-sheet-muted">
                <strong>Tác động EPS / P/E:</strong> {regime.epsPeImpact}
              </p>
            </div>
            <div>
              <div className="fw-sheet-box-label">
                Dự báo hành động NHNN & Chính phủ (1–2 quý tới)
              </div>
              <p>
                {record.policyForecast.trim() ||
                  'Chưa nhập dự báo hành động ở Bước 2.'}
              </p>
              {activeTransmissions.length > 0 && (
                <div className="fw-sheet-trans-tags">
                  <span className="fw-sheet-rf-label">
                    Truyền dẫn kích hoạt:
                  </span>{' '}
                  {activeTransmissions.map((t) => t.name).join(' · ')}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section className="fw-sheet-section">
          <h3 className="fw-sheet-sec-title">
            3. Điểm bất đồng Sell-side vs. Buy-side & Quan điểm cá nhân
          </h3>
          <div className="grid-2 fw-sheet-two-col">
            <div className="fw-sheet-box">
              <div className="fw-sheet-box-label">
                Khoảng vênh Sell-side vs. Buy-side & Lập trường riêng
              </div>
              <p>
                {record.devilsAdvocate.sellVsBuyGap.trim() ||
                  'Chưa điền ở Bước 4.'}
              </p>
            </div>
            <div className="fw-sheet-box">
              <div className="fw-sheet-box-label">
                Kiểm tra mức độ Priced-in (Phản ánh vào giá)
              </div>
              <p>
                {record.devilsAdvocate.pricedInCheck.trim() ||
                  'Chưa điền ở Bước 4.'}
              </p>
            </div>
          </div>
        </section>

        {/* Section 4 */}
        <section className="fw-sheet-section">
          <h3 className="fw-sheet-sec-title">
            4. Bảng phân bổ 3 Giỏ Ngành & Tiêu chí lọc cổ phiếu
          </h3>
          <div className="fw-matrix-table-wrap">
            <table className="indicator-table fw-thesis-table">
              <thead>
                <tr>
                  <th style={{ width: '16%' }}>Giỏ tỷ trọng</th>
                  <th style={{ width: '24%' }}>Nhóm ngành</th>
                  <th style={{ width: '32%' }}>Kênh hưởng lợi / áp lực</th>
                  <th style={{ width: '28%' }}>Tiêu chí lọc cổ phiếu</th>
                </tr>
              </thead>
              <tbody>
                {BUCKET_ORDER.flatMap((bucket) => {
                  const list = record.sectors.filter((s) => s.bucket === bucket);
                  const meta = BUCKET_META[bucket];
                  return list.map((sector) => (
                    <tr key={sector.id}>
                      <td>
                        <span className={`pill pill-${meta.tone}`}>
                          {meta.badge}
                        </span>
                      </td>
                      <td>
                        <strong>{sector.name}</strong>
                      </td>
                      <td>{sector.transmissionNote.trim() || '—'}</td>
                      <td>{sector.stockCriteria.trim() || '—'}</td>
                    </tr>
                  ));
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 5 */}
        <section className="fw-sheet-section">
          <h3 className="fw-sheet-sec-title">
            5. Kịch bản Cơ sở vs. Kịch bản Rủi ro & Invalidation Trigger
          </h3>
          <div className="grid-2 fw-sheet-two-col">
            <div className="fw-sheet-box">
              <div className="fw-sheet-box-label">Kịch bản Cơ sở</div>
              <p>{record.baseScenarioNote?.trim() || defaultBaseScenario}</p>
            </div>
            <div className="fw-sheet-box">
              <div className="fw-sheet-box-label">Kịch bản Rủi ro</div>
              <p>{record.riskScenarioNote?.trim() || defaultRiskScenario}</p>
            </div>
          </div>
          <div className="fw-trigger-box">
            <div className="fw-sheet-box-label">
              Mốc làm gãy luận điểm (Invalidation Trigger)
            </div>
            <p>
              {record.devilsAdvocate.invalidationTrigger.trim() ||
                'Chưa điền mốc làm gãy luận điểm ở Bước 4.'}
            </p>
          </div>
        </section>
      </article>

      {/* Quarterly / Period Comparison Panel (no-print) */}
      {comparableHistory.length > 0 && (
        <section className="panel no-print">
          <div className="panel-header" style={{ flexWrap: 'wrap' }}>
            <div>
              <h4 className="panel-title">
                <ArrowRightLeft
                  size={15}
                  style={{ verticalAlign: '-2px', marginRight: 6 }}
                />
                Đối chiếu nhanh với kỳ đã lưu trước đó
              </h4>
              <p className="panel-subtitle">
                So sánh sự thay đổi của Red Flag, Chế độ Chính sách và Giỏ Ưu tiên
                giữa kỳ hiện tại ({record.period}) và lịch sử.
              </p>
            </div>
            <select
              className="select"
              style={{ width: 230 }}
              aria-label="Chọn kỳ để đối chiếu"
              value={comparePeriodId}
              onChange={(e) => setComparePeriodId(e.target.value)}
            >
              <option value="">-- Chọn kỳ lịch sử để so sánh --</option>
              {comparableHistory.map((item) => (
                <option key={item.id} value={item.id}>
                  Kỳ {item.period} · {getPolicyRegimeDef(item.policyRegime).shortTitle}
                </option>
              ))}
            </select>
          </div>

          {comparedRecord && (
            <div className="grid-2">
              <div className="fw-compare-card">
                <div className="fw-sheet-box-label">
                  Kỳ hiện tại ({record.period})
                </div>
                <p>
                  <strong>Chế độ:</strong> {regime.title}
                </p>
                <p>
                  <strong>Số Red Flag:</strong> {redFlags.length}
                </p>
                <p>
                  <strong>Giỏ Ưu tiên:</strong>{' '}
                  {record.sectors
                    .filter((s) => s.bucket === 'priority')
                    .map((s) => s.name)
                    .join(', ') || 'Không có'}
                </p>
                <p>
                  <strong>Invalidation Trigger:</strong>{' '}
                  {record.devilsAdvocate.invalidationTrigger || '—'}
                </p>
              </div>
              <div className="fw-compare-card">
                <div className="fw-sheet-box-label">
                  Kỳ đối chiếu ({comparedRecord.period})
                </div>
                <p>
                  <strong>Chế độ:</strong>{' '}
                  {getPolicyRegimeDef(comparedRecord.policyRegime).title}
                </p>
                <p>
                  <strong>Số Red Flag:</strong>{' '}
                  {getRedFlagIndicators(comparedRecord).length}
                </p>
                <p>
                  <strong>Giỏ Ưu tiên:</strong>{' '}
                  {comparedRecord.sectors
                    .filter((s) => s.bucket === 'priority')
                    .map((s) => s.name)
                    .join(', ') || 'Không có'}
                </p>
                <p>
                  <strong>Invalidation Trigger:</strong>{' '}
                  {comparedRecord.devilsAdvocate.invalidationTrigger || '—'}
                </p>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
