import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const ALLOWED_FRED_SERIES = new Set([
  'A191RO1Q156NBEA',
  'CPIAUCSL',
  'FEDFUNDS',
  'GFDEGDQ188S',
]);

/**
 * Local dev middleware mirroring the Vercel serverless endpoints (/api/fred & /api/gsheet-csv)
 * so both local development and online deployment use the exact same API contract.
 */
function macroApiDevPlugin(): Plugin {
  return {
    name: 'macrolab-local-api',
    configureServer(server) {
      server.middlewares.use('/api/fred', async (req, res) => {
        try {
          const parsed = new URL(req.url ?? '', 'http://localhost');
          const id = (parsed.searchParams.get('id') ?? '').trim().toUpperCase();
          const cosd = (parsed.searchParams.get('cosd') ?? '2024-01-01').trim();

          if (!ALLOWED_FRED_SERIES.has(id) || !/^\d{4}-\d{2}-\d{2}$/.test(cosd)) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ error: 'Tham số FRED không hợp lệ.' }));
            return;
          }

          const upstreamUrl = `https://fred.stlouisfed.org/graph/fredgraph.csv?id=${encodeURIComponent(id)}&cosd=${encodeURIComponent(cosd)}`;
          const upstream = await fetch(upstreamUrl, {
            headers: { 'User-Agent': 'MacroLabVN/1.0' },
          });
          if (!upstream.ok) {
            res.statusCode = upstream.status;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(
              JSON.stringify({ error: `FRED trả về mã lỗi ${upstream.status}.` })
            );
            return;
          }
          const csv = await upstream.text();
          res.statusCode = 200;
          res.setHeader('Content-Type', 'text/csv; charset=utf-8');
          res.end(csv);
        } catch (err) {
          res.statusCode = 502;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(
            JSON.stringify({
              error:
                err instanceof Error
                  ? err.message
                  : 'Không kết nối được tới FRED.',
            })
          );
        }
      });

      server.middlewares.use('/api/gsheet-csv', async (req, res) => {
        try {
          const parsed = new URL(req.url ?? '', 'http://localhost');
          const rawUrl = parsed.searchParams.get('url') ?? '';
          const match = rawUrl.match(
            /^https:\/\/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/
          );
          if (!match) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(
              JSON.stringify({
                error:
                  'Đường dẫn không hợp lệ. Chỉ chấp nhận link Google Sheets dạng https://docs.google.com/spreadsheets/d/...',
              })
            );
            return;
          }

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
            res.statusCode = 403;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(
              JSON.stringify({
                error:
                  'Không đọc được CSV từ Google Sheet. Hãy đảm bảo file đã bật chia sẻ "Bất kỳ ai có đường liên kết (Người xem)".',
              })
            );
            return;
          }

          res.statusCode = 200;
          res.setHeader('Content-Type', 'text/csv; charset=utf-8');
          res.end(text);
        } catch (err) {
          res.statusCode = 502;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(
            JSON.stringify({
              error:
                err instanceof Error
                  ? err.message
                  : 'Lỗi kết nối khi tải Google Sheet.',
            })
          );
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), macroApiDevPlugin()],
  server: {
    port: 5173,
    open: false,
  },
});
