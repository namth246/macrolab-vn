import { useEffect, useState } from 'react';
import { AiSettingsModal } from './components/AiSettingsModal';
import { SidebarNav, type WorkspaceTab } from './components/SidebarNav';
import {
  hydrateIndicators,
  INITIAL_MACRO_INDICATORS,
} from './data/macroIndicators';
import {
  createBlankThesis,
  createSampleThesis122026,
} from './data/macroFrameworkData';
import { HISTORICAL_CASE_STUDIES } from './data/macroAtlasCases';
import {
  buildWorkbenchDraftFromCaseStudy,
  updateAtlasProgress,
  type BlindEvaluationResult,
} from './engine/macroAtlasEngine';
import { upsertHistoryRecord } from './engine/macroFrameworkEngine';
import {
  buildWorkbenchDraftFromNews,
  mergeNewsIntoFrameworkRecord,
} from './engine/newsAnalyzerEngine';
import { QUIZ_QUESTIONS } from './data/quizzes';
import { INITIAL_LOGBOOK_ENTRIES, PRESET_SCENARIOS } from './data/scenarios';
import {
  createBlankDraft,
  createDraftFromScenario,
  diagnoseMacroPulseSeason,
  evaluateRegulatorKpis,
} from './engine/scoringEngine';
import type {
  AiConfig,
  ClientStatus,
  LogbookEntry,
  MacroIndicator,
  PresetScenario,
  WorkbenchDraft,
} from './types/macro';
import type {
  AtlasPracticeProgress,
  HistoricalCaseStudy,
} from './types/macroAtlas';
import type { MacroThesisRecord } from './types/macroFramework';
import type { NewsAnalysisResult } from './types/newsAnalyzer';
import { KnowledgeMapView } from './views/KnowledgeMapView';
import { LogbookView } from './views/LogbookView';
import { MacroAtlasView } from './views/MacroAtlasView';
import { MacroFrameworkView } from './views/MacroFrameworkView';
import { MacroPulseView } from './views/MacroPulseView';
import { NewsAnalyzerView } from './views/NewsAnalyzerView';
import { PracticeArenaView } from './views/PracticeArenaView';
import { WorkbenchView } from './views/WorkbenchView';

const STORAGE_KEYS = {
  indicators: 'macrolab_indicators_v2_2026',
  draft: 'macrolab_draft_v1',
  logbook: 'macrolab_logbook_v1',
  quiz: 'macrolab_quiz_v1',
  discussion: 'macrolab_discussion_v1',
  ai: 'macrolab_ai_v1',
  sheetUrl: 'macrolab_vn_sheet_url_v1',
  frameworkCurrent: 'macrolab_framework_current_v1',
  frameworkHistory: 'macrolab_framework_history_v1',
  newsHistory: 'macrolab_news_history_v1',
  atlasProgress: 'macrolab_atlas_progress_v1',
};

function getInitialTabFromLocation(): WorkspaceTab {
  if (typeof window === 'undefined') return 'pulse';
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/macro-framework') return 'framework';
  if (path === '/news-analyzer') return 'news';
  if (path === '/macro-atlas') return 'atlas';
  return 'pulse';
}

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function App() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>(
    getInitialTabFromLocation
  );
  const [frameworkRecord, setFrameworkRecord] = useState<MacroThesisRecord>(
    () => readStorage(STORAGE_KEYS.frameworkCurrent, createBlankThesis())
  );
  const [frameworkHistory, setFrameworkHistory] = useState<MacroThesisRecord[]>(
    () =>
      readStorage(STORAGE_KEYS.frameworkHistory, [createSampleThesis122026()])
  );
  const [newsHistory, setNewsHistory] = useState<NewsAnalysisResult[]>(() =>
    readStorage(STORAGE_KEYS.newsHistory, [])
  );
  const [atlasProgress, setAtlasProgress] = useState<AtlasPracticeProgress>(
    () =>
      readStorage(STORAGE_KEYS.atlasProgress, {
        completedCaseIds: [],
        correctRegimeCount: 0,
        correctActionCount: 0,
        totalAttempts: 0,
      })
  );
  const [indicators, setIndicators] = useState<MacroIndicator[]>(() =>
    hydrateIndicators(
      readStorage<Partial<MacroIndicator>[]>(
        STORAGE_KEYS.indicators,
        INITIAL_MACRO_INDICATORS
      )
    )
  );
  const [draft, setDraft] = useState<WorkbenchDraft>(() =>
    readStorage(STORAGE_KEYS.draft, createDraftFromScenario(PRESET_SCENARIOS[0]))
  );
  const [logbook, setLogbook] = useState<LogbookEntry[]>(() =>
    readStorage(STORAGE_KEYS.logbook, INITIAL_LOGBOOK_ENTRIES)
  );
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>(() =>
    readStorage(STORAGE_KEYS.quiz, {})
  );
  const [discussionNotes, setDiscussionNotes] = useState<Record<number, string>>(
    () => readStorage(STORAGE_KEYS.discussion, {})
  );
  const [aiConfig, setAiConfig] = useState<AiConfig>(() =>
    readStorage(STORAGE_KEYS.ai, {
      provider: 'gemini',
      apiKey: '',
      model: 'gemini-2.5-flash',
    })
  );
  const [savedSheetUrl, setSavedSheetUrl] = useState<string>(() =>
    readStorage(STORAGE_KEYS.sheetUrl, '')
  );
  const [showAiModal, setShowAiModal] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.indicators, JSON.stringify(indicators));
  }, [indicators]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.draft, JSON.stringify(draft));
  }, [draft]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.logbook, JSON.stringify(logbook));
  }, [logbook]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.quiz, JSON.stringify(quizAnswers));
  }, [quizAnswers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.discussion, JSON.stringify(discussionNotes));
  }, [discussionNotes]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ai, JSON.stringify(aiConfig));
  }, [aiConfig]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.sheetUrl, JSON.stringify(savedSheetUrl));
  }, [savedSheetUrl]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.frameworkCurrent,
      JSON.stringify(frameworkRecord)
    );
  }, [frameworkRecord]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.frameworkHistory,
      JSON.stringify(frameworkHistory)
    );
  }, [frameworkHistory]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.newsHistory, JSON.stringify(newsHistory));
  }, [newsHistory]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.atlasProgress,
      JSON.stringify(atlasProgress)
    );
  }, [atlasProgress]);

  const handleSelectTab = (tab: WorkspaceTab) => {
    setActiveTab(tab);
    if (typeof window !== 'undefined') {
      const targetPath =
        tab === 'framework'
          ? '/macro-framework'
          : tab === 'news'
            ? '/news-analyzer'
            : tab === 'atlas'
              ? '/macro-atlas'
              : '/';
      if (window.location.pathname !== targetPath) {
        window.history.replaceState(null, '', targetPath);
      }
    }
  };

  const handleSaveNewsResult = (result: NewsAnalysisResult) => {
    setNewsHistory((prev) => [
      result,
      ...prev.filter((item) => item.id !== result.id),
    ].slice(0, 40));
  };

  const handleDeleteNewsResult = (id: string) => {
    setNewsHistory((prev) => prev.filter((item) => item.id !== id));
    notify('Đã xóa bản ghi khỏi lịch sử tin tức.');
  };

  const handlePushNewsToWorkbench = (result: NewsAnalysisResult) => {
    const nextDraft = buildWorkbenchDraftFromNews(result);
    setDraft(nextDraft);
    handleSelectTab('workbench');
    notify('Đã đẩy tin tức sang Bàn Thực hành A–Z để chạy tiếp checklist 22 câu.');
  };

  const handlePushNewsToFramework = (result: NewsAnalysisResult) => {
    const merged = mergeNewsIntoFrameworkRecord(frameworkRecord, result);
    setFrameworkRecord(merged.updated);
    handleSelectTab('framework');
    notify(
      `Đã cập nhật tin tức vào Thực hành 4 bước (${merged.updatedIndicatorCount} chỉ báo Bước 1, ${merged.activatedTransmissionCount} biến truyền dẫn Bước 3).`
    );
  };

  const handleSaveFrameworkHistory = (record: MacroThesisRecord) => {
    setFrameworkHistory((prev) => upsertHistoryRecord(prev, record));
  };

  const handleDeleteFrameworkHistory = (id: string) => {
    setFrameworkHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const notify = (msg: string) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3800);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleLaunchQuarterlyDraft = () => {
    const gdp = indicators.find((i) => i.id === 'vn-gdp')?.value ?? 7.0;
    const cpi = indicators.find((i) => i.id === 'vn-cpi')?.value ?? 3.6;
    const pmi = indicators.find((i) => i.id === 'vn-pmi')?.value ?? 49.8;
    const rate = indicators.find((i) => i.id === 'vn-policy-rate')?.value ?? 4.5;
    const fx = indicators.find((i) => i.id === 'vn-fx-months')?.value ?? 3.2;
    const npl = indicators.find((i) => i.id === 'vn-bank-npl')?.value ?? 2.1;
    const fed = indicators.find((i) => i.id === 'us-fed-rate')?.value ?? 4.5;
    const pulse = diagnoseMacroPulseSeason(indicators);
    const kpiBoard = evaluateRegulatorKpis(indicators);

    const next = createBlankDraft();
    next.inputType = 'Số liệu định kỳ';
    next.regulatorPriority = kpiBoard.topConcern;
    next.corridorSignal = kpiBoard.topConcern === 'fx' ? 'sbv-bill' : 'neutral';
    next.eventTitle = `Cập nhật Bộ số liệu Vĩ mô VN (GDP ${gdp}%, CPI ${cpi}%, PMI ${pmi})`;
    next.eventSummary = `Rà soát định kỳ bộ chỉ số hiện hành: GDP thực VN ${gdp}%, CPI ${cpi}%, PMI ${pmi}, LS điều hành ${rate}%, Dự trữ FX ${fx} tháng NK, NPL ${npl}%, Fed Funds ${fed}%.`;
    next.seasonOverride = 'auto';
    next.shifts =
      pulse.season === 'stagflation'
        ? { adShift: 0, srasShift: -1, lrasShift: 0 }
        : pulse.season === 'spring' || pulse.season === 'summer'
          ? { adShift: 1, srasShift: 0, lrasShift: 0 }
          : { adShift: -1, srasShift: 0, lrasShift: 0 };

    next.answers.A1 = {
      status: 'done',
      signal: 'neutral',
      note: 'Tổng hợp từ Bảng chỉ số Vĩ mô VN & Mỹ.',
    };
    next.answers.B1 = {
      status: 'done',
      signal: gdp >= 6 ? 'positive' : gdp < 4.5 ? 'negative' : 'neutral',
      note: `GDP thực VN đạt ${gdp}% YoY.`,
    };
    next.answers.B2 = {
      status: 'done',
      signal: cpi <= 4 ? 'positive' : cpi >= 4.5 ? 'negative' : 'neutral',
      note: `CPI VN ở mức ${cpi}% YoY (ngưỡng chuẩn 2%–4%).`,
    };
    next.answers.B3 = {
      status: 'done',
      signal: pmi >= 50 ? 'positive' : 'negative',
      note: `PMI sản xuất VN đạt ${pmi} điểm (mốc ranh giới 50).`,
    };
    next.answers.C4 = {
      status: 'done',
      signal: npl < 3 ? 'positive' : 'negative',
      note: `Nợ xấu nội bảng NPL ở mức ${npl}% (chuẩn an toàn < 3%).`,
    };
    next.answers.C5 = {
      status: 'done',
      signal: fx >= 3.5 ? 'positive' : fx < 3 ? 'negative' : 'neutral',
      note: `Dự trữ ngoại hối khoảng ${fx} tháng nhập khẩu; Fed Funds ${fed}%.`,
    };

    setDraft(next);
    setActiveTab('workbench');
    notify('Đã tạo phiếu thực hành A–Z từ bộ chỉ số Vĩ mô hiện hành.');
  };

  const handleLoadScenario = (scenario: PresetScenario) => {
    setDraft(createDraftFromScenario(scenario));
    handleSelectTab('workbench');
    notify(`Đã mở tình huống "${scenario.title}" trên Bàn Thực hành A–Z.`);
  };

  const handlePracticeCaseInWorkbench = (caseStudy: HistoricalCaseStudy) => {
    setDraft(buildWorkbenchDraftFromCaseStudy(caseStudy));
    handleSelectTab('workbench');
    notify(
      `Đã nạp Case Study "${caseStudy.title}" sang Bàn Thực hành A–Z để chấm 22 câu và viết Bản tin 5 phần.`
    );
  };

  const handleRecordAtlasPractice = (
    caseId: string,
    result: BlindEvaluationResult
  ) => {
    setAtlasProgress((prev) => updateAtlasProgress(prev, caseId, result));
  };

  const handleSaveLogbook = (entry: LogbookEntry) => {
    setLogbook((prev) => {
      const idx = prev.findIndex((x) => x.id === entry.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = entry;
        return copy;
      }
      return [entry, ...prev];
    });
  };

  const handleUpdateLogStatus = (id: string, status: ClientStatus) => {
    setLogbook((prev) =>
      prev.map((e) => (e.id === id ? { ...e, clientStatus: status } : e))
    );
    notify(`Đã cập nhật trạng thái sang "${status}".`);
  };

  const handleDeleteLog = (id: string) => {
    setLogbook((prev) => prev.filter((e) => e.id !== id));
    notify('Đã xóa bản ghi khỏi Nhật ký.');
  };

  const handleReopenLog = (entry: LogbookEntry) => {
    if (!entry.draftSnapshot) return;
    setDraft(entry.draftSnapshot);
    setActiveTab('workbench');
    notify(`Đã mở lại "${entry.eventTitle}" trên Bàn Thực hành A–Z.`);
  };

  const handleImportLogEntries = (imported: LogbookEntry[]) => {
    setLogbook((prev) => {
      const byId = new Map(prev.map((e) => [e.id, e]));
      for (const item of imported) {
        byId.set(item.id, item);
      }
      return Array.from(byId.values()).sort((a, b) =>
        b.date.localeCompare(a.date)
      );
    });
  };

  const correctQuizCount = QUIZ_QUESTIONS.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="app-shell">
      <SidebarNav
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        newsHistoryCount={newsHistory.length}
        frameworkHistoryCount={frameworkHistory.length}
        atlasProgressText={`${atlasProgress.completedCaseIds.length}/${HISTORICAL_CASE_STUDIES.length}`}
        logbookCount={logbook.length}
        quizProgressText={`${correctQuizCount}/${QUIZ_QUESTIONS.length}`}
        hasAiKey={Boolean(aiConfig.apiKey.trim())}
        onOpenAiSettings={() => setShowAiModal(true)}
      />

      <main className="main-workspace">
        {activeTab === 'pulse' && (
          <MacroPulseView
            indicators={indicators}
            onChangeIndicators={setIndicators}
            savedSheetUrl={savedSheetUrl}
            onSaveSheetUrl={setSavedSheetUrl}
            onLaunchQuarterlyDraft={handleLaunchQuarterlyDraft}
            onLoadScenario={handleLoadScenario}
            onNotify={notify}
          />
        )}

        {activeTab === 'news' && (
          <NewsAnalyzerView
            history={newsHistory}
            indicators={indicators}
            aiConfig={aiConfig}
            onSaveResult={handleSaveNewsResult}
            onDeleteResult={handleDeleteNewsResult}
            onPushToWorkbench={handlePushNewsToWorkbench}
            onPushToFramework={handlePushNewsToFramework}
            onOpenAiSettings={() => setShowAiModal(true)}
            onNotify={notify}
          />
        )}

        {activeTab === 'framework' && (
          <MacroFrameworkView
            record={frameworkRecord}
            history={frameworkHistory}
            onChangeRecord={setFrameworkRecord}
            onSaveToHistory={handleSaveFrameworkHistory}
            onDeleteFromHistory={handleDeleteFrameworkHistory}
            onNotify={notify}
          />
        )}

        {activeTab === 'workbench' && (
          <WorkbenchView
            draft={draft}
            onChangeDraft={setDraft}
            onSaveToLogbook={handleSaveLogbook}
            aiConfig={aiConfig}
            onOpenAiSettings={() => setShowAiModal(true)}
            onNotify={notify}
          />
        )}

        {activeTab === 'atlas' && (
          <MacroAtlasView
            progress={atlasProgress}
            onRecordPractice={handleRecordAtlasPractice}
            onResetProgress={() => {
              setAtlasProgress({
                completedCaseIds: [],
                correctRegimeCount: 0,
                correctActionCount: 0,
                totalAttempts: 0,
              });
              notify('Đã đặt lại tiến độ chinh phục 24 Case Study lịch sử.');
            }}
            onPracticeCaseInWorkbench={handlePracticeCaseInWorkbench}
          />
        )}

        {activeTab === 'practice' && (
          <PracticeArenaView
            quizAnswers={quizAnswers}
            onAnswerQuiz={(qId, optIdx) =>
              setQuizAnswers((prev) => ({ ...prev, [qId]: optIdx }))
            }
            onResetQuiz={() => {
              setQuizAnswers({});
              notify('Đã đặt lại bài tự kiểm tra 10 câu.');
            }}
            discussionNotes={discussionNotes}
            onChangeDiscussionNote={(id, text) =>
              setDiscussionNotes((prev) => ({ ...prev, [id]: text }))
            }
            aiConfig={aiConfig}
            onOpenAiSettings={() => setShowAiModal(true)}
            onNotify={notify}
          />
        )}

        {activeTab === 'logbook' && (
          <LogbookView
            entries={logbook}
            onUpdateStatus={handleUpdateLogStatus}
            onDeleteEntry={handleDeleteLog}
            onReopenEntry={handleReopenLog}
            onImportEntries={handleImportLogEntries}
            onNotify={notify}
          />
        )}

        {activeTab === 'knowledge' && <KnowledgeMapView />}
      </main>

      {showAiModal && (
        <AiSettingsModal
          config={aiConfig}
          onSave={(next) => {
            setAiConfig(next);
            notify(
              next.apiKey
                ? 'Đã lưu cấu hình AI cục bộ trên trình duyệt.'
                : 'Đã chuyển về chế độ chạy hoàn toàn cục bộ không dùng API key.'
            );
          }}
          onClose={() => setShowAiModal(false)}
        />
      )}

      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
export default App;
