// Vercel Serverless Function: GET /api/gsheet-csv?url=<encodedGoogleSheetUrl>
// Strictly scoped to docs.google.com/spreadsheets/d/... public CSV exports.

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const rawUrl = String(req.query?.url ?? '').trim();
  const match = rawUrl.match(
    /^https:\/\/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/
  );
  if (!match) {
    res.status(400).json({
      error:
        'Đường dẫn không hợp lệ. Chỉ chấp nhận link Google Sheets dạng https://docs.google.com/spreadsheets/d/...',
    });
    return;
  }

  try {
    const sheetId = match[1];
    const gidMatch = rawUrl.match(/[?#&]gid=(\d+)/);
    const gidParam = gidMatch ? `&gid=${gidMatch[1]}` : '';
    const exportUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv${gidParam}`;

    const upstream = await fetch(exportUrl, {
      redirect: 'follow',
      headers: { 'User-Agent': 'MacroLabVN/1.0' },
    });
    const contentType = upstream.headers.get('content-type') ?? '';
    const text = await upstream.text();

    if (!upstream.ok || contentType.includes('text/html')) {
      res.status(403).json({
        error:
          'Không đọc được CSV từ Google Sheet. Hãy bật chia sẻ "Bất kỳ ai có đường liên kết (Người xem)".',
      });
      return;
    }

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).send(text);
  } catch (err) {
    res.status(502).json({
      error:
        err instanceof Error ? err.message : 'Lỗi kết nối khi tải Google Sheet.',
    });
  }
}
