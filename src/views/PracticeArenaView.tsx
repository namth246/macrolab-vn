import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { AdAsChart } from '../components/AdAsChart';
import { SbvCorridorLab } from '../components/SbvCorridorLab';
import { YieldCurveLab } from '../components/YieldCurveLab';
import {
  DISCUSSION_PROMPTS,
  MONETARY_REFLEX_DRILLS,
  QUARTERLY_DRILL_CASES,
  QUIZ_QUESTIONS,
} from '../data/quizzes';
import { requestAiFeedback } from '../engine/aiAdvisorClient';
import {
  calcDebtSustainability,
  calcMoneyMultiplier,
  calcMoneySupplyM2,
  calcRealInterestRate,
  evaluateBondChecklist,
} from '../engine/calculators';
import { SEASON_PROFILES } from '../engine/scoringEngine';
import type {
  AiConfig,
  EconomicSeason,
  MacroShiftState,
} from '../types/macro';

interface PracticeArenaViewProps {
  quizAnswers: Record<number, number>;
  onAnswerQuiz: (questionId: number, optionIndex: number) => void;
  onResetQuiz: () => void;
  discussionNotes: Record<number, string>;
  onChangeDiscussionNote: (id: number, text: string) => void;
  aiConfig: AiConfig;
  onOpenAiSettings: () => void;
  onNotify: (msg: string) => void;
}

type PracticeTab = 'drill' | 'quiz' | 'discussion' | 'calculators';

const SHOCK_PRESETS: {
  label: string;
  desc: string;
  shifts: MacroShiftState;
}[] = [
  {
    label: 'Giảm thuế VAT / Kích cầu (AD phải)',
    desc: 'Tăng sức mua tiêu dùng (C) -> Sản lượng Y tăng, giá tăng nhẹ.',
    shifts: { adShift: 1, srasShift: 0, lrasShift: 0 },
  },
  {
    label: 'Giá dầu +20% / Sốc chi phí (SRAS trái)',
    desc: 'Chi phí đầu vào tăng vọt -> Giá P tăng nhưng sản lượng Y giảm (Đình lạm).',
    shifts: { adShift: 0, srasShift: -1, lrasShift: 0 },
  },
  {
    label: 'NHTW nâng lãi suất hạ nhiệt (AD trái)',
    desc: 'Chi phí vốn tăng làm giảm C & I -> Lạm phát dịu xuống, Y chậm lại.',
    shifts: { adShift: -1, srasShift: 0, lrasShift: 0 },
  },
  {
    label: 'Hạ tầng + Công nghệ AI (LRAS mở rộng)',
    desc: 'Nâng năng lực sản xuất bền vững dài hạn -> Tăng trưởng không gây lạm phát.',
    shifts: { adShift: 1, srasShift: 1, lrasShift: 1 },
  },
];

const SEASON_CHOICES: EconomicSeason[] = [
  'spring',
  'summer',
  'autumn',
  'winter',
  'stagflation',
];

export function PracticeArenaView({
  quizAnswers,
  onAnswerQuiz,
  onResetQuiz,
  discussionNotes,
  onChangeDiscussionNote,
  aiConfig,
  onOpenAiSettings,
  onNotify,
}: PracticeArenaViewProps) {
  const [subTab, setSubTab] = useState<PracticeTab>('drill');

  // Quarterly Drill & 60s Monetary Reflex state
  const [drillPicks, setDrillPicks] = useState<Record<string, EconomicSeason>>({});
  const [reflexPicks, setReflexPicks] = useState<Record<string, number>>({});

  // Discussion hint reveal & optional AI critique
  const [revealedHints, setRevealedHints] = useState<Record<number, boolean>>({});
  const [aiCritiques, setAiCritiques] = useState<Record<number, string>>({});
  const [aiBusyId, setAiBusyId] = useState<number | null>(null);

  // Shock Lab & Calculators state
  const [labShifts, setLabShifts] = useState<MacroShiftState>({
    adShift: 0,
    srasShift: 0,
    lrasShift: 0,
  });

  // Calc 1: Real rate
  const [nomRate, setNomRate] = useState(5.5);
  const [cpiRate, setCpiRate] = useState(4.0);
  const realRateRes = calcRealInterestRate(nomRate, cpiRate);

  // Calc 2: Money multiplier & MB/M2 mode
  const [moneyMode, setMoneyMode] = useState<'m2' | 'rounds'>('m2');
  const [cashC, setCashC] = useState(1000);
  const [reservesR, setReservesR] = useState(2000);
  const [depositsD, setDepositsD] = useState(10000);
  const [bankRunInjection, setBankRunInjection] = useState(0);
  const m2Res = calcMoneySupplyM2(cashC, reservesR, depositsD, bankRunInjection);

  const [depositM, setDepositM] = useState(200);
  const [reservePct, setReservePct] = useState(5);
  const [rounds, setRounds] = useState(4);
  const multRes = calcMoneyMultiplier(depositM, reservePct, rounds);

  // Calc 3: Debt sustainability
  const [bondNom, setBondNom] = useState(8);
  const [debtCpi, setDebtCpi] = useState(6);
  const [realGdp, setRealGdp] = useState(5);
  const [debtRatio, setDebtRatio] = useState(37);
  const [primaryBal, setPrimaryBal] = useState(0);
  const debtRes = calcDebtSustainability(
    bondNom,
    debtCpi,
    realGdp,
    debtRatio,
    primaryBal
  );

  // Calc 4: Bond 5-criteria
  const [bondScores, setBondScores] = useState({
    issuerReputation: 4,
    collateralCashflow: 4,
    fundPurpose: 4,
    tenorAndRate: 4,
    liquidity: 3,
  });
  const bondRes = evaluateBondChecklist(bondScores);

  const answeredCount = Object.keys(quizAnswers).length;
  const correctCount = QUIZ_QUESTIONS.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  const renderArrow = (dir: 'up' | 'down' | 'flat') => {
    if (dir === 'up')
      return <ArrowUp size={15} style={{ color: 'var(--season-summer)' }} />;
    if (dir === 'down')
      return <ArrowDown size={15} style={{ color: 'var(--accent-primary)' }} />;
    return <ArrowRight size={15} style={{ color: 'var(--ink-muted)' }} />;
  };

  const handleAiCritiqueDiscussion = async (
    id: number,
    promptText: string,
    userAnswer: string
  ) => {
    if (!aiConfig.apiKey.trim()) {
      onOpenAiSettings();
      return;
    }
    if (!userAnswer.trim()) {
      onNotify('Hãy viết trước lập luận của bạn rồi bấm phản biện.');
      return;
    }
    setAiBusyId(id);
    try {
      const reply = await requestAiFeedback(
        aiConfig,
        'Bạn là cố vấn đào tạo phân tích kinh tế vĩ mô cho môi giới chứng khoán. Hãy chấm và phản biện câu trả lời của học viên trong 5–7 dòng: nhận xét điểm đúng, chỉ ra mắt xích nhân quả còn thiếu và gợi ý cách diễn đạt thuyết phục hơn với khách hàng.',
        `Câu hỏi: ${promptText}\n\nBài làm của học viên:\n${userAnswer}`
      );
      setAiCritiques((prev) => ({ ...prev, [id]: reply }));
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Không kết nối được AI lúc này.'
      );
    } finally {
      setAiBusyId(null);
    }
  };

  return (
    <div>
      <header className="page-header">
        <div>
          <h2 className="page-title">Đấu trường Luyện Phản xạ & Máy tính Vĩ mô</h2>
          <p className="page-desc">
            Luyện bài tập 2 phút mỗi quý, tự kiểm tra 12 câu hỏi gốc (bản 36 bài), viết
            luận điểm 5 câu thảo luận tổng hợp và thực hành trên 3 phòng thí nghiệm + 4 máy tính.
          </p>
        </div>
      </header>

      <div className="subtabs" role="tablist">
        <button
          type="button"
          className={`subtab-btn ${subTab === 'drill' ? 'active' : ''}`}
          onClick={() => setSubTab('drill')}
        >
          Phản xạ 60s Tiền tệ & Bài 2 phút/quý
        </button>
        <button
          type="button"
          className={`subtab-btn ${subTab === 'quiz' ? 'active' : ''}`}
          onClick={() => setSubTab('quiz')}
        >
          Tự kiểm tra 12 câu ({correctCount}/{QUIZ_QUESTIONS.length})
        </button>
        <button
          type="button"
          className={`subtab-btn ${subTab === 'discussion' ? 'active' : ''}`}
          onClick={() => setSubTab('discussion')}
        >
          5 Câu thảo luận tổng hợp
        </button>
        <button
          type="button"
          className={`subtab-btn ${subTab === 'calculators' ? 'active' : ''}`}
          onClick={() => setSubTab('calculators')}
        >
          3 Phòng thí nghiệm & 4 Máy tính
        </button>
      </div>

      {/* TAB 1: 2-Minute Quarterly Drill + 60s Monetary-FX-Bond Reflex */}
      {subTab === 'drill' && (
        <div style={{ display: 'grid', gap: 22 }}>
          <section>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 8,
                marginBottom: 12,
              }}
            >
              <div>
                <h3 className="panel-title">
                  Phần A — Phản xạ 60 giây: Tin Tiền tệ, Tỷ giá & Trái phiếu (5 tình huống nghề môi giới)
                </h3>
                <p className="panel-subtitle">
                  Ứng dụng trực tiếp Hành lang 6 công cụ, MB vs. M2, Đường cong lợi suất, giá trái phiếu và bẫy lãi vay thấp vào câu hỏi thực tế của khách hàng.
                </p>
              </div>
              <span className="pill pill-neutral">
                Đúng{' '}
                {
                  MONETARY_REFLEX_DRILLS.filter(
                    (d) => reflexPicks[d.id] === d.correctIndex
                  ).length
                }
                /{MONETARY_REFLEX_DRILLS.length} tình huống
              </span>
            </div>

            <div style={{ display: 'grid', gap: 12 }}>
              {MONETARY_REFLEX_DRILLS.map((drill, idx) => {
                const picked = reflexPicks[drill.id];
                const isAnswered = picked !== undefined;
                return (
                  <div key={drill.id} className="panel">
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        marginBottom: 8,
                      }}
                    >
                      <span className="check-code">Tình huống {idx + 1}</span>
                      <span className="pill pill-neutral">{drill.tag}</span>
                    </div>
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: 14,
                        marginBottom: 10,
                      }}
                    >
                      {drill.situation}
                    </div>
                    <div>
                      {drill.options.map((opt, optIdx) => {
                        let cls = 'quiz-option';
                        if (isAnswered) {
                          if (optIdx === drill.correctIndex) cls += ' correct';
                          else if (optIdx === picked) cls += ' wrong';
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            className={cls}
                            onClick={() =>
                              setReflexPicks((prev) => ({
                                ...prev,
                                [drill.id]: optIdx,
                              }))
                            }
                          >
                            <span className="mono" style={{ fontWeight: 600 }}>
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {isAnswered && (
                      <div
                        className="guidance-box"
                        style={{ marginTop: 8, marginBottom: 0 }}
                      >
                        <strong>Giải thích thực chiến:</strong> {drill.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <section>
            <h3 className="panel-title" style={{ marginBottom: 4 }}>
              Phần B — Bài tập 2 phút mỗi quý: Đọc 3 chỉ số đoán 4 Mùa (4 bộ số liệu)
            </h3>
            <p className="panel-subtitle" style={{ marginBottom: 12 }}>
              Quan sát mũi tên xu hướng GDP – CPI – Lãi suất kết hợp PMI để chốt nhanh Mùa kinh tế và tư thế danh mục.
            </p>
            <div className="grid-2">
          {QUARTERLY_DRILL_CASES.map((item) => {
            const picked = drillPicks[item.id];
            const isCorrect = picked === item.correctSeason;
            return (
              <section key={item.id} className="panel">
                <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 4 }}>
                  {item.periodLabel}
                </div>
                <h3 className="panel-title" style={{ marginBottom: 12 }}>
                  {item.title}
                </h3>

                <div
                  style={{
                    display: 'grid',
                    gap: 8,
                    padding: '10px 12px',
                    borderRadius: 6,
                    background: 'var(--bg-canvas)',
                    marginBottom: 12,
                    fontSize: 13.2,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {renderArrow(item.metrics.gdpArrow)}
                    <strong>GDP thực:</strong> {item.metrics.gdpText}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {renderArrow(item.metrics.cpiArrow)}
                    <strong>Lạm phát (CPI):</strong> {item.metrics.cpiText}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {renderArrow(item.metrics.rateArrow)}
                    <strong>Lãi suất điều hành:</strong> {item.metrics.rateText}
                  </div>
                  <div>
                    <strong>PMI sản xuất:</strong>{' '}
                    <span className="mono">{item.metrics.pmiValue}</span> điểm{' '}
                    ({item.metrics.pmiValue >= 50 ? 'mở rộng' : 'thu hẹp'})
                  </div>
                  <div style={{ color: 'var(--ink-secondary)', fontSize: 12.6 }}>
                    {item.metrics.extraContext}
                  </div>
                </div>

                <div className="field-label">Chọn chẩn đoán Mùa kinh tế của bạn:</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {SEASON_CHOICES.map((seasonId) => {
                    const prof = SEASON_PROFILES[seasonId];
                    const selected = picked === seasonId;
                    return (
                      <button
                        key={seasonId}
                        type="button"
                        className={`btn btn-sm ${selected ? 'btn-primary' : ''}`}
                        onClick={() =>
                          setDrillPicks((prev) => ({
                            ...prev,
                            [item.id]: seasonId,
                          }))
                        }
                      >
                        {prof.shortLabel}
                      </button>
                    );
                  })}
                </div>

                {picked && (
                  <div
                    style={{
                      marginTop: 12,
                      padding: '10px 12px',
                      borderRadius: 6,
                      background: isCorrect
                        ? 'var(--season-spring-bg)'
                        : 'var(--season-stagflation-bg)',
                      fontSize: 13,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        fontWeight: 650,
                        marginBottom: 4,
                        color: isCorrect
                          ? 'var(--season-spring)'
                          : 'var(--season-stagflation)',
                      }}
                    >
                      {isCorrect ? (
                        <CheckCircle2 size={16} />
                      ) : (
                        <XCircle size={16} />
                      )}
                      <span>
                        {isCorrect
                          ? 'Chẩn đoán chính xác!'
                          : `Đáp án đúng là ${SEASON_PROFILES[item.correctSeason].shortLabel}`}
                      </span>
                    </div>
                    <div style={{ marginBottom: 4 }}>
                      <strong>Tư thế chiến lược:</strong> {item.correctPosture}
                    </div>
                    <div style={{ color: 'var(--ink-secondary)' }}>
                      {item.explanation}
                    </div>
                  </div>
                )}
              </section>
            );
          })}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: 10 Self-check Questions */}
      {subTab === 'quiz' && (
        <div>
          <div
            className="panel"
            style={{
              marginBottom: 16,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <div>
              <strong>
                Tiến độ tự kiểm tra: {answeredCount}/{QUIZ_QUESTIONS.length} câu đã làm ·
                Đúng {correctCount}/{QUIZ_QUESTIONS.length} câu
              </strong>
              <div style={{ fontSize: 12.8, color: 'var(--ink-secondary)' }}>
                Bộ 12 câu hỏi và giải thích chi tiết từ Cẩm nang Tích hợp Chuyên sâu (36 bài học, gồm Tiền tệ – Tỷ giá – Đường cong lợi suất).
              </div>
            </div>
            <button type="button" className="btn btn-sm" onClick={onResetQuiz}>
              <RotateCcw size={14} />
              <span>Làm lại từ đầu</span>
            </button>
          </div>

          <div style={{ display: 'grid', gap: 14 }}>
            {QUIZ_QUESTIONS.map((q) => {
              const selectedIdx = quizAnswers[q.id];
              const isAnswered = selectedIdx !== undefined;
              return (
                <section key={q.id} className="panel">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      marginBottom: 8,
                    }}
                  >
                    <span className="check-code">Câu {q.id}</span>
                    <span className="pill pill-neutral">{q.category}</span>
                    <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                      Giai đoạn {q.stage}
                    </span>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: 14.5, marginBottom: 12 }}>
                    {q.question}
                  </div>
                  <div>
                    {q.options.map((opt, idx) => {
                      let cls = 'quiz-option';
                      if (isAnswered) {
                        if (idx === q.correctIndex) cls += ' correct';
                        else if (idx === selectedIdx) cls += ' wrong';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          className={cls}
                          onClick={() => onAnswerQuiz(q.id, idx)}
                        >
                          <span className="mono" style={{ fontWeight: 600 }}>
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <div className="guidance-box" style={{ marginTop: 10, marginBottom: 0 }}>
                      <strong>Giải thích theo tài liệu:</strong> {q.explanation}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: 5 Open-ended Discussion Prompts */}
      {subTab === 'discussion' && (
        <div style={{ display: 'grid', gap: 16 }}>
          {DISCUSSION_PROMPTS.map((item) => {
            const note = discussionNotes[item.id] ?? '';
            const showHints = Boolean(revealedHints[item.id]);
            return (
              <section key={item.id} className="panel">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <span className="check-code">Chủ đề {item.id}</span>
                  <h3 className="panel-title">{item.title}</h3>
                </div>
                <p style={{ margin: '0 0 12px', color: 'var(--ink-secondary)' }}>
                  {item.prompt}
                </p>

                <label className="field-label" htmlFor={`disc-${item.id}`}>
                  Lập luận thực hành của bạn (tự động lưu cục bộ):
                </label>
                <textarea
                  id={`disc-${item.id}`}
                  rows={4}
                  className="textarea"
                  value={note}
                  onChange={(e) => onChangeDiscussionNote(item.id, e.target.value)}
                  placeholder="Viết mạch suy luận theo trình tự: Phân loại tín hiệu -> Bối cảnh -> Chính sách -> Kênh tài sản / Danh mục..."
                />

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() =>
                      setRevealedHints((prev) => ({
                        ...prev,
                        [item.id]: !prev[item.id],
                      }))
                    }
                  >
                    {showHints ? 'Ẩn khung ý cốt lõi' : 'Đối chiếu khung ý cốt lõi'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-ghost"
                    disabled={aiBusyId === item.id}
                    onClick={() =>
                      handleAiCritiqueDiscussion(item.id, item.prompt, note)
                    }
                  >
                    <Sparkles size={14} />
                    <span>
                      {aiBusyId === item.id
                        ? 'AI đang chấm...'
                        : aiConfig.apiKey
                          ? 'AI phản biện lập luận'
                          : 'Gắn AI phản biện (tùy chọn)'}
                    </span>
                  </button>
                </div>

                {showHints && (
                  <div className="guidance-box" style={{ marginTop: 12, marginBottom: 0 }}>
                    <strong>Các mắt xích cốt lõi cần có:</strong>
                    <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
                      {item.keyPoints.map((pt) => (
                        <li key={pt} style={{ marginBottom: 4 }}>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {aiCritiques[item.id] && (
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
                      Phản biện từ AI:
                    </strong>
                    {aiCritiques[item.id]}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      {/* TAB 4: 3 Interactive Macro Labs + 4 Macro Calculators */}
      {subTab === 'calculators' && (
        <div style={{ display: 'grid', gap: 18 }}>
          <YieldCurveLab />

          <SbvCorridorLab />

          <section className="panel">
            <div className="grid-2" style={{ alignItems: 'center' }}>
              <div>
                <h3 className="panel-title" style={{ marginBottom: 6 }}>
                  Phòng thí nghiệm Cú sốc Vĩ mô (AD–SRAS–LRAS)
                </h3>
                <p className="panel-subtitle" style={{ marginBottom: 12 }}>
                  Bấm thử từng cú sốc thực tế để quan sát hướng dịch chuyển đường cong và
                  vị trí điểm cân bằng E₁ so với sản lượng tiềm năng LRAS.
                </p>
                <div style={{ display: 'grid', gap: 8 }}>
                  {SHOCK_PRESETS.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      className="scenario-chip"
                      style={{ padding: '10px 12px' }}
                      onClick={() => setLabShifts(p.shifts)}
                    >
                      <div style={{ fontWeight: 650 }}>{p.label}</div>
                      <div style={{ fontSize: 12.3, color: 'var(--ink-secondary)' }}>
                        {p.desc}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              <AdAsChart shifts={labShifts} onChangeShifts={setLabShifts} />
            </div>
          </section>

          <div className="grid-2">
            {/* Calc 1: Real Interest Rate */}
            <section className="panel">
              <h3 className="panel-title">1. Máy tính Lãi suất thực & Tín hiệu Vàng</h3>
              <div className="formula-bar">Lãi suất thực = Lãi suất danh nghĩa - CPI</div>
              <div className="grid-2" style={{ marginBottom: 12 }}>
                <div>
                  <label className="field-label" htmlFor="c-nom">
                    Lãi suất danh nghĩa (%/năm)
                  </label>
                  <input
                    id="c-nom"
                    type="number"
                    step="0.1"
                    className="input mono"
                    value={nomRate}
                    onChange={(e) => setNomRate(Number(e.target.value))}
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="c-cpi">
                    Tỷ lệ lạm phát CPI (%/năm)
                  </label>
                  <input
                    id="c-cpi"
                    type="number"
                    step="0.1"
                    className="input mono"
                    value={cpiRate}
                    onChange={(e) => setCpiRate(Number(e.target.value))}
                  />
                </div>
              </div>
              <div className="guidance-box" style={{ marginBottom: 0 }}>
                <div className="mono" style={{ fontSize: 19, fontWeight: 700, marginBottom: 4 }}>
                  {realRateRes.realRate > 0
                    ? `+${realRateRes.realRate}%`
                    : `${realRateRes.realRate}%`}
                </div>
                <div>{realRateRes.verdict}</div>
              </div>
            </section>

            {/* Calc 2: Money Supply MB/M2 & Money Multiplier */}
            <section className="panel">
              <div
                className="panel-header"
                style={{ marginBottom: 8, flexWrap: 'wrap' }}
              >
                <h3 className="panel-title">
                  2. Cung tiền MB–M2 & Cơ chế Nhân tiền
                </h3>
                <div style={{ display: 'flex', gap: 4 }}>
                  <button
                    type="button"
                    className={`btn btn-sm ${moneyMode === 'm2' ? 'btn-primary' : ''}`}
                    onClick={() => setMoneyMode('m2')}
                  >
                    Mô hình MB / M2
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm ${moneyMode === 'rounds' ? 'btn-primary' : ''}`}
                    onClick={() => setMoneyMode('rounds')}
                  >
                    Nhân tiền từng vòng
                  </button>
                </div>
              </div>

              {moneyMode === 'm2' ? (
                <div>
                  <div className="formula-bar">
                    MB = C + R  |  M2 = C + D  |  k = M2 / MB
                  </div>
                  <div className="grid-3" style={{ marginBottom: 10 }}>
                    <div>
                      <label className="field-label" htmlFor="c-cash">
                        Tiền mặt C (tỷ)
                      </label>
                      <input
                        id="c-cash"
                        type="number"
                        step="100"
                        className="input mono"
                        value={cashC}
                        onChange={(e) => setCashC(Number(e.target.value))}
                      />
                    </div>
                    <div>
                      <label className="field-label" htmlFor="c-res-r">
                        Dự trữ R (tỷ)
                      </label>
                      <input
                        id="c-res-r"
                        type="number"
                        step="100"
                        className="input mono"
                        value={reservesR}
                        onChange={(e) => setReservesR(Number(e.target.value))}
                      />
                    </div>
                    <div>
                      <label className="field-label" htmlFor="c-dep-d">
                        Tiền gửi D (tỷ)
                      </label>
                      <input
                        id="c-dep-d"
                        type="number"
                        step="500"
                        className="input mono"
                        value={depositsD}
                        onChange={(e) => setDepositsD(Number(e.target.value))}
                      />
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 6,
                      marginBottom: 10,
                    }}
                  >
                    <button
                      type="button"
                      className={`btn btn-sm ${bankRunInjection === 0 ? 'btn-primary' : ''}`}
                      onClick={() => {
                        setCashC(1000);
                        setReservesR(2000);
                        setDepositsD(10000);
                        setBankRunInjection(0);
                      }}
                    >
                      Ví dụ chuẩn (k = 3,67x)
                    </button>
                    <button
                      type="button"
                      className={`btn btn-sm ${bankRunInjection > 0 ? 'btn-primary' : ''}`}
                      onClick={() =>
                        setBankRunInjection(bankRunInjection > 0 ? 0 : 2000)
                      }
                    >
                      {bankRunInjection > 0
                        ? 'Tắt kịch bản Bank Run'
                        : 'Mô phỏng Bank Run (+2.000 tỷ cứu thanh khoản)'}
                    </button>
                  </div>

                  <div className="guidance-box" style={{ marginBottom: 0 }}>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 14,
                        marginBottom: 5,
                      }}
                    >
                      <span>
                        Tiền mạnh MB:{' '}
                        <strong className="mono">
                          {m2Res.mb.toLocaleString('vi-VN')} tỷ
                        </strong>
                      </span>
                      <span>
                        Cung tiền M2:{' '}
                        <strong className="mono">
                          {m2Res.m2.toLocaleString('vi-VN')} tỷ
                        </strong>
                      </span>
                      <span>
                        Hệ số nhân k:{' '}
                        <strong className="mono">{m2Res.multiplierK}x</strong>
                      </span>
                    </div>
                    <div>{m2Res.verdict}</div>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="formula-bar">
                    Hệ số nhân tối đa = 1 / Tỷ lệ dự trữ bắt buộc
                  </div>
                  <div className="grid-3" style={{ marginBottom: 12 }}>
                    <div>
                      <label className="field-label" htmlFor="c-dep">
                        Tiền gửi ban đầu (tr)
                      </label>
                      <input
                        id="c-dep"
                        type="number"
                        className="input mono"
                        value={depositM}
                        onChange={(e) => setDepositM(Number(e.target.value))}
                      />
                    </div>
                    <div>
                      <label className="field-label" htmlFor="c-res">
                        Dự trữ bắt buộc (%)
                      </label>
                      <input
                        id="c-res"
                        type="number"
                        step="0.5"
                        className="input mono"
                        value={reservePct}
                        onChange={(e) => setReservePct(Number(e.target.value))}
                      />
                    </div>
                    <div>
                      <label className="field-label" htmlFor="c-rnd">
                        Số vòng quay
                      </label>
                      <input
                        id="c-rnd"
                        type="number"
                        min={1}
                        max={10}
                        className="input mono"
                        value={rounds}
                        onChange={(e) => setRounds(Number(e.target.value))}
                      />
                    </div>
                  </div>
                  <div className="guidance-box" style={{ marginBottom: 8 }}>
                    Sau <strong>{rounds} vòng</strong>: tổng tín dụng tạo mới ={' '}
                    <strong className="mono">
                      {multRes.totalNewCreditAfterRounds} triệu
                    </strong>{' '}
                    · Hệ số nhân lý thuyết:{' '}
                    <strong className="mono">{multRes.theoreticalMultiplier}x</strong>
                  </div>
                  <table className="indicator-table" style={{ fontSize: 12.2 }}>
                    <thead>
                      <tr>
                        <th>Vòng</th>
                        <th>Nhận gửi</th>
                        <th>Giữ dự trữ</th>
                        <th>Cho vay mới</th>
                      </tr>
                    </thead>
                    <tbody>
                      {multRes.roundsDetail.map((row) => (
                        <tr key={row.round}>
                          <td className="mono">#{row.round}</td>
                          <td className="mono">{row.depositReceived}</td>
                          <td className="mono">{row.reserveHeld}</td>
                          <td className="mono" style={{ fontWeight: 600 }}>
                            {row.newLoanIssued}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            {/* Calc 3: Public Debt Sustainability */}
            <section className="panel">
              <h3 className="panel-title">3. Đánh giá Bền vững Nợ công (g vs. r)</h3>
              <div className="formula-bar">n ≈ (r - g) × d - p</div>
              <div className="grid-3" style={{ marginBottom: 10 }}>
                <div>
                  <label className="field-label" htmlFor="d-nom">
                    LS TPCP (%)
                  </label>
                  <input
                    id="d-nom"
                    type="number"
                    step="0.1"
                    className="input mono"
                    value={bondNom}
                    onChange={(e) => setBondNom(Number(e.target.value))}
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="d-cpi">
                    Lạm phát (%)
                  </label>
                  <input
                    id="d-cpi"
                    type="number"
                    step="0.1"
                    className="input mono"
                    value={debtCpi}
                    onChange={(e) => setDebtCpi(Number(e.target.value))}
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="d-gdp">
                    GDP thực g (%)
                  </label>
                  <input
                    id="d-gdp"
                    type="number"
                    step="0.1"
                    className="input mono"
                    value={realGdp}
                    onChange={(e) => setRealGdp(Number(e.target.value))}
                  />
                </div>
              </div>
              <div className="grid-2" style={{ marginBottom: 12 }}>
                <div>
                  <label className="field-label" htmlFor="d-ratio">
                    Nợ công / GDP hiện tại (%)
                  </label>
                  <input
                    id="d-ratio"
                    type="number"
                    className="input mono"
                    value={debtRatio}
                    onChange={(e) => setDebtRatio(Number(e.target.value))}
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="d-prim">
                    Cán cân sơ cấp p (% GDP)
                  </label>
                  <input
                    id="d-prim"
                    type="number"
                    step="0.5"
                    className="input mono"
                    value={primaryBal}
                    onChange={(e) => setPrimaryBal(Number(e.target.value))}
                  />
                </div>
              </div>
              <div className="guidance-box" style={{ marginBottom: 0 }}>
                <div style={{ marginBottom: 4 }}>
                  Lãi suất thực <strong className="mono">r = {debtRes.realRate}%</strong> ·
                  Chênh lệch đơn giản <strong className="mono">r - g - p = {debtRes.simpleRateGap}%</strong>
                </div>
                <div>{debtRes.verdict}</div>
              </div>
            </section>

            {/* Calc 4: 5-Criteria Bond Audit */}
            <section className="panel">
              <h3 className="panel-title">4. Thẩm định 5 Tiêu chí Trái phiếu Phòng thủ</h3>
              <p className="panel-subtitle" style={{ marginBottom: 10 }}>
                Chấm thang 1–5 cho từng tiêu chí trước khi khuyến nghị trái phiếu doanh nghiệp.
              </p>
              <div style={{ display: 'grid', gap: 9, marginBottom: 12 }}>
                {(
                  [
                    ['issuerReputation', '1. Uy tín & sức khỏe tài chính chủ thể phát hành'],
                    ['collateralCashflow', '2. Tài sản đảm bảo & dòng tiền trả nợ thực tế'],
                    ['fundPurpose', '3. Mục đích sử dụng vốn minh bạch, sinh lời'],
                    ['tenorAndRate', '4. Kỳ hạn & lãi suất khớp kế hoạch tiền mặt'],
                    ['liquidity', '5. Tính thanh khoản (chuyển nhượng trước hạn)'],
                  ] as const
                ).map(([key, label]) => (
                  <div
                    key={key}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                    }}
                  >
                    <span style={{ fontSize: 13 }}>{label}</span>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      value={bondScores[key]}
                      onChange={(e) =>
                        setBondScores((prev) => ({
                          ...prev,
                          [key]: Number(e.target.value),
                        }))
                      }
                      style={{ width: 96 }}
                    />
                    <span className="mono" style={{ width: 26, textAlign: 'right', fontWeight: 600 }}>
                      {bondScores[key]}/5
                    </span>
                  </div>
                ))}
              </div>
              <div className="guidance-box" style={{ marginBottom: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <strong>
                    Tổng điểm: <span className="mono">{bondRes.totalScore}/{bondRes.maxScore}</span>
                  </strong>
                  <span
                    className={`pill ${
                      bondRes.level === 'safe'
                        ? 'pill-spring'
                        : bondRes.level === 'caution'
                          ? 'pill-summer'
                          : 'pill-stagflation'
                    }`}
                  >
                    {bondRes.level === 'safe'
                      ? 'Đạt chuẩn'
                      : bondRes.level === 'caution'
                        ? 'Cần rà soát'
                        : 'Rủi ro cao'}
                  </span>
                </div>
                <div>{bondRes.verdict}</div>
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
