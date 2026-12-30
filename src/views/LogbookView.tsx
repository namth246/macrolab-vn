import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import { Copy, Download, ExternalLink, Trash2, Upload } from 'lucide-react';
import {
  exportLogbookToCsv,
  triggerFileDownload,
} from '../engine/csvExporter';
import type { ClientStatus, EconomicSeason, LogbookEntry } from '../types/macro';

interface LogbookViewProps {
  entries: LogbookEntry[];
  onUpdateStatus: (id: string, status: ClientStatus) => void;
  onDeleteEntry: (id: string) => void;
  onReopenEntry: (entry: LogbookEntry) => void;
  onImportEntries: (imported: LogbookEntry[]) => void;
  onNotify: (msg: string) => void;
}

export function LogbookView({
  entries,
  onUpdateStatus,
  onDeleteEntry,
  onReopenEntry,
  onImportEntries,
  onNotify,
}: LogbookViewProps) {
  const [seasonFilter, setSeasonFilter] = useState<EconomicSeason | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<ClientStatus | 'all'>('all');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const filtered = useMemo(() => {
    return entries.filter((e) => {
      if (seasonFilter !== 'all' && e.season !== seasonFilter) return false;
      if (statusFilter !== 'all' && e.clientStatus !== statusFilter) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${e.eventTitle} ${e.beneficiarySectors} ${e.riskSectors} ${e.policyDirection}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [entries, seasonFilter, statusFilter, query]);

  const sentCount = entries.filter((e) => e.clientStatus === 'Đã gửi KH').length;
  const offenseCount = entries.filter((e) => e.season === 'spring').length;
  const defenseCount = entries.filter(
    (e) => e.season === 'autumn' || e.season === 'stagflation'
  ).length;

  const handleExportCsv = () => {
    const csv = exportLogbookToCsv(filtered);
    const today = new Date().toISOString().slice(0, 10);
    triggerFileDownload(csv, `nhat-ky-phan-tich-vi-mo-${today}.csv`);
    onNotify(
      `Đã xuất ${filtered.length} dòng Nhật ký ra CSV (đúng 10 cột của Google Sheet, chuẩn tiếng Việt UTF-8).`
    );
  };

  const handleExportJson = () => {
    const json = JSON.stringify(entries, null, 2);
    const today = new Date().toISOString().slice(0, 10);
    triggerFileDownload(
      json,
      `macrolab-logbook-backup-${today}.json`,
      'application/json;charset=utf-8;'
    );
    onNotify('Đã tải xuống bản sao lưu JSON toàn bộ Nhật ký.');
  };

  const handleImportJsonFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as unknown;
      if (!Array.isArray(parsed)) {
        onNotify('File JSON không đúng định dạng sao lưu Nhật ký.');
        return;
      }
      const valid = parsed.filter(
        (item): item is LogbookEntry =>
          typeof item === 'object' &&
          item !== null &&
          typeof (item as LogbookEntry).id === 'string' &&
          typeof (item as LogbookEntry).eventTitle === 'string' &&
          typeof (item as LogbookEntry).date === 'string'
      );
      if (valid.length === 0) {
        onNotify('Không tìm thấy bản ghi Nhật ký hợp lệ nào trong file.');
        return;
      }
      onImportEntries(valid);
      onNotify(`Đã nhập và gộp ${valid.length} bản ghi Nhật ký từ file sao lưu.`);
    } catch {
      onNotify('Không đọc được file JSON. Hãy chọn đúng file xuất từ nút Sao lưu JSON.');
    }
  };

  const handleCopyBrief = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      onNotify('Đã sao chép bản tin từ Nhật ký.');
    } catch {
      onNotify('Không sao chép tự động được — mở xem bản tin để copy thủ công.');
    }
  };

  return (
    <div>
      <header className="page-header">
        <div>
          <h2 className="page-title">Nhật ký Phân tích Vĩ mô & Tư vấn Khách hàng</h2>
          <p className="page-desc">
            Lưu vết toàn bộ tin tức, số liệu và chính sách bạn đã xử lý theo đúng cấu trúc
            10 cột của bảng tính Google Sheet, sẵn sàng xuất CSV bất cứ lúc nào.
          </p>
        </div>
        <div className="header-actions">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            style={{ display: 'none' }}
            onChange={handleImportJsonFile}
          />
          <button
            type="button"
            className="btn"
            onClick={() => fileInputRef.current?.click()}
            title="Nhập file JSON đã sao lưu từ thiết bị khác"
          >
            <Upload size={15} />
            <span>Nhập JSON</span>
          </button>
          <button type="button" className="btn" onClick={handleExportJson}>
            <Download size={15} />
            <span>Sao lưu JSON</span>
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleExportCsv}
          >
            <Download size={15} />
            <span>Xuất CSV khớp Google Sheet</span>
          </button>
        </div>
      </header>

      {/* Summary KPI strip mirroring Sheet Tab 2 */}
      <div className="grid-4" style={{ marginBottom: 18 }}>
        <div className="panel" style={{ padding: '14px 16px' }}>
          <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>
            Tổng số sự kiện đã ghi
          </div>
          <div className="mono" style={{ fontSize: 22, fontWeight: 700 }}>
            {entries.length}
          </div>
        </div>
        <div className="panel" style={{ padding: '14px 16px' }}>
          <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>
            Sự kiện Đã gửi KH
          </div>
          <div
            className="mono"
            style={{ fontSize: 22, fontWeight: 700, color: 'var(--accent-primary)' }}
          >
            {sentCount}
          </div>
        </div>
        <div className="panel" style={{ padding: '14px 16px' }}>
          <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>
            Kịch bản Tấn công (Xuân)
          </div>
          <div
            className="mono"
            style={{ fontSize: 22, fontWeight: 700, color: 'var(--season-spring)' }}
          >
            {offenseCount}
          </div>
        </div>
        <div className="panel" style={{ padding: '14px 16px' }}>
          <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>
            Kịch bản Phòng thủ (Thu / Đình lạm)
          </div>
          <div
            className="mono"
            style={{ fontSize: 22, fontWeight: 700, color: 'var(--season-stagflation)' }}
          >
            {defenseCount}
          </div>
        </div>
      </div>

      {/* Filters */}
      <section className="panel" style={{ marginBottom: 16 }}>
        <div className="grid-3">
          <div>
            <label className="field-label" htmlFor="log-search">
              Tìm theo sự kiện, ngành hoặc chính sách
            </label>
            <input
              id="log-search"
              className="input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ví dụ: VAT, PMI, Dầu khí, Margin..."
            />
          </div>
          <div>
            <label className="field-label" htmlFor="log-season">
              Lọc theo Mùa kinh tế
            </label>
            <select
              id="log-season"
              className="select"
              value={seasonFilter}
              onChange={(e) =>
                setSeasonFilter(e.target.value as EconomicSeason | 'all')
              }
            >
              <option value="all">Tất cả các mùa</option>
              <option value="spring">Mùa Xuân (Tấn công)</option>
              <option value="summer">Mùa Hạ (Quá nóng)</option>
              <option value="autumn">Mùa Thu (Chậm lại)</option>
              <option value="winter">Mùa Đông (Tạo đáy)</option>
              <option value="stagflation">Đình lạm (Stagflation)</option>
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="log-status">
              Lọc theo Trạng thái gửi KH
            </label>
            <select
              id="log-status"
              className="select"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as ClientStatus | 'all')
              }
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="Nháp">Nháp</option>
              <option value="Chờ rà soát">Chờ rà soát</option>
              <option value="Đã gửi KH">Đã gửi KH</option>
            </select>
          </div>
        </div>
      </section>

      {/* Logbook Table */}
      <section className="panel" style={{ padding: 0, overflow: 'hidden' }}>
        {filtered.length === 0 ? (
          <div style={{ padding: 28, textAlign: 'center', color: 'var(--ink-secondary)' }}>
            Chưa có bản ghi nào khớp bộ lọc. Bạn hãy thực hành trên Bàn A–Z rồi bấm{' '}
            <strong>Lưu vào Nhật ký</strong>.
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="indicator-table">
              <thead>
                <tr>
                  <th style={{ width: 96 }}>Ngày</th>
                  <th style={{ minWidth: 210 }}>Sự kiện / Số liệu / Chính sách</th>
                  <th style={{ minWidth: 140 }}>Tác động (AD/AS)</th>
                  <th style={{ width: 140 }}>Mùa kinh tế</th>
                  <th style={{ minWidth: 165 }}>Ngành hưởng lợi & rủi ro</th>
                  <th style={{ width: 138 }}>Trạng thái gửi KH</th>
                  <th style={{ width: 140 }}>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((entry) => (
                  <tr key={entry.id}>
                    <td className="mono" style={{ fontSize: 12.5 }}>
                      <div>{entry.date}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
                        {entry.inputType}
                      </div>
                    </td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{entry.eventTitle}</div>
                      <div style={{ fontSize: 12.3, color: 'var(--ink-secondary)' }}>
                        {entry.policyDirection}
                      </div>
                      {expandedId === entry.id && (
                        <div
                          className="guidance-box"
                          style={{ marginTop: 8, whiteSpace: 'pre-wrap' }}
                        >
                          {entry.briefText}
                        </div>
                      )}
                    </td>
                    <td style={{ fontSize: 12.8 }}>{entry.macroImpact}</td>
                    <td>
                      <span className={`pill pill-${entry.season}`}>
                        {entry.seasonLabel.split('—')[0].trim()}
                      </span>
                      <div
                        className="mono"
                        style={{
                          fontSize: 11.5,
                          color: 'var(--ink-muted)',
                          marginTop: 4,
                        }}
                      >
                        Điểm ròng: {entry.netScore > 0 ? `+${entry.netScore}` : entry.netScore}
                      </div>
                    </td>
                    <td style={{ fontSize: 12.5 }}>
                      <div>
                        <strong style={{ color: 'var(--season-spring)' }}>Ưu tiên:</strong>{' '}
                        {entry.beneficiarySectors}
                      </div>
                      <div style={{ marginTop: 2 }}>
                        <strong style={{ color: 'var(--season-stagflation)' }}>Tránh:</strong>{' '}
                        {entry.riskSectors}
                      </div>
                      <div style={{ marginTop: 2, color: 'var(--ink-secondary)' }}>
                        {entry.portfolioAndMargin}
                      </div>
                    </td>
                    <td>
                      <select
                        className="select"
                        style={{ padding: '5px 8px', fontSize: 12.5 }}
                        aria-label={`Trạng thái gửi KH cho ${entry.eventTitle}`}
                        value={entry.clientStatus}
                        onChange={(e) =>
                          onUpdateStatus(entry.id, e.target.value as ClientStatus)
                        }
                      >
                        <option value="Nháp">Nháp</option>
                        <option value="Chờ rà soát">Chờ rà soát</option>
                        <option value="Đã gửi KH">Đã gửi KH</option>
                      </select>
                    </td>
                    <td>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() =>
                            setExpandedId(expandedId === entry.id ? null : entry.id)
                          }
                        >
                          {expandedId === entry.id ? 'Ẩn tin' : 'Xem tin'}
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-ghost"
                          title="Sao chép bản tin"
                          onClick={() => handleCopyBrief(entry.briefText)}
                        >
                          <Copy size={14} />
                        </button>
                        {entry.draftSnapshot && (
                          <button
                            type="button"
                            className="btn btn-sm btn-ghost"
                            title="Mở lại trên Bàn Thực hành A–Z"
                            onClick={() => onReopenEntry(entry)}
                          >
                            <ExternalLink size={14} />
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn btn-sm btn-ghost"
                          title="Xóa bản ghi"
                          onClick={() => onDeleteEntry(entry.id)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
