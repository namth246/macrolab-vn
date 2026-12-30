// Vercel Serverless Function: GET /api/search-news?q=<query>&topic=all|vn|fed&limit=6
// Uses EXA_API_KEY when configured on Vercel to search live macro & monetary policy news.

const EXA_TIMEOUT_MS = 12000;

const TOPIC_DEFAULT_QUERIES = {
  vn: 'Tin tức kinh tế vĩ mô Việt Nam Ngân hàng Nhà nước OMO tỷ giá lãi suất GDP CPI mới nhất',
  fed: 'Federal Reserve FOMC interest rate inflation US Treasury yield macro news latest',
  all: 'Tin tức kinh tế vĩ mô chính sách tiền tệ Việt Nam NHNN tỷ giá và Fed lãi suất mới nhất',
};

export function buildExaSearchPayload(rawQuery, rawTopic = 'all', rawLimit = 6) {
  const topic = ['vn', 'fed', 'all'].includes(rawTopic) ? rawTopic : 'all';
  const trimmed = String(rawQuery ?? '').trim();
  const query = trimmed || TOPIC_DEFAULT_QUERIES[topic];
  const parsedLimit = Number(rawLimit);
  const numResults = Number.isFinite(parsedLimit)
    ? Math.min(10, Math.max(1, Math.round(parsedLimit)))
    : 6;

  const since = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);

  return {
    query,
    numResults,
    type: 'auto',
    startPublishedDate: `${since}T00:00:00.000Z`,
    contents: {
      text: { maxCharacters: 4000 },
      highlights: { numSentences: 3 },
    },
  };
}

export function normalizeExaResults(rawResults) {
  if (!Array.isArray(rawResults)) return [];
  return rawResults
    .filter((item) => item && typeof item.url === 'string')
    .map((item) => {
      const url = item.url.trim();
      const source = (() => {
        try {
          return new URL(url).hostname.replace(/^www\./i, '');
        } catch {
          return 'Nguồn web';
        }
      })();
      const text = typeof item.text === 'string' ? item.text.trim() : '';
      const highlights = Array.isArray(item.highlights)
        ? item.highlights.filter((h) => typeof h === 'string').join(' ')
        : '';
      const summary =
        highlights ||
        (text ? `${text.slice(0, 240).trim()}…` : '');
      const content = text || highlights;
      const wordCount = content ? content.split(/\s+/).filter(Boolean).length : 0;

      return {
        url,
        title: (item.title && String(item.title).trim()) || url,
        source,
        publishedAt:
          typeof item.publishedDate === 'string'
            ? item.publishedDate.slice(0, 10)
            : '',
        description: summary,
        content,
        wordCount,
      };
    });
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.EXA_API_KEY?.trim();
  if (!apiKey) {
    res.status(200).json({
      ok: false,
      missingKey: true,
      provider: 'exa',
      message:
        'Chưa cấu hình EXA_API_KEY trên Vercel. Bạn vẫn có thể dùng tin nổi bật đã đồng bộ từ Exa MCP hoặc dán link trực tiếp.',
      results: [],
    });
    return;
  }

  const query = String(req.query?.q ?? '').trim();
  const topic = String(req.query?.topic ?? 'all').trim().toLowerCase();
  const limit = req.query?.limit ?? 6;
  const payload = buildExaSearchPayload(query, topic, limit);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), EXA_TIMEOUT_MS);

  try {
    const resp = await fetch('https://api.exa.ai/search', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
      },
      body: JSON.stringify(payload),
    });

    const data = await resp.json().catch(() => null);
    if (!resp.ok || !data) {
      res.status(502).json({
        ok: false,
        provider: 'exa',
        message:
          data?.error || `Exa API trả về mã trạng thái ${resp.status}.`,
        results: [],
      });
      return;
    }

    const results = normalizeExaResults(data.results);
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=3600');
    res.status(200).json({
      ok: true,
      provider: 'exa',
      query: payload.query,
      results,
    });
  } catch (err) {
    res.status(502).json({
      ok: false,
      provider: 'exa',
      message:
        err instanceof Error
          ? `Lỗi kết nối Exa API: ${err.message}`
          : 'Lỗi kết nối Exa API.',
      results: [],
    });
  } finally {
    clearTimeout(timeout);
  }
}
