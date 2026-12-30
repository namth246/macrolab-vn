# MacroLab VN — Web App Thực hành Phân tích Vĩ mô A–Z

Ứng dụng web thực hành và làm việc phân tích vĩ mô dành cho **Môi giới & Tư vấn Chứng khoán**, số hóa trọn vẹn 3 tài liệu gốc kèm dữ liệu vĩ mô thực tế VN & Mỹ đến cuối 2026, đồng bộ trực tuyến miễn phí (FRED, tỷ giá USD/VND hằng ngày, World Bank đa năm) và kéo số liệu từ Google Sheet cá nhân.

## 1. Chạy cục bộ trên máy Windows

```powershell
# Mở trên máy tính hiện tại (http://localhost:5173)
npm.cmd run dev

# Hoặc mở để điện thoại/máy khác CÙNG Wi-Fi truy cập được
npm.cmd run dev -- --host
```

## 2. Đưa lên mạng miễn phí bằng Vercel (mở mọi lúc, mọi thiết bị)

Dự án đã được cấu hình sẵn `vercel.json` và các serverless API (`api/fred.js`, `api/fetch-news.js`, `api/search-news.js`, `api/gsheet-csv.js`) nên toàn bộ tính năng — kể cả **Đồng bộ trực tuyến FRED**, **Đọc & Tìm tin vĩ mô** và **Đồng bộ Google Sheet VN** — đều chạy đầy đủ khi deploy lên Vercel.

### Biến môi trường tùy chọn trên Vercel (Tích hợp Live API)
Vào **Vercel Project → Settings → Environment Variables** để cấu hình (xem mẫu trong `.env.example`):
- `FIRECRAWL_API_KEY`: Dự phòng cho `/api/fetch-news` tự động đọc các trang báo JS-rendered hoặc chặn bot.
- `EXA_API_KEY`: Kích hoạt tab **Tìm tin vĩ mô (Exa)** qua `/api/search-news`.
- `FRED_API_KEY`: *(Tùy chọn)* Dùng FRED Official API cho `/api/fred` (nếu bỏ trống sẽ tự fallback về `fredgraph.csv`).

### Cách A — Qua GitHub + Vercel (không cần gõ lệnh deploy, dễ cập nhật về sau)
1. Đẩy thư mục `ptich_vi_mo` lên một kho (repo) GitHub cá nhân (có thể để **Private**).
2. Đăng nhập [vercel.com](https://vercel.com) (tài khoản miễn phí) → bấm **Add New... → Project** → chọn repo GitHub vừa tạo.
3. Vercel tự nhận diện cấu hình Vite từ `vercel.json` → bấm **Deploy** và chờ ~45 giây để nhận đường link `https://ten-du-an.vercel.app`.

### Cách B — Deploy trực tiếp từ máy bằng Vercel CLI (không cần GitHub)
Mở PowerShell tại `c:\Users\thinkpad\Documents\workspace\ptich_vi_mo` và chạy:

```powershell
npx.cmd vercel login
npx.cmd vercel --prod
```

Làm theo hướng dẫn đăng nhập trình duyệt và bấm Enter giữ mặc định — Vercel sẽ cấp ngay link HTTPS chạy trên mọi điện thoại và máy tính.

## 3. Chuyển dữ liệu Nhật ký giữa máy tính và điện thoại
- Dữ liệu Nhật ký & bản nháp được lưu cục bộ trên từng trình duyệt (`localStorage`).
- Để chuyển Nhật ký sang thiết bị khác: vào **Nhật ký Phân tích** → bấm **Sao lưu JSON** trên máy cũ, gửi file sang máy mới → bấm **Nhập JSON** để gộp toàn bộ bản ghi.
- Số liệu vĩ mô VN dùng chung nhiều thiết bị chỉ cần dán cùng một link Google Sheet công khai trong mục **Cập nhật số liệu VN**.

## 4. Lệnh kiểm thử

```powershell
npm.cmd test
npm.cmd run build
```
