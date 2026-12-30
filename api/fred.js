import https from 'node:https';

// Vercel Serverless Function: GET /api/fred?id=FEDFUNDS&cosd=2024-01-01
// Supports official FRED JSON API (when FRED_API_KEY is set on Vercel) with automatic
// fallback to fredgraph.csv over IPv4 HTTP/1.1 for zero-key environments.

const ALLOWED_SERIES = new Set([
  'A191RO1Q156NBEA',
  'CPIAUCSL',
  'DGS10',
  'FEDFUNDS',
  'GFDEGDQ188S',
  'PCEPILFE',
  'UNRATE',
]);

function fetchTextIpv4(url, redirectsLeft = 3) {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      {
        family: 4,
        timeout: 12000,
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
          Accept: 'text/csv,text/plain,*/*',
          'Accept-Encoding': 'identity',
          Connection: 'close',
        },
      },
      (resp) => {
        const status = resp.statusCode ?? 0;
        const loc = resp.headers.location;
        if (status >= 300 && status < 400 && loc && redirectsLeft > 0) {
          resp.resume();
          const nextUrl = new URL(loc, url).toString();
          fetchTextIpv4(nextUrl, redirectsLeft - 1)
            .then(resolve)
            .catch(reject);
          return;
        }
        let body = '';
        resp.setEncoding('utf8');
        resp.on('data', (chunk) => {
          body += chunk;
        });
        resp.on('end', () => {
          resolve({ status, body });
        });
      }
    );
    req.on('timeout', () => {
      req.destroy(new Error('FRED request timed out after 12s'));
    });
    req.on('error', reject);
  });
}

async function fetchViaOfficialFredApi(id, cosd, apiKey) {
  const url =
    `https://api.stlouisfed.org/fred/series/observations` +
    `?series_id=${encodeURIComponent(id)}` +
    `&observation_start=${encodeURIComponent(cosd)}` +
    `&api_key=${encodeURIComponent(apiKey)}` +
    `&file_type=json`;

  const { status, body } = await fetchTextIpv4(url);
  if (status !== 200) return null;

  const parsed = JSON.parse(body);
  if (!Array.isArray(parsed?.observations) || parsed.observations.length === 0) {
    return null;
  }

  const lines = [`observation_date,${id}`];
  for (const obs of parsed.observations) {
    if (obs?.date && obs?.value !== undefined && obs?.value !== '.') {
      lines.push(`${obs.date},${obs.value}`);
    }
  }
  return lines.length > 1 ? lines.join('\n') : null;
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const id = String(req.query?.id ?? '').trim().toUpperCase();
  const cosd = String(req.query?.cosd ?? '2024-01-01').trim();

  if (!ALLOWED_SERIES.has(id)) {
    res
      .status(400)
      .json({ error: 'Mã chuỗi FRED không nằm trong danh sách cho phép.' });
    return;
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(cosd)) {
    res
      .status(400)
      .json({ error: 'Tham số ngày cosd không hợp lệ (YYYY-MM-DD).' });
    return;
  }

  try {
    const apiKey = process.env.FRED_API_KEY?.trim();
    if (apiKey) {
      try {
        const officialCsv = await fetchViaOfficialFredApi(id, cosd, apiKey);
        if (officialCsv) {
          res.setHeader('Content-Type', 'text/csv; charset=utf-8');
          res.setHeader('X-FRED-Source', 'official-api');
          res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
          res.status(200).send(officialCsv);
          return;
        }
      } catch {
        // Fall through to public fredgraph.csv fallback
      }
    }

    const upstreamUrl = `https://fred.stlouisfed.org/graph/fredgraph.csv?id=${encodeURIComponent(id)}&cosd=${encodeURIComponent(cosd)}`;
    const { status, body } = await fetchTextIpv4(upstreamUrl);

    if (status !== 200 || !body.includes('observation_date')) {
      res.status(status >= 400 ? status : 502).json({
        error: `FRED trả về mã trạng thái ${status}.`,
      });
      return;
    }

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('X-FRED-Source', 'fredgraph-csv');
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    res.status(200).send(body);
  } catch (err) {
    res.status(502).json({
      error:
        err instanceof Error
          ? `${err.message}${err.code ? ` (${err.code})` : ''}`
          : 'Không kết nối được tới FRED.',
    });
  }
}
