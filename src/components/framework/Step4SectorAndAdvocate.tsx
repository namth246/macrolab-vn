import { useState, type DragEvent } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  GripVertical,
  Plus,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { BUCKET_META } from '../../data/macroFrameworkData';
import { validateDevilsAdvocate } from '../../engine/macroFrameworkEngine';
import type {
  MacroThesisRecord,
  SectorAllocation,
  SectorBucket,
} from '../../types/macroFramework';

interface Step4SectorAndAdvocateProps {
  record: MacroThesisRecord;
  onChange: (next: MacroThesisRecord) => void;
  onNotify: (msg: string) => void;
}

const BUCKET_ORDER: SectorBucket[] = ['priority', 'selective', 'cautious'];

export function Step4SectorAndAdvocate({
  record,
  onChange,
  onNotify,
}: Step4SectorAndAdvocateProps) {
  const [newSectorName, setNewSectorName] = useState('');
  const [newSectorBucket, setNewSectorBucket] = useState<SectorBucket>('priority');
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverBucket, setDragOverBucket] = useState<SectorBucket | null>(null);

  const advocateStatus = validateDevilsAdvocate(record);

  const updateSector = (id: string, patch: Partial<SectorAllocation>) => {
    onChange({
      ...record,
      sectors: record.sectors.map((sec) =>
        sec.id === id ? { ...sec, ...patch } : sec
      ),
    });
  };

  const handleAddSector = () => {
    const clean = newSectorName.trim();
    if (!clean) return;
    const newItem: SectorAllocation = {
      id: `sec-custom-${Date.now()}`,
      name: clean,
      bucket: newSectorBucket,
      transmissionNote: '',
      stockCriteria: '',
      isCustom: true,
    };
    onChange({
      ...record,
      sectors: [...record.sectors, newItem],
    });
    setNewSectorName('');
    onNotify(`Đã thêm ngành "${clean}" vào ${BUCKET_META[newSectorBucket].badge}.`);
  };

  const handleDeleteSector = (id: string, name: string) => {
    onChange({
      ...record,
      sectors: record.sectors.filter((sec) => sec.id !== id),
    });
    onNotify(`Đã gỡ ngành "${name}" khỏi danh sách.`);
  };

  const handleDragStart = (e: DragEvent<HTMLDivElement>, sectorId: string) => {
    setDraggingId(sectorId);
    e.dataTransfer.setData('text/plain', sectorId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>, bucket: SectorBucket) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverBucket !== bucket) {
      setDragOverBucket(bucket);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>, targetBucket: SectorBucket) => {
    e.preventDefault();
    const sectorId = e.dataTransfer.getData('text/plain') || draggingId;
    setDraggingId(null);
    setDragOverBucket(null);
    if (!sectorId) return;
    const existing = record.sectors.find((s) => s.id === sectorId);
    if (!existing || existing.bucket === targetBucket) return;
    updateSector(sectorId, { bucket: targetBucket });
  };

  const handleDragEnd = () => {
    setDraggingId(null);
    setDragOverBucket(null);
  };

  return (
    <div className="fw-step-stack">
      {/* Area A: 3 Sector Buckets */}
      <section className="panel">
        <div className="panel-header" style={{ flexWrap: 'wrap' }}>
          <div>
            <h3 className="panel-title">
              Bước 4A: Phân bổ 3 Giỏ Ngành (Kéo-thả hoặc chuyển giỏ nhanh)
            </h3>
            <p className="panel-subtitle">
              Xếp từng nhóm ngành vào giỏ tỷ trọng tương ứng với Chế độ Chính sách &
              Ma trận Truyền dẫn, kèm ghi chú kênh tác động và tiêu chí lọc cổ phiếu.
            </p>
          </div>
          <div className="fw-add-sector-bar">
            <input
              type="text"
              className="input"
              placeholder="Thêm ngành tùy chỉnh (VD: Dầu khí, CNTT, Điện...)"
              value={newSectorName}
              onChange={(e) => setNewSectorName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddSector();
                }
              }}
            />
            <select
              className="select"
              style={{ width: 145 }}
              aria-label="Chọn giỏ cho ngành mới"
              value={newSectorBucket}
              onChange={(e) =>
                setNewSectorBucket(e.target.value as SectorBucket)
              }
            >
              {BUCKET_ORDER.map((b) => (
                <option key={b} value={b}>
                  {BUCKET_META[b].badge}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={handleAddSector}
              disabled={!newSectorName.trim()}
            >
              <Plus size={14} />
              <span>Thêm ngành</span>
            </button>
          </div>
        </div>

        <div className="fw-bucket-grid">
          {BUCKET_ORDER.map((bucket) => {
            const meta = BUCKET_META[bucket];
            const items = record.sectors.filter((s) => s.bucket === bucket);
            const isOver = dragOverBucket === bucket;

            return (
              <div
                key={bucket}
                className={`fw-bucket-col tone-${meta.tone} ${
                  isOver ? 'is-drag-over' : ''
                }`}
                onDragOver={(e) => handleDragOver(e, bucket)}
                onDragLeave={() => {
                  if (dragOverBucket === bucket) setDragOverBucket(null);
                }}
                onDrop={(e) => handleDrop(e, bucket)}
              >
                <div className="fw-bucket-head">
                  <div className="fw-bucket-title-row">
                    <span className={`pill pill-${meta.tone}`}>
                      {meta.badge} ({items.length})
                    </span>
                  </div>
                  <h4 className="fw-bucket-title">{meta.title}</h4>
                  <p className="fw-bucket-desc">{meta.desc}</p>
                </div>

                <div className="fw-bucket-cards">
                  {items.length === 0 ? (
                    <div className="fw-bucket-empty">
                      Kéo thẻ ngành thả vào đây hoặc bấm nút chuyển giỏ.
                    </div>
                  ) : (
                    items.map((sector) => (
                      <div
                        key={sector.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, sector.id)}
                        onDragEnd={handleDragEnd}
                        className={`fw-sector-card ${
                          draggingId === sector.id ? 'is-dragging' : ''
                        }`}
                      >
                        <div className="fw-sector-card-top">
                          <div className="fw-sector-name-row">
                            <GripVertical
                              size={15}
                              className="fw-drag-handle"
                              aria-hidden="true"
                            />
                            <strong>{sector.name}</strong>
                          </div>
                          {sector.isCustom && (
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              style={{ padding: '2px 5px' }}
                              title="Xóa ngành tùy chỉnh"
                              onClick={() =>
                                handleDeleteSector(sector.id, sector.name)
                              }
                            >
                              <Trash2 size={13} />
                            </button>
                          )}
                        </div>

                        <div
                          className="fw-move-pills"
                          aria-label={`Chuyển giỏ cho ${sector.name}`}
                        >
                          {BUCKET_ORDER.map((target) => (
                            <button
                              key={target}
                              type="button"
                              className={`fw-move-btn tone-${BUCKET_META[target].tone} ${
                                sector.bucket === target ? 'active' : ''
                              }`}
                              onClick={() =>
                                updateSector(sector.id, { bucket: target })
                              }
                            >
                              {BUCKET_META[target].badge}
                            </button>
                          ))}
                        </div>

                        <div className="fw-sector-fields">
                          <div>
                            <label
                              className="field-label"
                              htmlFor={`tr-${sector.id}`}
                            >
                              Kênh hưởng lợi / áp lực chính
                            </label>
                            <textarea
                              id={`tr-${sector.id}`}
                              className="textarea"
                              rows={2}
                              placeholder="Tác động cụ thể lên doanh thu, biên lợi nhuận hoặc P/E..."
                              value={sector.transmissionNote}
                              onChange={(e) =>
                                updateSector(sector.id, {
                                  transmissionNote: e.target.value,
                                })
                              }
                            />
                          </div>
                          <div>
                            <label
                              className="field-label"
                              htmlFor={`crit-${sector.id}`}
                            >
                              Tiêu chí lọc cổ phiếu
                            </label>
                            <input
                              id={`crit-${sector.id}`}
                              type="text"
                              className="input"
                              placeholder="VD: CASA > 22%, Nợ ròng/VCSH < 0,5x, backlog lớn..."
                              value={sector.stockCriteria}
                              onChange={(e) =>
                                updateSector(sector.id, {
                                  stockCriteria: e.target.value,
                                })
                              }
                            />
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Area B: Devil's Advocate (Mandatory before export) */}
      <section
        className={`panel fw-advocate-panel ${
          advocateStatus.isComplete ? 'is-complete' : 'is-incomplete'
        }`}
      >
        <div className="panel-header" style={{ flexWrap: 'wrap' }}>
          <div>
            <h3 className="panel-title">
              Bước 4B: Bộ 3 Câu hỏi Tự Phản biện (Devil&apos;s Advocate — Bắt buộc)
            </h3>
            <p className="panel-subtitle">
              Chống bẫy đồng thuận (consensus trap) và định nghĩa rõ điều kiện sai
              trước khi xuất Phiếu Luận điểm 1 Trang.
            </p>
          </div>
          {advocateStatus.isComplete ? (
            <span className="pill pill-spring">
              <CheckCircle2 size={14} />
              Hoàn thành 3/3 — Đủ điều kiện xuất phiếu
            </span>
          ) : (
            <span className="pill pill-stagflation">
              <ShieldAlert size={14} />
              Đã điền {advocateStatus.completedCount}/3 (Bắt buộc đủ 3/3)
            </span>
          )}
        </div>

        <div className="fw-advocate-grid">
          <div className="fw-advocate-item">
            <label className="field-label" htmlFor="da-priced-in">
              1. Priced-in (Mức độ phản ánh vào giá) *
            </label>
            <p className="fw-advocate-prompt">
              Câu chuyện này đã được số đông CTCK nói 2–3 tháng qua và cổ phiếu đã
              chạy trước chưa?
            </p>
            <textarea
              id="da-priced-in"
              className="textarea"
              rows={3}
              placeholder="Đánh giá mức tăng giá gần đây, định giá P/E – P/B so với trung bình lịch sử và vùng mua an toàn..."
              value={record.devilsAdvocate.pricedInCheck}
              onChange={(e) =>
                onChange({
                  ...record,
                  devilsAdvocate: {
                    ...record.devilsAdvocate,
                    pricedInCheck: e.target.value,
                  },
                })
              }
            />
          </div>

          <div className="fw-advocate-item">
            <label className="field-label" htmlFor="da-sell-buy">
              2. Khoảng vênh Sell-side vs. Buy-side *
            </label>
            <p className="fw-advocate-prompt">
              CTCK đang lạc quan gì, còn Quỹ/Tổ chức quốc tế đang cảnh báo rủi ro
              gì? Quan điểm cá nhân nghiêng về bên nào?
            </p>
            <textarea
              id="da-sell-buy"
              className="textarea"
              rows={3}
              placeholder="So sánh kỳ vọng của báo cáo CTCK trong nước với góc nhìn thận trọng của các quỹ/tổ chức quốc tế và chốt lập trường riêng..."
              value={record.devilsAdvocate.sellVsBuyGap}
              onChange={(e) =>
                onChange({
                  ...record,
                  devilsAdvocate: {
                    ...record.devilsAdvocate,
                    sellVsBuyGap: e.target.value,
                  },
                })
              }
            />
          </div>

          <div className="fw-advocate-item">
            <label className="field-label" htmlFor="da-trigger">
              3. Invalidation Trigger (Mốc làm gãy luận điểm) *
            </label>
            <p className="fw-advocate-prompt">
              Nếu biến số X vượt mốc Y thì sẽ đổi quan điểm và cơ cấu lại danh mục
              ngay?
            </p>
            <textarea
              id="da-trigger"
              className="textarea"
              rows={3}
              placeholder="Nêu cụ thể con số ngưỡng (VD: US10Y > 5,1%, DXY > 107, USD/VND vượt 26.500, NHNN tăng lãi suất điều hành)..."
              value={record.devilsAdvocate.invalidationTrigger}
              onChange={(e) =>
                onChange({
                  ...record,
                  devilsAdvocate: {
                    ...record.devilsAdvocate,
                    invalidationTrigger: e.target.value,
                  },
                })
              }
            />
          </div>
        </div>

        {!advocateStatus.isComplete && (
          <div className="fw-warning-strip">
            <AlertTriangle size={15} />
            <span>
              Còn thiếu: {advocateStatus.missingLabels.join(' · ')}. Cần hoàn thiện
              đủ 3 câu hỏi trước khi Copy/Tải/In Phiếu Luận điểm.
            </span>
          </div>
        )}
      </section>
    </div>
  );
}
