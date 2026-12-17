# CLAUDE.md - EnjoyVN Landing

Landing page / hub thương hiệu của `enjoyvn.com`. Travel là app chính (đang hoàn thiện), Food là "Coming soon". Trang riêng của Travel nằm ở repo `enjoyvn-web`.

## Stack
- Create React App (react-scripts 5) + React 18 + TypeScript
- Tailwind CSS 3 + MUI 5 (`@mui/material`, `@mui/icons-material`)

## Lệnh
```bash
npm start                # Dev server (port 3000)
npm run build            # Build production
npx tsc --noEmit         # Kiểm tra type
```

## Biến môi trường
Khai báo trong `.env.example` (copy sang `.env.local`), đọc tập trung ở `src/config.ts` (`APP_LINKS`). Tất cả là `REACT_APP_*`:
`TRAVEL_APP_URL`, `TRAVEL_IOS_URL`, `TRAVEL_ANDROID_URL`, `CONTACT_EMAIL`, `PRIVACY_URL`, `FACEBOOK_URL`, `INSTAGRAM_URL`, `TIKTOK_URL`.
- Không hardcode URL, không default giả. Biến rỗng thì nút store disabled + nhãn "Coming soon", link footer bị ẩn; nút "Download Travel App" rỗng thì cuộn tới `#download`.
- Không commit `.env*` thật.

## Brand
- Màu chủ đạo xanh dương `#0A6CFF` ("Biển xanh"): Tailwind `brand` (`DEFAULT`/`dark`/`light`), MUI `palette.primary`.
- Font Plus Jakarta Sans (Google Fonts trong `public/index.html`, Tailwind `font-sans`, MUI theme).
- CẤM màu cam/đỏ/vàng và gradient cam-xanh lá. CẤM emoji trên giao diện (dùng icon MUI).
- Travel luôn đứng trước Food ở mọi nơi (Hero, sections, Download, Header, Footer). Food chỉ có badge "Coming soon", không nút store.
- Tên hiển thị: "EnjoyVN Travel", "EnjoyVN Food". Nội dung tiếng Anh.

## Quy tắc code
- Mỗi component <= 300 dòng (ưu tiên < 150), tách component nhỏ, tái sử dụng trước khi tạo mới.
- KHÔNG dùng `any` (dùng generics hoặc `unknown`); TypeScript strict.
- Không `window.location.reload()`; không thêm dependency khi chưa cần.
- Anchor điều hướng: `#travel`, `#food`, `#features`, `#download`.

## Cấu trúc
```
src/
├── config.ts        # APP_LINKS từ env
├── components/      # Header, Hero, TravelApp, FoodApp, Features, Download, Footer, ...
public/              # index.html (meta/og/font), images, logo
```
