import { Check, Power, SlidersHorizontal } from 'lucide-react';
import {
  CHANNEL_LABELS,
  TRANSMISSION_VARIABLES,
} from '../../data/macroFrameworkData';
import type {
  MacroThesisRecord,
  TransmissionChannel,
} from '../../types/macroFramework';

interface Step3TransmissionMatrixProps {
  record: MacroThesisRecord;
  onChange: (next: MacroThesisRecord) => void;
}

const ALL_CHANNELS: TransmissionChannel[] = ['top_line', 'margin', 'valuation'];

export function Step3TransmissionMatrix({
  record,
  onChange,
}: Step3TransmissionMatrixProps) {
  const activeCount = record.activeTransmissionIds.length;

  const toggleVariable = (id: string) => {
    const isActive = record.activeTransmissionIds.includes(id);
    const nextIds = isActive
      ? record.activeTransmissionIds.filter((item) => item !== id)
      : [...record.activeTransmissionIds, id];
    onChange({
      ...record,
      activeTransmissionIds: nextIds,
    });
  };

  const updateNote = (id: string, note: string) => {
    onChange({
      ...record,
      transmissionNotes: {
        ...record.transmissionNotes,
        [id]: note,
      },
    });
  };

  const toggleAll = () => {
    const allIds = TRANSMISSION_VARIABLES.map((v) => v.id);
    const nextIds =
      activeCount === allIds.length ? [] : allIds;
    onChange({
      ...record,
      activeTransmissionIds: nextIds,
    });
  };

  const channelCounts = ALL_CHANNELS.map((ch) => ({
    channel: ch,
    count: TRANSMISSION_VARIABLES.filter(
      (v) =>
        record.activeTransmissionIds.includes(v.id) &&
        v.channels.includes(ch)
    ).length,
  }));

  return (
    <div className="fw-step-stack">
      <div className="panel fw-summary-bar">
        <div>
          <h3 className="panel-title">
            Bước 3: Ma trận Truyền dẫn vào Báo cáo Tài chính (Transmission Matrix)
          </h3>
          <p className="panel-subtitle">
            Bật các biến số vĩ mô đang hoạt động trong kỳ để theo dõi đường truyền
            tác động qua 3 cửa ngõ: <strong>Doanh thu (Top-line)</strong>,{' '}
            <strong>Biên lợi nhuận (Margin)</strong> và{' '}
            <strong>Định giá (P/E)</strong>.
          </p>
        </div>
        <div className="fw-summary-pills">
          {channelCounts.map(({ channel, count }) => (
            <span
              key={channel}
              className={`pill ${CHANNEL_LABELS[channel].toneClass}`}
            >
              {CHANNEL_LABELS[channel].shortLabel}: {count}
            </span>
          ))}
          <button
            type="button"
            className="btn btn-sm"
            onClick={toggleAll}
          >
            <SlidersHorizontal size={13} />
            <span>
              {activeCount === TRANSMISSION_VARIABLES.length
                ? 'Tắt tất cả'
                : 'Bật tất cả'}
            </span>
          </button>
        </div>
      </div>

      {/* Interactive Matrix */}
      <div className="panel fw-matrix-panel">
        <div className="fw-matrix-table-wrap">
          <table className="indicator-table fw-matrix-table">
            <thead>
              <tr>
                <th style={{ width: '110px' }}>Kích hoạt</th>
                <th style={{ width: '22%' }}>Biến số vĩ mô</th>
                <th style={{ width: '19%' }}>3 Cửa ngõ BCTC</th>
                <th style={{ width: '24%' }}>Nhóm Hưởng lợi</th>
                <th style={{ width: '24%' }}>Nhóm Chịu áp lực</th>
              </tr>
            </thead>
            <tbody>
              {TRANSMISSION_VARIABLES.map((item) => {
                const isActive = record.activeTransmissionIds.includes(item.id);

                return (
                  <tr
                    key={item.id}
                    className={`fw-matrix-row ${isActive ? 'is-active' : ''}`}
                  >
                    <td>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={isActive}
                        className={`fw-toggle-btn ${isActive ? 'on' : ''}`}
                        onClick={() => toggleVariable(item.id)}
                      >
                        {isActive ? <Check size={13} /> : <Power size={13} />}
                        <span>{isActive ? 'Đang bật' : 'Tắt'}</span>
                      </button>
                    </td>
                    <td>
                      <div className="fw-matrix-var-name">{item.name}</div>
                      <div className="fw-matrix-channel-sub">
                        Kênh chính: {item.channelSummary}
                      </div>
                    </td>
                    <td>
                      <div className="fw-tag-wrap">
                        {ALL_CHANNELS.map((ch) => {
                          const hit = item.channels.includes(ch);
                          return (
                            <span
                              key={ch}
                              className={`pill ${
                                hit
                                  ? CHANNEL_LABELS[ch].toneClass
                                  : 'pill-neutral fw-channel-muted'
                              }`}
                            >
                              {CHANNEL_LABELS[ch].shortLabel}
                            </span>
                          );
                        })}
                      </div>
                    </td>
                    <td>
                      <span className="fw-benefit-text">
                        {item.beneficiaries}
                      </span>
                    </td>
                    <td>
                      <span className="fw-pressure-text">{item.pressured}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Custom notes for active transmission variables */}
        <div className="fw-active-notes-block">
          <div className="panel-header" style={{ marginBottom: 10 }}>
            <div>
              <h4 className="panel-title">
                Ghi chú tác động riêng cho các biến số đang kích hoạt ({activeCount})
              </h4>
              <p className="panel-subtitle">
                Ghi lại sắc thái cụ thể của kỳ phân tích này (ví dụ phân hóa trong
                nội bộ ngành, doanh nghiệp nào chịu ảnh hưởng mạnh nhất).
              </p>
            </div>
          </div>

          {activeCount === 0 ? (
            <div className="fw-empty-hint">
              Hãy bật ít nhất 1 biến số vĩ mô ở bảng trên để bổ sung ghi chú truyền
              dẫn vào Phiếu Luận điểm.
            </div>
          ) : (
            <div className="grid-2">
              {TRANSMISSION_VARIABLES.filter((v) =>
                record.activeTransmissionIds.includes(v.id)
              ).map((item) => (
                <div key={item.id} className="fw-note-card">
                  <div className="fw-note-card-head">
                    <strong>{item.name}</strong>
                    <span className="pill pill-neutral">{item.channelSummary}</span>
                  </div>
                  <textarea
                    className="textarea"
                    rows={2}
                    placeholder={item.defaultNote}
                    value={record.transmissionNotes[item.id] ?? ''}
                    onChange={(e) => updateNote(item.id, e.target.value)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
