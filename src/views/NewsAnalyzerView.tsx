import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Globe,
  History,
  Layers,
  Link2,
  Loader2,
  Scale,
  Search,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { MACRO_AXES, POLICY_REGIMES } from '../data/macroFrameworkData';
import { NEWS_PRESET_SAMPLES } from '../data/newsPresets';
import { triggerFileDownload } from '../engine/csvExporter';
import {
  analyzeNewsHybrid,
  buildNewsAnalysisMarkdown,
  fetchArticleViaApi,
  searchMacroNewsViaApi,
} from '../engine/newsAnalyzerEngine';
import type { AiConfig, MacroIndicator as PulseIndicator } from '../types/macro';
import type { MacroAxisId } from '../types/macroFramework';
import type {
  FetchedArticle,
  NewsAnalysisResult,
  NewsHorizon,
  NewsImportance,
  NewsSentiment,
} from '../types/newsAnalyzer';

interface NewsAnalyzerViewProps {
  history: NewsAnalysisResult[];
  indicators: PulseIndicator[];
  aiConfig: AiConfig;
  onSaveResult: (result: NewsAnalysisResult) => void;
  onDeleteResult: (id: string) => void;
  onPushToWorkbench: (result: NewsAnalysisResult) => void;
  onPushToFramework: (result: NewsAnalysisResult) => void;
  onOpenAiSettings: () => void;
  onNotify: (msg: string) => void;
}

type InputMode = 'url' | 'search' | 'manual';
type SearchTopic = 'all' | 'vn' | 'fed';

const IMPORTANCE_META: Record<
  NewsImportance,
  { label: string; pillClass: string }
> = {
  inflection: { label: 'Sự kiện bước ngoặt', pillClass: 'pill-stagflation' },
  watch: { label: 'Cần theo dõi chặt', pillClass: 'pill-summer' },
  noise: { label: 'Nhiễu ngắn hạn', pillClass: 'pill-neutral' },
};

const SENTIMENT_META: Record<
  NewsSentiment,
  { label: string; pillClass: string }
> = {
  positive: { label: 'Tích cực', pillClass: 'pill-spring' },
  neutral: { label: 'Trung tính / Phân hóa', pillClass: 'pill-neutral' },
  negative: { label: 'Tiêu cực / Áp lực', pillClass: 'pill-stagflation' },
};

const HORIZON_LABEL: Record<NewsHorizon, string> = {
  short_term: 'Tác động ngắn hạn',
  medium_term: 'Trung hạn (1–2 quý)',
  structural: 'Cấu trúc / Dài hạn',
};

function formatShiftArrow(val: -1 | 0 | 1): string {
  if (val === 1) return 'Dịch phải (↑)';
  if (val === -1) return 'Dịch trái (↓)';
  return 'Giữ nguyên';
}

export function NewsAnalyzerView({
  history,
  indicators,
  aiConfig,
  onSaveResult,
  onDeleteResult,
  onPushToWorkbench,
  onPushToFramework,
  onOpenAiSettings,
  onNotify,
}: NewsAnalyzerViewProps) {
  const [inputMode, setInputMode] = useState<InputMode>('url');
  const [urlInput, setUrlInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchTopic, setSearchTopic] = useState<SearchTopic>('all');
  const [searchResults, setSearchResults] = useState<FetchedArticle[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchMessage, setSearchMessage] = useState<string | null>(null);
  const [manualTitle, setManualTitle] = useState('');
  const [manualSource, setManualSource] = useState('');
  const [manualContent, setManualContent] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [activeResult, setActiveResult] = useState<NewsAnalysisResult | null>(
    () => history[0] ?? null
  );
  const [showRawArticle, setShowRawArticle] = useState(false);

  const [historyQuery, setHistoryQuery] = useState('');
  const [axisFilter, setAxisFilter] = useState<MacroAxisId | 'all'>('all');

  const hasAiKey = Boolean(aiConfig.apiKey.trim());

  const runAnalysisForArticle = async (article: FetchedArticle) => {
    setIsLoading(true);
    setFetchError(null);
    try {
      const result = await analyzeNewsHybrid(article, aiConfig, indicators);
      setActiveResult(result);
      onSaveResult(result);
      onNotify(
        result.engineMode === 'ai'
          ? `Đã phân tích sâu bằng ${result.aiModelUsed} và lưu vào lịch sử tin.`
          : 'Đã hoàn tất phân tích tin bằng bộ quy tắc vĩ mô cục bộ và lưu lịch sử.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnalyzeUrl = async () => {
    const cleanUrl = urlInput.trim();
    if (!cleanUrl) {
      setFetchError('Vui lòng dán đường dẫn URL bài báo vĩ mô.');
      return;
    }

    setIsLoading(true);
    setFetchError(null);
    const fetched = await fetchArticleViaApi(cleanUrl);
    if (!fetched.ok || !fetched.article) {
      setIsLoading(false);
      setFetchError(
        fetched.error ||
          'Không đọc được tự động nội dung bài báo từ đường dẫn này.'
      );
      if (fetched.blocked) {
        setInputMode('manual');
      }
      return;
    }

    setManualTitle(fetched.article.title);
    setManualSource(fetched.article.source);
    setManualContent(fetched.article.content);
    await runAnalysisForArticle(fetched.article);
  };

  const handleAnalyzeManual = async () => {
    const content = manualContent.trim();
    if (content.length < 30) {
      setFetchError(
        'Vui lòng dán ít nhất một đoạn nội dung tin tức (~30 ký tự trở lên) để hệ thống phân tích chính xác.'
      );
      return;
    }
    const title =
      manualTitle.trim() ||
      content.split(/\n|\./)[0].trim().slice(0, 110) ||
      'Tin tức vĩ mô nhập thủ công';
    const article: FetchedArticle = {
      url: urlInput.trim(),
      title,
      source: manualSource.trim() || 'Văn bản dán thủ công',
      publishedAt: new Date().toISOString().slice(0, 10),
      description: '',
      content,
      wordCount: content.split(/\s+/).filter(Boolean).length,
    };
    await runAnalysisForArticle(article);
  };

  const handleSearchNews = async (topicOverride?: SearchTopic) => {
    const topic = topicOverride ?? searchTopic;
    if (topicOverride) {
      setSearchTopic(topicOverride);
    }
    setSearchLoading(true);
    setSearchMessage(null);
    setFetchError(null);
    try {
      const resp = await searchMacroNewsViaApi(searchQuery, topic, 6);
      setSearchResults(resp.results);
      if (!resp.ok) {
        setSearchMessage(
          resp.message ||
            'Chưa tìm được tin trực tuyến — bạn có thể dùng các tin mẫu đồng bộ bên dưới.'
        );
      } else if (resp.results.length === 0) {
        setSearchMessage('Không tìm thấy bài viết phù hợp trong 14 ngày qua.');
      } else {
        onNotify(`Đã tìm thấy ${resp.results.length} bài viết vĩ mô mới qua Exa.`);
      }
    } finally {
      setSearchLoading(false);
    }
  };

  const handleAnalyzeSearchedArticle = async (item: FetchedArticle) => {
    setUrlInput(item.url);
    if (item.wordCount >= 45 && item.content.trim().length >= 220) {
      setManualTitle(item.title);
      setManualSource(item.source);
      setManualContent(item.content);
      await runAnalysisForArticle(item);
      return;
    }

    setIsLoading(true);
    setFetchError(null);
    const fetched = await fetchArticleViaApi(item.url);
    if (fetched.ok && fetched.article) {
      setManualTitle(fetched.article.title);
      setManualSource(fetched.article.source);
      setManualContent(fetched.article.content);
      await runAnalysisForArticle(fetched.article);
      return;
    }

    if (item.content.trim().length >= 30) {
      setIsLoading(false);
      await runAnalysisForArticle(item);
      return;
    }

    setIsLoading(false);
    setFetchError(
      fetched.error || 'Không tải được toàn văn bài viết từ đường dẫn này.'
    );
  };

  const handleRunPreset = async (presetId: string) => {
    const preset = NEWS_PRESET_SAMPLES.find((p) => p.id === presetId);
    if (!preset) return;
    setUrlInput(preset.article.url);
    setManualTitle(preset.article.title);
    setManualSource(preset.article.source);
    setManualContent(preset.article.content);
    await runAnalysisForArticle(preset.article);
  };

  const handleCopyMarkdown = async () => {
    if (!activeResult) return;
    const md = buildNewsAnalysisMarkdown(activeResult);
    try {
      await navigator.clipboard.writeText(md);
      onNotify('Đã sao chép Bản tin phân tích dạng Markdown vào clipboard.');
    } catch {
      onNotify('Không copy tự động được — hãy dùng nút Tải file .md.');
    }
  };

  const handleDownloadMarkdown = () => {
    if (!activeResult) return;
    const md = buildNewsAnalysisMarkdown(activeResult);
    const dateSlug = activeResult.analyzedAt.slice(0, 10);
    triggerFileDownload(
      md,
      `phan-tich-tin-vi-mo-${dateSlug}.md`,
      'text/markdown;charset=utf-8;'
    );
    onNotify('Đã tải xuống file phân tích tin tức (.md).');
  };

  const filteredHistory = useMemo(() => {
    const q = historyQuery.trim().toLowerCase();
    return history.filter((item) => {
      if (axisFilter !== 'all' && !item.axesImpacted.includes(axisFilter)) {
        return false;
      }
      if (!q) return true;
      return (
        item.article.title.toLowerCase().includes(q) ||
        item.article.source.toLowerCase().includes(q) ||
        item.headlineSummary.toLowerCase().includes(q)
      );
    });
  }, [history, historyQuery, axisFilter]);

  const activeRegime = activeResult
    ? POLICY_REGIMES.find(
        (r) => r.id === activeResult.policyRegimeAssessment.suggestedRegime
      ) ?? POLICY_REGIMES[1]
    : null;

  return (
    <div className="news-workspace">
      <header className="page-header">
        <div>
          <h2 className="page-title">Phân tích Tin tức Vĩ mô (Link → Luận điểm)</h2>
          <p className="page-desc">
            Dán đường dẫn bài báo hoặc nội dung tin tức để hệ thống đọc hiểu và đánh
            giá ngay theo cả 2 bộ khung của MacroLab VN:{' '}
            <strong>Top-down 4 bước (3 Trục – Chính sách – Truyền dẫn – 3 Giỏ ngành)</strong>{' '}
            và <strong>Mô hình AD–AS / 4 Mùa Kinh tế</strong>.
          </p>
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="btn btn-sm"
            onClick={onOpenAiSettings}
          >
            <SlidersHorizontal size={14} />
            <span>
              {hasAiKey
                ? `Đang bật AI (${aiConfig.provider === 'gemini' ? 'Gemini' : 'OpenAI'})`
                : 'Chế độ Cục bộ · Bật AI nâng cao'}
            </span>
          </button>
        </div>
      </header>

      {/* Zone 1: Input Panel */}
      <section className="panel news-input-panel">
        <div className="news-input-top">
          <div className="subtabs" style={{ marginBottom: 0, paddingBottom: 0, borderBottom: 'none' }}>
            <button
              type="button"
              className={`subtab-btn ${inputMode === 'url' ? 'active' : ''}`}
              onClick={() => {
                setInputMode('url');
                setFetchError(null);
              }}
            >
              <Link2 size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} />
              Dán link bài báo (URL)
            </button>
            <button
              type="button"
              className={`subtab-btn ${inputMode === 'search' ? 'active' : ''}`}
              onClick={() => {
                setInputMode('search');
                setFetchError(null);
              }}
            >
              <Search size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} />
              Tìm tin vĩ mô (Exa)
            </button>
            <button
              type="button"
              className={`subtab-btn ${inputMode === 'manual' ? 'active' : ''}`}
              onClick={() => {
                setInputMode('manual');
                setFetchError(null);
              }}
            >
              <FileText size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} />
              Dán nội dung thủ công (Dự phòng paywall/tin ngắn)
            </button>
          </div>

          <span className={`pill ${hasAiKey ? 'pill-spring' : 'pill-neutral'}`}>
            <Sparkles size={12} />
            {hasAiKey
              ? 'Hybrid AI + Đối chiếu số liệu app'
              : 'Quy tắc cục bộ miễn phí (100% không cần key)'}
          </span>
        </div>

        {inputMode === 'url' ? (
          <div className="news-url-row">
            <div className="news-url-input-wrap">
              <Globe size={16} className="news-url-icon" />
              <input
                type="url"
                className="input news-url-input"
                placeholder="Dán link báo tài chính (VD: https://cafef.vn/..., vietstock.vn, vneconomy.vn, cnbc.com...)"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !isLoading) {
                    e.preventDefault();
                    void handleAnalyzeUrl();
                  }
                }}
              />
            </div>
            <button
              type="button"
              className="btn btn-primary"
              disabled={isLoading || !urlInput.trim()}
              onClick={() => void handleAnalyzeUrl()}
            >
              {isLoading ? (
                <>
                  <Loader2 size={15} className="news-spin" />
                  <span>Đang đọc & phân tích...</span>
                </>
              ) : (
                <>
                  <Sparkles size={15} />
                  <span>Đọc & Phân tích</span>
                </>
              )}
            </button>
          </div>
        ) : inputMode === 'search' ? (
          <div className="news-search-panel">
            <div className="news-search-topics">
              <button
                type="button"
                className={`scenario-chip ${searchTopic === 'all' ? 'active' : ''}`}
                disabled={searchLoading}
                onClick={() => void handleSearchNews('all')}
              >
                Tất cả VN & Fed
              </button>
              <button
                type="button"
                className={`scenario-chip ${searchTopic === 'vn' ? 'active' : ''}`}
                disabled={searchLoading}
                onClick={() => void handleSearchNews('vn')}
              >
                Vĩ mô & Tiền tệ VN
              </button>
              <button
                type="button"
                className={`scenario-chip ${searchTopic === 'fed' ? 'active' : ''}`}
                disabled={searchLoading}
                onClick={() => void handleSearchNews('fed')}
              >
                Fed & Lãi suất Mỹ
              </button>
            </div>

            <div className="news-url-row">
              <div className="news-url-input-wrap">
                <Search size={16} className="news-url-icon" />
                <input
                  type="text"
                  className="input news-url-input"
                  placeholder="Nhập chủ đề (VD: NHNN OMO tỷ giá, Fed FOMC CPI, đầu tư công FDI...)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !searchLoading) {
                      e.preventDefault();
                      void handleSearchNews();
                    }
                  }}
                />
              </div>
              <button
                type="button"
                className="btn btn-primary"
                disabled={searchLoading || isLoading}
                onClick={() => void handleSearchNews()}
              >
                {searchLoading ? (
                  <>
                    <Loader2 size={15} className="news-spin" />
                    <span>Đang tìm tin...</span>
                  </>
                ) : (
                  <>
                    <Search size={15} />
                    <span>Tìm tin mới (Exa)</span>
                  </>
                )}
              </button>
            </div>

            {searchMessage && (
              <div className="fw-warning-strip">
                <AlertTriangle size={15} />
                <span>{searchMessage}</span>
              </div>
            )}

            {searchResults.length > 0 && (
              <div className="news-search-results">
                {searchResults.map((item) => (
                  <div key={item.url} className="news-search-card">
                    <div className="news-search-card-body">
                      <div className="news-meta-line">
                        <strong>{item.source}</strong>
                        {item.publishedAt && (
                          <span className="mono">· {item.publishedAt}</span>
                        )}
                      </div>
                      <div className="news-search-card-title">{item.title}</div>
                      {item.description && (
                        <p className="news-search-card-desc">
                          {item.description}
                        </p>
                      )}
                    </div>
                    <div className="news-search-card-actions">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-ghost btn-sm"
                      >
                        <ExternalLink size={13} />
                        <span>Mở bài</span>
                      </a>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        disabled={isLoading}
                        onClick={() => void handleAnalyzeSearchedArticle(item)}
                      >
                        <Sparkles size={13} />
                        <span>Phân tích ngay</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="news-manual-form">
            <div className="grid-2">
              <div>
                <label className="field-label" htmlFor="news-manual-title">
                  Tiêu đề tin tức (tùy chọn)
                </label>
                <input
                  id="news-manual-title"
                  type="text"
                  className="input"
                  placeholder="VD: NHNN phát hành tín phiếu hút ròng khi USD/VND tăng..."
                  value={manualTitle}
                  onChange={(e) => setManualTitle(e.target.value)}
                />
              </div>
              <div>
                <label className="field-label" htmlFor="news-manual-source">
                  Nguồn tin / Link gốc (tùy chọn)
                </label>
                <input
                  id="news-manual-source"
                  type="text"
                  className="input"
                  placeholder="VD: CafeF, Bloomberg, Báo cáo CTCK..."
                  value={manualSource}
                  onChange={(e) => setManualSource(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="field-label" htmlFor="news-manual-body">
                Nội dung bài báo / đoạn tin vĩ mô *
              </label>
              <textarea
                id="news-manual-body"
                className="textarea"
                rows={5}
                placeholder="Dán nguyên văn bài báo hoặc bản tin vĩ mô vào đây (rất hữu ích khi trang báo có paywall hoặc chặn bot)..."
                value={manualContent}
                onChange={(e) => setManualContent(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn btn-primary"
                disabled={isLoading || manualContent.trim().length < 30}
                onClick={() => void handleAnalyzeManual()}
              >
                {isLoading ? (
                  <>
                    <Loader2 size={15} className="news-spin" />
                    <span>Đang phân tích...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={15} />
                    <span>Phân tích đoạn tin này</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {fetchError && (
          <div className="fw-warning-strip" style={{ marginTop: 4 }}>
            <AlertTriangle size={15} />
            <span>{fetchError}</span>
          </div>
        )}

        {/* Preset News Samples */}
        <div className="news-presets-row">
          <span className="news-presets-label">Thử nhanh với tin mẫu:</span>
          {NEWS_PRESET_SAMPLES.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className="scenario-chip"
              disabled={isLoading}
              onClick={() => void handleRunPreset(preset.id)}
            >
              <span className="news-preset-badge">{preset.badge}</span>{' '}
              {preset.article.title.slice(0, 58)}…
            </button>
          ))}
        </div>
      </section>

      {/* Main Content Grid: Result Card + Saved History Sidebar */}
      <div className="news-layout-grid">
        {/* Zone 2: Analysis Output */}
        <div className="news-result-col">
          {!activeResult ? (
            <section className="panel news-empty-state">
              <Sparkles size={26} style={{ color: 'var(--accent-primary)' }} />
              <h3 className="panel-title">Chưa có tin tức nào được phân tích</h3>
              <p className="panel-subtitle" style={{ maxWidth: '52ch' }}>
                Dán một link báo kinh tế – tài chính ở ô phía trên, dán nội dung thủ
                công hoặc bấm vào một <strong>tin mẫu</strong> để xem phiếu đánh giá
                vĩ mô hoàn chỉnh theo cả 2 khung lý thuyết.
              </p>
            </section>
          ) : (
            <article className="panel news-report-card">
              {/* Report Header */}
              <div className="news-report-head">
                <div className="news-badge-row">
                  <span
                    className={`pill ${IMPORTANCE_META[activeResult.importance].pillClass}`}
                  >
                    {IMPORTANCE_META[activeResult.importance].label}
                  </span>
                  <span
                    className={`pill ${SENTIMENT_META[activeResult.sentiment].pillClass}`}
                  >
                    {SENTIMENT_META[activeResult.sentiment].label}
                  </span>
                  <span className="pill pill-neutral">
                    {HORIZON_LABEL[activeResult.horizon]}
                  </span>
                  <span
                    className={`pill ${
                      activeResult.engineMode === 'ai'
                        ? 'pill-winter'
                        : 'pill-neutral'
                    }`}
                  >
                    {activeResult.engineMode === 'ai'
                      ? `AI: ${activeResult.aiModelUsed || 'Nâng cao'}`
                      : 'Bộ quy tắc cục bộ'}
                  </span>
                </div>

                <h3 className="news-report-title">{activeResult.article.title}</h3>

                <div className="news-meta-line">
                  <span>
                    Nguồn: <strong>{activeResult.article.source}</strong>
                  </span>
                  {activeResult.article.publishedAt && (
                    <span className="mono">
                      · {activeResult.article.publishedAt.slice(0, 10)}
                    </span>
                  )}
                  <span className="mono">
                    · {activeResult.article.wordCount} từ
                  </span>
                  {activeResult.article.url &&
                    /^https?:\/\//i.test(activeResult.article.url) && (
                      <a
                        href={activeResult.article.url}
                        target="_blank"
                        rel="noreferrer"
                        className="news-source-link"
                      >
                        Mở link gốc <ExternalLink size={12} />
                      </a>
                    )}
                </div>

                {activeResult.fallbackReason && (
                  <div className="fw-warning-strip" style={{ marginTop: 8 }}>
                    <AlertTriangle size={14} />
                    <span>{activeResult.fallbackReason}</span>
                  </div>
                )}
              </div>

              {/* Action Toolbar */}
              <div className="news-action-bar">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onPushToFramework(activeResult)}
                >
                  <Layers size={14} />
                  <span>Đẩy sang Thực hành 4 bước</span>
                  <ArrowUpRight size={13} />
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => onPushToWorkbench(activeResult)}
                >
                  <ClipboardCheck size={14} />
                  <span>Đẩy sang Bàn A–Z</span>
                  <ArrowUpRight size={13} />
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => void handleCopyMarkdown()}
                >
                  <Copy size={14} />
                  <span>Copy Markdown</span>
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={handleDownloadMarkdown}
                >
                  <Download size={14} />
                  <span>Tải .md</span>
                </button>
                {activeResult.engineMode === 'local' && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={onOpenAiSettings}
                  >
                    <Sparkles size={14} />
                    <span>Bật AI phân tích sâu hơn</span>
                  </button>
                )}
              </div>

              {/* Executive Summary & Red Flags */}
              <section className="news-section">
                <h4 className="fw-sheet-sec-title">
                  1. Tóm tắt bản chất tin & Cảnh báo 3 Trục
                </h4>
                <p className="news-summary-text">{activeResult.headlineSummary}</p>

                <div className="news-axes-metrics-row">
                  <div>
                    <span className="fw-mini-label">Trục bị tác động</span>
                    <div className="fw-tag-wrap" style={{ marginTop: 4 }}>
                      {activeResult.axesImpacted.map((axisId) => {
                        const axis = MACRO_AXES.find((a) => a.id === axisId);
                        return (
                          <span key={axisId} className="pill pill-winter">
                            {axis?.title.split('—')[0].trim()} —{' '}
                            {axis?.title.split('—')[1]?.trim()}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {activeResult.keyMetricsExtracted.length > 0 && (
                    <div>
                      <span className="fw-mini-label">Số liệu trích từ bài</span>
                      <div className="fw-tag-wrap" style={{ marginTop: 4 }}>
                        {activeResult.keyMetricsExtracted.map((m) => (
                          <span key={m} className="pill pill-neutral mono">
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {activeResult.redFlagsTriggered.length > 0 ? (
                  <div className="fw-trigger-box">
                    <div className="fw-sheet-box-label">
                      <AlertTriangle
                        size={12}
                        style={{ verticalAlign: '-1px', marginRight: 5 }}
                      />
                      Red Flag phát hiện ({activeResult.redFlagsTriggered.length})
                    </div>
                    <ul className="news-bullet-list">
                      {activeResult.redFlagsTriggered.map((rf) => (
                        <li key={rf}>{rf}</li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="fw-sheet-box tone-spring">
                    <div className="fw-sheet-box-label">
                      <CheckCircle2
                        size={12}
                        style={{ verticalAlign: '-1px', marginRight: 5 }}
                      />
                      Không phát hiện Red Flag đứt gãy tức thời
                    </div>
                  </div>
                )}
              </section>

              {/* Dual Framework Breakdown */}
              <section className="news-section">
                <h4 className="fw-sheet-sec-title">
                  2. Giải mã theo 2 Khung Lý thuyết (AD–AS / 4 Mùa & 4 Bước Top-down)
                </h4>
                <div className="grid-2">
                  <div className="fw-sheet-box">
                    <div className="fw-sheet-box-label">
                      Khung A–Z: Mô hình AD–AS & 4 Mùa Kinh tế
                    </div>
                    <div className="fw-tag-wrap" style={{ margin: '7px 0' }}>
                      <span className="pill pill-neutral mono">
                        Trục: {activeResult.adAsAssessment.macroAxis}
                      </span>
                      <span className="pill pill-neutral mono">
                        AD: {formatShiftArrow(activeResult.adAsAssessment.shifts.adShift)}
                      </span>
                      <span className="pill pill-neutral mono">
                        SRAS: {formatShiftArrow(activeResult.adAsAssessment.shifts.srasShift)}
                      </span>
                    </div>
                    <p>
                      <strong>Hàm ý 4 Mùa:</strong>{' '}
                      {activeResult.adAsAssessment.seasonImplication}
                    </p>
                    <p>{activeResult.adAsAssessment.explanation}</p>
                  </div>

                  <div className="fw-sheet-box">
                    <div className="fw-sheet-box-label">
                      <Scale
                        size={12}
                        style={{ verticalAlign: '-1px', marginRight: 5 }}
                      />
                      Khung 4 Bước: Chế độ Chính sách & EPS × P/E
                    </div>
                    {activeRegime && (
                      <div style={{ margin: '7px 0' }}>
                        <span className={`pill pill-${activeRegime.tone}`}>
                          {activeRegime.title}
                        </span>
                      </div>
                    )}
                    <p>
                      <strong>EPS (Vĩ mô thực):</strong>{' '}
                      {activeResult.policyRegimeAssessment.epsImpact}
                    </p>
                    <p>
                      <strong>P/E (Vĩ mô tiền tệ):</strong>{' '}
                      {activeResult.policyRegimeAssessment.peImpact}
                    </p>
                    <p>
                      <strong>Phản ứng chính sách:</strong>{' '}
                      {activeResult.policyRegimeAssessment.policyNote}
                    </p>
                  </div>
                </div>
              </section>

              {/* Transmission Channels & 3 Sector Buckets */}
              <section className="news-section">
                <h4 className="fw-sheet-sec-title">
                  3. Kênh Truyền dẫn BCTC & Phân hóa 3 Giỏ Ngành
                </h4>

                {activeResult.transmissionDetails.length > 0 && (
                  <div className="news-trans-list">
                    {activeResult.transmissionDetails.map((item, idx) => (
                      <div key={`${item.channelLabel}-${idx}`} className="news-trans-item">
                        <span className="pill pill-neutral">
                          {item.channelLabel}
                        </span>
                        <span>{item.detail}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="grid-3">
                  <div className="fw-sheet-box tone-spring">
                    <div className="fw-sheet-box-label">
                      Giỏ 1: Ưu tiên / Hưởng lợi
                    </div>
                    <ul className="news-bullet-list">
                      {activeResult.sectorImpact.priority.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="fw-sheet-box">
                    <div className="fw-sheet-box-label">
                      Giỏ 2: Phân hóa / Chọn lọc
                    </div>
                    <ul className="news-bullet-list">
                      {activeResult.sectorImpact.selective.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="fw-sheet-box tone-stagflation">
                    <div className="fw-sheet-box-label">
                      Giỏ 3: Thận trọng / Áp lực
                    </div>
                    <ul className="news-bullet-list">
                      {activeResult.sectorImpact.cautious.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              {/* Devil's Advocate & Action Conclusion */}
              <section className="news-section">
                <h4 className="fw-sheet-sec-title">
                  4. Tự Phản biện & Kết luận Hành động
                </h4>
                <div className="grid-2">
                  <div className="fw-sheet-box">
                    <div className="fw-sheet-box-label">
                      <ShieldAlert
                        size={12}
                        style={{ verticalAlign: '-1px', marginRight: 5 }}
                      />
                      Kiểm tra Priced-in
                    </div>
                    <p>{activeResult.devilsAdvocate.pricedInQuestion}</p>
                  </div>
                  <div className="fw-sheet-box">
                    <div className="fw-sheet-box-label">
                      Mốc theo dõi tiếp theo (Trigger)
                    </div>
                    <p>{activeResult.devilsAdvocate.nextTrigger}</p>
                  </div>
                </div>

                <div className="news-conclusion-box">
                  <div className="fw-sheet-box-label">Kết luận hành động</div>
                  <p>{activeResult.actionConclusion}</p>
                </div>
              </section>

              {/* Collapsible Raw Article Preview */}
              <div className="news-raw-toggle">
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setShowRawArticle((prev) => !prev)}
                >
                  <FileText size={13} />
                  <span>
                    {showRawArticle
                      ? 'Ẩn nội dung bài báo đã trích xuất'
                      : 'Xem nội dung bài báo đã trích xuất'}
                  </span>
                </button>
                {showRawArticle && (
                  <pre className="brief-preview" style={{ minHeight: 120, marginTop: 8 }}>
                    {activeResult.article.content}
                  </pre>
                )}
              </div>
            </article>
          )}
        </div>

        {/* Zone 3: Saved News History */}
        <aside className="panel news-history-col">
          <div className="panel-header" style={{ marginBottom: 10 }}>
            <div>
              <h3 className="panel-title">
                <History size={15} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                Lịch sử tin ({history.length})
              </h3>
              <p className="panel-subtitle">
                Lưu cục bộ trên trình duyệt để xem lại và đối chiếu.
              </p>
            </div>
          </div>

          <div className="news-history-filters">
            <div className="news-search-wrap">
              <Search size={14} className="news-url-icon" />
              <input
                type="text"
                className="input news-url-input"
                placeholder="Tìm tiêu đề, nguồn..."
                value={historyQuery}
                onChange={(e) => setHistoryQuery(e.target.value)}
              />
            </div>
            <select
              className="select"
              aria-label="Lọc lịch sử theo trục vĩ mô"
              value={axisFilter}
              onChange={(e) =>
                setAxisFilter(e.target.value as MacroAxisId | 'all')
              }
            >
              <option value="all">Tất cả 3 trục</option>
              <option value="external">Trục 1: Bên ngoài</option>
              <option value="monetary">Trục 2: Tiền tệ VN</option>
              <option value="real">Trục 3: Kinh tế thực</option>
            </select>
          </div>

          <div className="news-history-list">
            {filteredHistory.length === 0 ? (
              <div className="fw-empty-hint">
                Chưa có bản ghi nào khớp bộ lọc.
              </div>
            ) : (
              filteredHistory.map((item) => {
                const isSelected = activeResult?.id === item.id;
                return (
                  <div
                    key={item.id}
                    className={`news-history-item ${isSelected ? 'selected' : ''}`}
                  >
                    <button
                      type="button"
                      className="news-history-open-btn"
                      onClick={() => {
                        setActiveResult(item);
                        setShowRawArticle(false);
                      }}
                    >
                      <div className="news-history-top">
                        <span
                          className={`pill ${
                            SENTIMENT_META[item.sentiment].pillClass
                          }`}
                          style={{ fontSize: 11, padding: '1px 7px' }}
                        >
                          {SENTIMENT_META[item.sentiment].label}
                        </span>
                        <span className="mono news-history-date">
                          {new Date(item.analyzedAt).toLocaleDateString('vi-VN')}
                        </span>
                      </div>
                      <div className="news-history-title">
                        {item.article.title}
                      </div>
                      <div className="news-history-meta">
                        {item.article.source} ·{' '}
                        {item.redFlagsTriggered.length > 0
                          ? `${item.redFlagsTriggered.length} Red Flag`
                          : 'Không Red Flag'}
                      </div>
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm news-history-del"
                      title="Xóa bản ghi tin này"
                      onClick={() => {
                        onDeleteResult(item.id);
                        if (activeResult?.id === item.id) {
                          setActiveResult(
                            history.find((h) => h.id !== item.id) ?? null
                          );
                        }
                      }}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
