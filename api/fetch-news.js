// Vercel Serverless Function: GET /api/fetch-news?url=<encodedArticleUrl>
// Fetches public macro/financial news articles server-side (avoiding browser CORS)
// and extracts clean title, source, published date, description, and body text.
// When FIRECRAWL_API_KEY is configured on Vercel, automatically falls back to
// Firecrawl Scrape API for JS-rendered or anti-bot protected pages.

const MAX_HTML_BYTES = 1_500_000;
const MAX_CONTENT_CHARS = 9000;
const FETCH_TIMEOUT_MS = 8500;
const FIRECRAWL_TIMEOUT_MS = 16000;

function isPrivateOrBlockedHost(hostname) {
  const lower = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (
    lower === 'localhost' ||
    lower === '0.0.0.0' ||
    lower === '::1' ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal') ||
    lower.endsWith('.localhost')
  ) {
    return true;
  }

  // Block raw IPv4 private, loopback, link-local, and metadata ranges
  const ipv4Match = lower.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const [, a, b] = ipv4Match.map(Number);
    if (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127)
    ) {
      return true;
    }
  }

  // Block IPv6 unique local / link-local
  if (
    lower.startsWith('fc') ||
    lower.startsWith('fd') ||
    lower.startsWith('fe80:')
  ) {
    return true;
  }

  return false;
}

export function validateNewsUrl(rawUrl) {
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return {
      ok: false,
      error: 'Đường dẫn URL không hợp lệ. Hãy dán link đầy đủ bắt đầu bằng https://',
    };
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return {
      ok: false,
      error: 'Chỉ hỗ trợ đường dẫn web http:// hoặc https://.',
    };
  }

  if (!parsed.hostname || !parsed.hostname.includes('.') || isPrivateOrBlockedHost(parsed.hostname)) {
    return {
      ok: false,
      error: 'Không hỗ trợ truy cập địa chỉ nội bộ hoặc tên miền không hợp lệ.',
    };
  }

  return { ok: true, url: parsed.toString(), hostname: parsed.hostname };
}

function decodeHtmlEntities(text) {
  return text
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&ndash;|&mdash;/gi, '–')
    .replace(/&ldquo;|&rdquo;/gi, '"')
    .replace(/&lsquo;|&rsquo;/gi, "'")
    .replace(/&#(\d+);/g, (_, code) => {
      const n = Number(code);
      return Number.isFinite(n) ? String.fromCodePoint(n) : '';
    })
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const n = parseInt(hex, 16);
      return Number.isFinite(n) ? String.fromCodePoint(n) : '';
    });
}

function stripTags(html) {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function readMetaContent(html, keys) {
  for (const key of keys) {
    const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const patterns = [
      new RegExp(
        `<meta[^>]+(?:property|name)=["']${escaped}["'][^>]+content=["']([^"']+)["'][^>]*>`,
        'i'
      ),
      new RegExp(
        `<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${escaped}["'][^>]*>`,
        'i'
      ),
    ];
    for (const regex of patterns) {
      const match = html.match(regex);
      if (match?.[1]?.trim()) {
        return decodeHtmlEntities(match[1].trim());
      }
    }
  }
  return '';
}

export function extractArticleFromHtml(html, pageUrl) {
  const hostname = (() => {
    try {
      return new URL(pageUrl).hostname.replace(/^www\./i, '');
    } catch {
      return 'Nguồn web';
    }
  })();

  const ogTitle = readMetaContent(html, ['og:title', 'twitter:title']);
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const titleTagMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title =
    ogTitle ||
    (h1Match ? stripTags(h1Match[1]) : '') ||
    (titleTagMatch ? stripTags(titleTagMatch[1]) : '') ||
    'Bài viết vĩ mô chưa xác định tiêu đề';

  const description = readMetaContent(html, [
    'og:description',
    'description',
    'twitter:description',
  ]);

  const source =
    readMetaContent(html, ['og:site_name', 'application-name']) || hostname;

  const timeTagMatch = html.match(/<time[^>]+datetime=["']([^"']+)["'][^>]*>/i);
  const publishedAt =
    readMetaContent(html, [
      'article:published_time',
      'pubdate',
      'publishdate',
      'datePublished',
      'DC.date.issued',
    ]) ||
    timeTagMatch?.[1] ||
    '';

  // Remove noisy blocks
  const cleanedHtml = html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<footer[\s\S]*?<\/footer>/gi, ' ')
    .replace(/<aside[\s\S]*?<\/aside>/gi, ' ')
    .replace(/<form[\s\S]*?<\/form>/gi, ' ');

  // Prefer <article> or <main> container when substantial
  const articleMatch = cleanedHtml.match(/<article[^>]*>([\s\S]*?)<\/article>/i);
  const mainMatch = cleanedHtml.match(/<main[^>]*>([\s\S]*?)<\/main>/i);

  const pickParagraphs = (fragment) => {
    const paragraphs = [];
    const pRegex = /<(?:p|h2|h3|li)[^>]*>([\s\S]*?)<\/(?:p|h2|h3|li)>/gi;
    let match;
    while ((match = pRegex.exec(fragment)) !== null) {
      const text = stripTags(match[1]);
      if (text.length >= 28) {
        paragraphs.push(text);
      }
    }
    return paragraphs;
  };

  let paragraphs = [];
  if (articleMatch) {
    paragraphs = pickParagraphs(articleMatch[1]);
  }
  if (paragraphs.join('\n').length < 320 && mainMatch) {
    paragraphs = pickParagraphs(mainMatch[1]);
  }
  if (paragraphs.join('\n').length < 240) {
    paragraphs = pickParagraphs(cleanedHtml);
  }

  // Deduplicate identical consecutive lines
  const uniqueParagraphs = [];
  const seen = new Set();
  for (const p of paragraphs) {
    if (!seen.has(p)) {
      seen.add(p);
      uniqueParagraphs.push(p);
    }
  }

  let content = uniqueParagraphs.join('\n\n').trim();
  if (description && !content.includes(description.slice(0, 40))) {
    content = content ? `${description}\n\n${content}` : description;
  }
  if (content.length > MAX_CONTENT_CHARS) {
    content = `${content.slice(0, MAX_CONTENT_CHARS).trim()}…`;
  }

  const wordCount = content ? content.split(/\s+/).filter(Boolean).length : 0;

  return {
    url: pageUrl,
    title,
    source,
    publishedAt,
    description,
    content,
    wordCount,
  };
}

export function cleanFirecrawlMarkdown(markdown) {
  if (!markdown || typeof markdown !== 'string') return '';
  let text = markdown
    // Remove markdown image tags ![alt](url)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    // Convert markdown links [label](url) -> label
    .replace(/\[([^\]]+)\]\((?:https?:\/\/|mailto:|\/)[^)]*\)/g, '$1')
    // Strip heading hashes while keeping line breaks
    .replace(/^#{1,6}\s+/gm, '')
    // Collapse excess blank lines
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  if (text.length > MAX_CONTENT_CHARS) {
    text = `${text.slice(0, MAX_CONTENT_CHARS).trim()}…`;
  }
  return text;
}

async function scrapeViaFirecrawl(targetUrl) {
  const apiKey = process.env.FIRECRAWL_API_KEY?.trim();
  if (!apiKey) {
    return { ok: false, missingKey: true };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FIRECRAWL_TIMEOUT_MS);

  try {
    const resp = await fetch('https://api.firecrawl.dev/v2/scrape', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        url: targetUrl,
        formats: ['markdown'],
        onlyMainContent: true,
        timeout: 14000,
      }),
    });

    const payload = await resp.json().catch(() => null);
    if (!resp.ok || !payload?.success || !payload?.data) {
      return {
        ok: false,
        error:
          payload?.error ||
          `Firecrawl API trả về mã ${resp.status}.`,
      };
    }

    const data = payload.data;
    const meta = data.metadata || {};
    const hostname = (() => {
      try {
        return new URL(meta.sourceURL || targetUrl).hostname.replace(/^www\./i, '');
      } catch {
        return 'Nguồn web';
      }
    })();

    const content = cleanFirecrawlMarkdown(data.markdown || '');
    const wordCount = content ? content.split(/\s+/).filter(Boolean).length : 0;
    if (wordCount < 20) {
      return {
        ok: false,
        error: 'Firecrawl không trích xuất đủ nội dung văn bản từ trang này.',
      };
    }

    return {
      ok: true,
      article: {
        url: meta.sourceURL || meta.ogUrl || targetUrl,
        title:
          meta.ogTitle ||
          meta.title ||
          'Bài viết vĩ mô',
        source: meta.ogSiteName || meta.siteName || hostname,
        publishedAt:
          meta.publishedTime ||
          meta['article:published_time'] ||
          meta.datePublished ||
          '',
        description: meta.description || meta.ogDescription || '',
        content,
        wordCount,
        provider: 'firecrawl',
      },
    };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error
          ? `Lỗi kết nối Firecrawl: ${err.message}`
          : 'Lỗi kết nối Firecrawl.',
    };
  } finally {
    clearTimeout(timeout);
  }
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const rawUrl = String(req.query?.url ?? '').trim();
  const mode = String(req.query?.mode ?? 'auto').trim().toLowerCase();
  const validation = validateNewsUrl(rawUrl);
  if (!validation.ok) {
    res.status(400).json({ error: validation.error });
    return;
  }

  const sendFirecrawlFallbackOrError = async (fallbackReason) => {
    const fc = await scrapeViaFirecrawl(validation.url);
    if (fc.ok && fc.article) {
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.status(200).json(fc.article);
      return true;
    }

    if (fc.missingKey) {
      res.status(422).json({
        blocked: true,
        error: `${fallbackReason} (Mẹo: cấu hình FIRECRAWL_API_KEY trên Vercel để tự động đọc các trang JS/chống bot, hoặc dùng "Dán nội dung thủ công").`,
      });
      return true;
    }

    res.status(422).json({
      blocked: true,
      error: `${fallbackReason} Firecrawl dự phòng cũng không đọc được (${fc.error || 'lỗi không xác định'}). Hãy dùng chế độ "Dán nội dung thủ công".`,
    });
    return true;
  };

  if (mode === 'firecrawl') {
    await sendFirecrawlFallbackOrError(
      `Yêu cầu đọc bằng Firecrawl cho ${validation.hostname} chưa thành công.`
    );
    return;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const upstream = await fetch(validation.url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'vi-VN,vi;q=0.9,en-US;q=0.8,en;q=0.7',
      },
    });

    if (upstream.status === 401 || upstream.status === 403 || upstream.status === 429) {
      await sendFirecrawlFallbackOrError(
        `Trang nguồn (${validation.hostname}) chặn đọc tự động (HTTP ${upstream.status}).`
      );
      return;
    }

    if (!upstream.ok) {
      await sendFirecrawlFallbackOrError(
        `Không tải được bài viết từ ${validation.hostname} (HTTP ${upstream.status}).`
      );
      return;
    }

    const contentType = upstream.headers.get('content-type') ?? '';
    if (!contentType.includes('text/html') && !contentType.includes('application/xhtml') && !contentType.includes('text/plain')) {
      await sendFirecrawlFallbackOrError(
        `Đường dẫn không trả về trang bài báo HTML (${contentType || 'không rõ định dạng'}).`
      );
      return;
    }

    const rawText = await upstream.text();
    const html = rawText.slice(0, MAX_HTML_BYTES);

    // Detect common bot/challenge interstitial pages without bypassing them
    const lowerHtml = html.toLowerCase();
    if (
      (lowerHtml.includes('just a moment...') && lowerHtml.includes('cloudflare')) ||
      lowerHtml.includes('cf-browser-verification') ||
      lowerHtml.includes('enable javascript and cookies to continue')
    ) {
      await sendFirecrawlFallbackOrError(
        `Trang ${validation.hostname} đang bật lớp kiểm tra trình duyệt/anti-bot.`
      );
      return;
    }

    const article = extractArticleFromHtml(html, upstream.url || validation.url);
    if (article.wordCount < 25) {
      await sendFirecrawlFallbackOrError(
        `Không trích xuất đủ nội dung bài báo từ ${validation.hostname} (có thể trang tải nội dung bằng JavaScript hoặc paywall).`
      );
      return;
    }

    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ ...article, provider: 'direct-html' });
  } catch (err) {
    const isAbort = err instanceof Error && err.name === 'AbortError';
    const msg = isAbort
      ? `Quá thời gian kết nối tới ${validation.hostname}.`
      : `Lỗi kết nối khi tải bài viết: ${err instanceof Error ? err.message : 'không xác định'}.`;
    await sendFirecrawlFallbackOrError(msg);
  } finally {
    clearTimeout(timeout);
  }
}
