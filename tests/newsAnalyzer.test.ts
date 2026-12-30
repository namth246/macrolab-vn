import { describe, expect, it } from 'vitest';
// @ts-expect-error Vercel JS serverless helper module
import { cleanFirecrawlMarkdown, extractArticleFromHtml, validateNewsUrl } from '../api/fetch-news.js';
// @ts-expect-error Vercel JS serverless helper module
import { buildExaSearchPayload, normalizeExaResults } from '../api/search-news.js';
import { createBlankThesis } from '../src/data/macroFrameworkData';
import { INITIAL_MACRO_INDICATORS } from '../src/data/macroIndicators';
import { NEWS_PRESET_SAMPLES } from '../src/data/newsPresets';
import {
  analyzeNewsLocally,
  buildNewsAnalysisMarkdown,
  buildWorkbenchDraftFromNews,
  mergeNewsIntoFrameworkRecord,
} from '../src/engine/newsAnalyzerEngine';

describe('News Fetcher Security & HTML Extraction (/api/fetch-news)', () => {
  it('blocks private/localhost URLs and non-http protocols against SSRF', () => {
    expect(validateNewsUrl('http://localhost:3000/test').ok).toBe(false);
    expect(validateNewsUrl('http://127.0.0.1/admin').ok).toBe(false);
    expect(validateNewsUrl('http://169.254.169.254/latest/meta-data').ok).toBe(false);
    expect(validateNewsUrl('http://192.168.1.10/news').ok).toBe(false);
    expect(validateNewsUrl('file:///etc/passwd').ok).toBe(false);
    expect(validateNewsUrl('https://cafef.vn/vi-mo-hom-nay.chn').ok).toBe(true);
  });

  it('extracts title, source, date, and clean paragraphs from HTML', () => {
    const html = `
      <html>
        <head>
          <meta property="og:title" content="NHNN điều tiết OMO giữ ổn định tỷ giá" />
          <meta property="og:site_name" content="CafeF" />
          <meta property="article:published_time" content="2026-12-15T08:00:00Z" />
          <script>const secret = "ignore me";</script>
        </head>
        <body>
          <nav><p>Menu trang chủ tin tức chứng khoán vĩ mô bất động sản</p></nav>
          <article>
            <p>Ngân hàng Nhà nước tiếp tục điều tiết linh hoạt thanh khoản qua kênh OMO để giữ ổn định tỷ giá USD/VND quanh vùng 26.150 đồng.</p>
            <p>Giới phân tích nhận định mặt bằng lãi suất liên ngân hàng qua đêm sẽ duy trì quanh 4,4% trong giai đoạn cao điểm cuối năm.</p>
          </article>
        </body>
      </html>
    `;
    const article = extractArticleFromHtml(html, 'https://cafef.vn/bai-viet.chn');
    expect(article.title).toBe('NHNN điều tiết OMO giữ ổn định tỷ giá');
    expect(article.source).toBe('CafeF');
    expect(article.publishedAt).toBe('2026-12-15T08:00:00Z');
    expect(article.content).toContain('Ngân hàng Nhà nước tiếp tục điều tiết linh hoạt');
    expect(article.content).not.toContain('ignore me');
    expect(article.wordCount).toBeGreaterThan(25);
  });

  it('cleans Firecrawl markdown and normalizes Exa search payloads & results', () => {
    const cleaned = cleanFirecrawlMarkdown(
      '# Tiêu đề\n\n![img](https://example.com/a.jpg)\n\nXem [bài viết](https://cafef.vn/abc.chn) về lãi suất.'
    );
    expect(cleaned).not.toContain('![img]');
    expect(cleaned).not.toContain('https://cafef.vn/abc.chn');
    expect(cleaned).toContain('Xem bài viết về lãi suất.');

    const payload = buildExaSearchPayload('', 'fed', 25);
    expect(payload.numResults).toBe(10);
    expect(payload.query).toContain('Federal Reserve');

    const normalized = normalizeExaResults([
      {
        url: 'https://www.cnbc.com/2026/12/18/fed-williams-ai-inflation-interest-rates.html',
        title: 'Fed Williams on AI inflation',
        publishedDate: '2026-12-18T14:32:22Z',
        highlights: ['AI demand shock could require somewhat higher rates.'],
        text: 'Full text of the CNBC interview about AI-driven inflation and Fed policy.',
      },
    ]);
    expect(normalized).toHaveLength(1);
    expect(normalized[0].source).toBe('cnbc.com');
    expect(normalized[0].publishedAt).toBe('2026-12-18');
    expect(normalized[0].description).toContain('higher rates');
  });
});

describe('Macro News Analyzer Engine (Local + Integration Helpers)', () => {
  it('flags External Red Flags and P/E pressure for hawkish Fed / US10Y preset', () => {
    const fedPreset = NEWS_PRESET_SAMPLES[0].article;
    const res = analyzeNewsLocally(fedPreset, INITIAL_MACRO_INDICATORS);

    expect(res.axesImpacted).toContain('external');
    expect(res.sentiment).toBe('negative');
    expect(res.importance).toBe('inflection');
    expect(res.redFlagsTriggered.length).toBeGreaterThanOrEqual(2);
    expect(res.transmissionIds).toContain('tr-us10y-fed-hawkish');
    expect(res.keyMetricsExtracted.length).toBeGreaterThan(0);
  });

  it('flags Domestic Monetary stress for SBV OMO / USD-VND / Credit-Deposit preset', () => {
    const sbvPreset = NEWS_PRESET_SAMPLES[1].article;
    const res = analyzeNewsLocally(sbvPreset, INITIAL_MACRO_INDICATORS);

    expect(res.axesImpacted).toContain('monetary');
    expect(res.sentiment).toBe('negative');
    expect(res.indicatorIdsImpacted).toContain('mon-usdvnd');
    expect(res.indicatorIdsImpacted).toContain('mon-credit-deposit');
    expect(res.transmissionIds).toContain('tr-deposit-rates');
  });

  it('scores Public Investment & FDI/PMI preset as positive Real Economy boost', () => {
    const realPreset = NEWS_PRESET_SAMPLES[2].article;
    const res = analyzeNewsLocally(realPreset, INITIAL_MACRO_INDICATORS);

    expect(res.axesImpacted).toContain('real');
    expect(res.sentiment).toBe('positive');
    expect(res.adAsAssessment.shifts.adShift).toBe(1);
    expect(res.transmissionIds).toContain('tr-public-investment');
    expect(res.transmissionIds).toContain('tr-fdi-inflow');
    expect(res.sectorImpact.priority.join(' ')).toContain('Hạ tầng');
  });

  it('generates structured Markdown and pushes cleanly to Workbench & 4-Step Framework', () => {
    const realPreset = NEWS_PRESET_SAMPLES[2].article;
    const res = analyzeNewsLocally(realPreset, INITIAL_MACRO_INDICATORS);

    const md = buildNewsAnalysisMarkdown(res);
    expect(md).toContain('# PHÂN TÍCH TIN TỨC VĨ MÔ:');
    expect(md).toContain('## 2. Giải mã theo Khung AD–AS & 4 Bước Top-down');
    expect(md).toContain('## 4. Tự Phản biện & Kết luận Hành động');

    const draft = buildWorkbenchDraftFromNews(res);
    expect(draft.eventTitle).toBe(realPreset.title);
    expect(draft.shifts.adShift).toBe(1);
    expect(draft.answers.A1.status).toBe('done');

    const blankThesis = createBlankThesis('12/2026');
    blankThesis.indicators[8].expectationGap = 'Ghi chú cũ của tôi';
    const merged = mergeNewsIntoFrameworkRecord(blankThesis, res);
    expect(merged.updatedIndicatorCount).toBeGreaterThanOrEqual(2);
    expect(merged.updated.activeTransmissionIds).toContain('tr-public-investment');
    // Preserves existing note non-destructively
    const pubInv = merged.updated.indicators.find((i) => i.id === 'real-public-inv')!;
    expect(pubInv.expectationGap).toContain('Ghi chú cũ của tôi');
    expect(pubInv.expectationGap).toContain(realPreset.title);
  });
});
