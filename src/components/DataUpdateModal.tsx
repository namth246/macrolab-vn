import { useEffect, useState } from 'react';
import { Download, FileSpreadsheet, Plus, RefreshCw, X } from 'lucide-react';
import { triggerFileDownload } from '../engine/csvExporter';
import {
  buildVnMacroSheetTemplateCsv,
  fetchGoogleSheetCsvViaProxy,
  mergeCsvIntoIndicators,
} from '../engine/sheetImporter';
import type { MacroIndicator } from '../types/macro';

interface DataUpdateModalProps {
  indicators: MacroIndicator[];
  savedSheetUrl: string;
  onSaveSheetUrl: (url: string) => void;
  onApplyIndicators: (next: MacroIndicator[], message: string) => void;
  onClose: () => void;
}

type ModalTab = 'batch' | 'gsheet';

function computeVnStatus(
  id: string,
  val: number,
  fallback: MacroIndicator['status']
): MacroIndicator['status'] {
  if (id === 'vn-cpi') return val >= 4.5 ? 'alert' : val >= 3.8 ? 'watch' : 'safe';
  if (id === 'vn-pmi') return val < 48.5 ? 'alert' : val < 50 ? 'watch' : 'safe';
  if (id === 'vn-fx-months') return val < 3 ? 'alert' : val < 3.5 ? 'watch' : 'safe';
  if (id === 'vn-bank-npl') return val >= 3 ? 'alert' : val >= 2.3 ? 'watch' : 'safe';
  if (id === 'vn-gdp') return val < 4.5 ? 'alert' : val > 8.5 || val < 5.8 ? 'watch' : 'safe';
  if (id === 'vn-usdvnd') return val >= 26000 ? 'alert' : val >= 25300 ? 'watch' : 'safe';
  return fallback;
}

export function DataUpdateModal({
  indicators,
  savedSheetUrl,
  onSaveSheetUrl,
  onApplyIndicators,
  onClose,
}: DataUpdateModalProps) {
  const vnIndicators = indicators.filter((i) => i.region === 'VN');

  const [tab, setTab] = useState<ModalTab>('batch');
  const [periodLabel, setPeriodLabel] = useState('Q4/26');
  const [batchValues, setBatchValues] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    for (const ind of vnIndicators) {
      init[ind.id] = String(ind.value);
    }
    return init;
  });

  const [sheetUrl, setSheetUrl] = useState(savedSheetUrl);
  const [pastedCsv, setPastedCsv] = useState('');
  const [loadingSheet, setLoadingSheet] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleApplyBatch = () => {
    const label = periodLabel.trim();
    if (!label) {
      setErrorMsg('Hãy nhập tên kỳ mới (ví dụ: Q4/26, T12/26 hoặc Q1/27).');
      return;
    }

    let updatedCount = 0;
    const next = indicators.map((ind) => {
      if (ind.region !== 'VN') return ind;
      const raw = (batchValues[ind.id] ?? '').trim();
      if (!raw) return ind;
      const val = Number(raw);
      if (!Number.isFinite(val)) return ind;

      const existingIdx = ind.history.findIndex(
        (h) => h.period.toLowerCase() === label.toLowerCase()
      );
      const updatedHist =
        existingIdx >= 0
          ? ind.history.map((h, i) => (i === existingIdx ? { ...h, value: val } : h))
          : [...ind.history, { period: label, value: val }];

      const latest = updatedHist[updatedHist.length - 1];
      const prev =
        updatedHist.length >= 2 ? updatedHist[updatedHist.length - 2].value : latest.value;
      updatedCount += 1;

      return {
        ...ind,
        history: updatedHist,
        value: latest.value,
        previousValue: prev,
        period: `${latest.period} (Cập nhật nhanh)`,
        status: computeVnStatus(ind.id, latest.value, ind.status),
      };
    });

    if (updatedCount === 0) {
      setErrorMsg('Chưa có giá trị hợp lệ nào được nhập.');
      return;
    }

    onApplyIndicators(
      next,
      `Đã lưu kỳ "${label}" cho ${updatedCount} chỉ số Việt Nam — biểu đồ và chẩn đoán 4 Mùa đã cập nhật.`
    );
    onClose();
  };

  const handleDownloadTemplate = () => {
    const csv = buildVnMacroSheetTemplateCsv(indicators);
    triggerFileDownload(csv, 'mau-so-lieu-vi-mo-VN-google-sheet.csv');
  };

  const handleSyncFromGoogleSheet = async () => {
    if (!sheetUrl.trim()) {
      setErrorMsg('Hãy dán đường link Google Sheet công khai trước khi đồng bộ.');
      return;
    }
    setErrorMsg('');
    setLoadingSheet(true);
    try {
      onSaveSheetUrl(sheetUrl.trim());
      const csv = await fetchGoogleSheetCsvViaProxy(sheetUrl.trim());
      const result = mergeCsvIntoIndicators(csv, indicators, 'Google Sheet của tôi');
      const recomputed = result.updatedIndicators.map((ind) => ({
        ...ind,
        status: computeVnStatus(ind.id, ind.value, ind.status),
      }));
      onApplyIndicators(
        recomputed,
        `Đã đồng bộ thành công ${result.updatedIds.length} chỉ số (${result.rowCount} dòng kỳ) từ Google Sheet của bạn.`
      );
      onClose();
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Không đồng bộ được Google Sheet lúc này.'
      );
    } finally {
      setLoadingSheet(false);
    }
  };

  const handleImportPastedCsv = () => {
    if (!pastedCsv.trim()) {
      setErrorMsg('Hãy dán nội dung CSV vào ô bên dưới trước.');
      return;
    }
    setErrorMsg('');
    try {
      const result = mergeCsvIntoIndicators(pastedCsv, indicators, 'Nhập CSV thủ công');
      const recomputed = result.updatedIndicators.map((ind) => ({
        ...ind,
        status: computeVnStatus(ind.id, ind.value, ind.status),
      }));
      onApplyIndicators(
        recomputed,
        `Đã nạp thành công ${result.updatedIds.length} chỉ số (${result.rowCount} dòng) từ dữ liệu CSV.`
      );
      onClose();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Định dạng CSV chưa khớp mẫu.'
      );
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Cập nhật dữ liệu vĩ mô Việt Nam"
      onClick={onClose}
    >
      <div
        className="modal-card modal-card-wide"
        style={{ maxWidth: 760 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="panel-header" style={{ marginBottom: 12 }}>
          <div>
            <h3 className="panel-title" style={{ fontSize: 17 }}>
              Cập nhật Số liệu Vĩ mô Việt Nam (Kỳ mới & Google Sheet)
            </h3>
            <p className="panel-subtitle">
              Vì GSO, NHNN và S&P Global chưa mở API miễn phí, bạn có thể cập nhật cả 8 chỉ số
              VN trong 30 giây bằng Form 1 lượt hoặc kéo tự động từ Google Sheet cá nhân.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-sm btn-ghost"
            onClick={onClose}
            aria-label="Đóng hộp thoại cập nhật"
          >
            <X size={18} />
          </button>
        </div>

        <div className="subtabs" style={{ marginBottom: 16 }}>
          <button
            type="button"
            className={`subtab-btn ${tab === 'batch' ? 'active' : ''}`}
            onClick={() => {
              setTab('batch');
              setErrorMsg('');
            }}
          >
            <Plus size={14} style={{ marginRight: 5, verticalAlign: '-2px' }} />
            Cập nhật nhanh kỳ mới (1 lượt)
          </button>
          <button
            type="button"
            className={`subtab-btn ${tab === 'gsheet' ? 'active' : ''}`}
            onClick={() => {
              setTab('gsheet');
              setErrorMsg('');
            }}
          >
            <FileSpreadsheet size={14} style={{ marginRight: 5, verticalAlign: '-2px' }} />
            Đồng bộ từ Google Sheet / CSV
          </button>
        </div>

        {errorMsg && (
          <div
            style={{
              marginBottom: 12,
              padding: '9px 12px',
              borderRadius: 6,
              background: 'var(--season-stagflation-bg)',
              color: 'var(--season-stagflation)',
              fontSize: 13,
            }}
          >
            {errorMsg}
          </div>
        )}

        {tab === 'batch' && (
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginBottom: 14,
                flexWrap: 'wrap',
              }}
            >
              <label className="field-label" htmlFor="batch-period" style={{ margin: 0 }}>
                Tên kỳ mới muốn ghi nhận:
              </label>
              <input
                id="batch-period"
                className="input mono"
                style={{ width: 130 }}
                value={periodLabel}
                onChange={(e) => setPeriodLabel(e.target.value)}
                placeholder="Q4/26"
              />
              <span style={{ fontSize: 12.2, color: 'var(--ink-muted)' }}>
                (Xóa trống ô nào nếu chỉ số đó chưa có số mới)
              </span>
            </div>

            <div className="grid-2" style={{ gap: 10 }}>
              {vnIndicators.map((ind) => (
                <div
                  key={ind.id}
                  style={{
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 7,
                    padding: '9px 11px',
                    background: 'var(--bg-canvas)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 12.6,
                      marginBottom: 5,
                    }}
                  >
                    <strong>{ind.shortName}</strong>
                    <span className="mono" style={{ color: 'var(--ink-muted)' }}>
                      Gần nhất: {ind.value} {ind.unit}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <input
                      type="number"
                      step="0.01"
                      className="input mono"
                      value={batchValues[ind.id] ?? ''}
                      onChange={(e) =>
                        setBatchValues((prev) => ({
                          ...prev,
                          [ind.id]: e.target.value,
                        }))
                      }
                      aria-label={ind.name}
                    />
                    <span
                      style={{
                        fontSize: 12,
                        color: 'var(--ink-secondary)',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {ind.unit}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: 8,
                marginTop: 16,
              }}
            >
              <button type="button" className="btn" onClick={onClose}>
                Hủy
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleApplyBatch}
              >
                Lưu kỳ {periodLabel || 'mới'} cho tất cả
              </button>
            </div>
          </div>
        )}

        {tab === 'gsheet' && (
          <div style={{ display: 'grid', gap: 14 }}>
            <div className="guidance-box" style={{ margin: 0 }}>
              <strong>Quy trình 30 giây dùng Google Sheet cá nhân:</strong> (1) Bấm{' '}
              <em>Tải file mẫu CSV</em> rồi nhập lên Google Sheets → (2) Bật chia sẻ{' '}
              <em>Bất kỳ ai có đường liên kết (Người xem)</em> → (3) Dán link vào ô dưới đây.
              Từ sau bạn chỉ sửa số trên Sheet và bấm 1 nút là app tự kéo về.
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-sm"
                onClick={handleDownloadTemplate}
              >
                <Download size={14} />
                <span>Tải file mẫu Google Sheet (.csv)</span>
              </button>
            </div>

            <div>
              <label className="field-label" htmlFor="gsheet-url">
                Link Google Sheet công khai chứa bảng chỉ số VN
              </label>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  id="gsheet-url"
                  className="input"
                  value={sheetUrl}
                  onChange={(e) => setSheetUrl(e.target.value)}
                  placeholder="https://docs.google.com/spreadsheets/d/.../edit?usp=sharing"
                />
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ whiteSpace: 'nowrap' }}
                  disabled={loadingSheet}
                  onClick={handleSyncFromGoogleSheet}
                >
                  <RefreshCw size={14} />
                  <span>{loadingSheet ? 'Đang kéo...' : 'Đồng bộ Sheet'}</span>
                </button>
              </div>
            </div>

            <div
              style={{
                paddingTop: 12,
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <label className="field-label" htmlFor="paste-csv">
                Hoặc dán trực tiếp nội dung CSV (nếu chưa muốn chia sẻ link)
              </label>
              <textarea
                id="paste-csv"
                rows={4}
                className="textarea mono"
                style={{ fontSize: 12.2 }}
                value={pastedCsv}
                onChange={(e) => setPastedCsv(e.target.value)}
                placeholder={'Kỳ,vn-gdp,vn-cpi,vn-pmi,vn-policy-rate,vn-usdvnd,vn-fx-months,vn-public-debt,vn-bank-npl\nQ4/26,8.6,4.3,52.4,4.5,26100,2.3,30.0,1.9'}
              />
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
                <button
                  type="button"
                  className="btn"
                  onClick={handleImportPastedCsv}
                >
                  Nạp từ CSV đã dán
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
