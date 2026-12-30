import { useMemo, useState } from 'react';
import { SbvCorridorLab } from '../components/SbvCorridorLab';
import { YieldCurveLab } from '../components/YieldCurveLab';
import {
  GLOSSARY_ITEMS,
  HISTORICAL_CRISES,
  LEARNING_STAGES,
  SECTOR_PROFILES,
  VIETNAM_MILESTONES,
} from '../data/curriculum';

type KnowledgeTab = 'stages' | 'sectors' | 'history' | 'glossary';

export function KnowledgeMapView() {
  const [subTab, setSubTab] = useState<KnowledgeTab>('stages');
  const [selectedStage, setSelectedStage] = useState<number>(1);
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [glossaryStageFilter, setGlossaryStageFilter] = useState<number | 'all'>('all');

  const activeStage =
    LEARNING_STAGES.find((s) => s.stage === selectedStage) ?? LEARNING_STAGES[0];

  const filteredGlossary = useMemo(() => {
    return GLOSSARY_ITEMS.filter((item) => {
      if (glossaryStageFilter !== 'all' && item.stage !== glossaryStageFilter) {
        return false;
      }
      if (glossaryQuery.trim()) {
        const q = glossaryQuery.toLowerCase();
        return `${item.term} ${item.shortCode} ${item.definition} ${item.brokerUsage}`
          .toLowerCase()
          .includes(q);
      }
      return true;
    });
  }, [glossaryQuery, glossaryStageFilter]);

  return (
    <div>
      <header className="page-header">
        <div>
          <h2 className="page-title">Bản đồ Kiến thức Kinh tế Vĩ mô</h2>
          <p className="page-desc">
            Tra cứu nhanh toàn bộ lộ trình 5 giai đoạn (bản tích hợp 36 bài học chuyên sâu),
            Hành lang lãi suất 6 công cụ NHNN, Đường cong lợi suất, ma trận 6 nhóm ngành,
            3 cuộc khủng hoảng lịch sử, 8 bước ngoặt VN và 16 thuật ngữ cốt lõi.
          </p>
        </div>
      </header>

      <div className="subtabs" role="tablist">
        <button
          type="button"
          className={`subtab-btn ${subTab === 'stages' ? 'active' : ''}`}
          onClick={() => setSubTab('stages')}
        >
          Lộ trình 5 Giai đoạn
        </button>
        <button
          type="button"
          className={`subtab-btn ${subTab === 'sectors' ? 'active' : ''}`}
          onClick={() => setSubTab('sectors')}
        >
          Ma trận 6 Nhóm ngành (Bước E)
        </button>
        <button
          type="button"
          className={`subtab-btn ${subTab === 'history' ? 'active' : ''}`}
          onClick={() => setSubTab('history')}
        >
          3 Khủng hoảng & 8 Bước ngoặt VN
        </button>
        <button
          type="button"
          className={`subtab-btn ${subTab === 'glossary' ? 'active' : ''}`}
          onClick={() => setSubTab('glossary')}
        >
          16 Thuật ngữ Cốt lõi
        </button>
      </div>

      {/* TAB 1: 5 Learning Stages */}
      {subTab === 'stages' && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(240px, 0.42fr) minmax(0, 1fr)',
            gap: 18,
            alignItems: 'start',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {LEARNING_STAGES.map((st) => (
              <button
                key={st.stage}
                type="button"
                className="panel"
                style={{
                  textAlign: 'left',
                  padding: '13px 15px',
                  borderColor:
                    selectedStage === st.stage
                      ? 'var(--accent-primary)'
                      : 'var(--border-subtle)',
                  background:
                    selectedStage === st.stage ? 'var(--accent-soft)' : '#ffffff',
                }}
                onClick={() => setSelectedStage(st.stage)}
              >
                <div
                  className="mono"
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: 'var(--accent-primary)',
                    marginBottom: 3,
                  }}
                >
                  Giai đoạn {st.stage}
                </div>
                <div style={{ fontWeight: 650, fontSize: 13.8 }}>{st.title}</div>
                <div style={{ fontSize: 12.2, color: 'var(--ink-secondary)', marginTop: 2 }}>
                  {st.subtitle}
                </div>
              </button>
            ))}
          </div>

          <section className="panel">
            <div style={{ marginBottom: 14 }}>
              <span className="pill pill-neutral">Giai đoạn {activeStage.stage} / 5</span>
              <h3 style={{ margin: '8px 0 4px', fontSize: 20 }}>{activeStage.title}</h3>
              <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>
                {activeStage.summary}
              </p>
            </div>

            <div style={{ display: 'grid', gap: 14 }}>
              {activeStage.topics.map((topic) => (
                <div
                  key={topic.heading}
                  style={{
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 8,
                    padding: '14px 16px',
                    background: 'var(--bg-canvas)',
                  }}
                >
                  <h4 style={{ margin: '0 0 6px', fontSize: 15 }}>{topic.heading}</h4>
                  {topic.formula && (
                    <div className="formula-bar">{topic.formula}</div>
                  )}
                  <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
                    {topic.bullets.map((b) => (
                      <li key={b} style={{ marginBottom: 5, fontSize: 13.6 }}>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: 16,
                padding: '12px 14px',
                borderRadius: 8,
                background: 'var(--accent-soft)',
                borderLeft: '4px solid var(--accent-primary)',
                fontSize: 13.6,
              }}
            >
              <strong>Điểm cốt lõi Giai đoạn {activeStage.stage}:</strong>{' '}
              {activeStage.keyTakeaway}
            </div>

            {activeStage.stage === 3 && (
              <div style={{ marginTop: 16 }}>
                <SbvCorridorLab />
              </div>
            )}

            {activeStage.stage === 5 && (
              <div style={{ marginTop: 16 }}>
                <YieldCurveLab />
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 2: 6-Sector Reference Matrix */}
      {subTab === 'sectors' && (
        <section className="panel" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table className="indicator-table">
              <thead>
                <tr>
                  <th style={{ width: 200 }}>Nhóm ngành / Cổ phiếu</th>
                  <th>Giai đoạn / Tín hiệu hưởng lợi mạnh nhất</th>
                  <th>Giai đoạn / Tín hiệu chịu áp lực lớn nhất</th>
                  <th>Lưu ý cốt lõi khi tư vấn khách hàng</th>
                </tr>
              </thead>
              <tbody>
                {SECTOR_PROFILES.map((sec) => (
                  <tr key={sec.id}>
                    <td>
                      <div style={{ fontWeight: 650 }}>{sec.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 2 }}>
                        {sec.examples}
                      </div>
                    </td>
                    <td style={{ fontSize: 13.2 }}>{sec.favorableSignal}</td>
                    <td style={{ fontSize: 13.2 }}>{sec.pressureSignal}</td>
                    <td style={{ fontSize: 13.2, color: 'var(--ink-secondary)' }}>
                      {sec.advisoryNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 3: 3 Historical Crises & 8 Vietnam Milestones */}
      {subTab === 'history' && (
        <div style={{ display: 'grid', gap: 18 }}>
          <section className="panel">
            <h3 className="panel-title" style={{ marginBottom: 12 }}>
              3 Cuộc Khủng hoảng Lịch sử & Bài học Quản trị Rủi ro
            </h3>
            <div className="grid-3">
              {HISTORICAL_CRISES.map((c) => (
                <div
                  key={c.year}
                  style={{
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 8,
                    padding: '14px 16px',
                    background: 'var(--bg-canvas)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <div>
                    <span className="check-code">{c.year}</span>
                    <h4 style={{ margin: '6px 0 0', fontSize: 15 }}>{c.name}</h4>
                  </div>
                  <div style={{ fontSize: 13 }}>
                    <strong>Nguyên nhân:</strong> {c.rootCause}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>
                    <strong>Hệ quả:</strong> {c.impact}
                  </div>
                  <div
                    style={{
                      fontSize: 12.8,
                      paddingTop: 8,
                      borderTop: '1px solid var(--border-subtle)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <strong>Bài học vĩ mô:</strong> {c.lesson}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="panel">
            <h3 className="panel-title" style={{ marginBottom: 4 }}>
              8 Bước ngoặt của Kinh tế Việt Nam (1975 → 2030+)
            </h3>
            <p className="panel-subtitle" style={{ marginBottom: 14 }}>
              Hiểu cấu trúc mở đường ống vốn và lý do thị trường chứng khoán trở thành
              &ldquo;bình thông nhau&rdquo; quan trọng song song với bất động sản.
            </p>
            <div className="timeline-list">
              {VIETNAM_MILESTONES.map((m) => (
                <div key={m.period} className="timeline-item">
                  <div className="timeline-period">{m.period}</div>
                  <div style={{ fontWeight: 650, margin: '2px 0 4px' }}>
                    {m.title}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>
                    {m.summary}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 4: 15 Core Glossary Terms */}
      {subTab === 'glossary' && (
        <div>
          <section className="panel" style={{ marginBottom: 16 }}>
            <div className="grid-2">
              <div>
                <label className="field-label" htmlFor="gloss-search">
                  Tìm nhanh thuật ngữ (GDP, CPI, PMI, NIM, FDI, Stagflation...)
                </label>
                <input
                  id="gloss-search"
                  className="input"
                  value={glossaryQuery}
                  onChange={(e) => setGlossaryQuery(e.target.value)}
                  placeholder="Gõ từ khóa cần tra..."
                />
              </div>
              <div>
                <label className="field-label" htmlFor="gloss-stage">
                  Lọc theo Giai đoạn
                </label>
                <select
                  id="gloss-stage"
                  className="select"
                  value={glossaryStageFilter}
                  onChange={(e) =>
                    setGlossaryStageFilter(
                      e.target.value === 'all' ? 'all' : Number(e.target.value)
                    )
                  }
                >
                  <option value="all">Tất cả 16 thuật ngữ</option>
                  <option value={1}>Giai đoạn 1: Nền tảng, Tiền tệ & Tài khóa</option>
                  <option value={2}>Giai đoạn 2: Mô hình AD–AS & Stagflation</option>
                  <option value={3}>Giai đoạn 3: MB–M2, Hành lang 6 công cụ & Bộ ba bất khả thi</option>
                  <option value={5}>Giai đoạn 5: Đường cong lợi suất & Thị trường vốn</option>
                </select>
              </div>
            </div>
          </section>

          <div className="grid-2">
            {filteredGlossary.map((g) => (
              <section key={g.term} className="panel">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    marginBottom: 6,
                  }}
                >
                  <strong style={{ fontSize: 14.8 }}>{g.term}</strong>
                  <span className="check-code">{g.shortCode}</span>
                </div>
                <p style={{ margin: '0 0 8px', fontSize: 13.3 }}>{g.definition}</p>
                <div className="guidance-box" style={{ marginBottom: 0 }}>
                  <strong>Ứng dụng tư vấn chứng khoán:</strong> {g.brokerUsage}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
