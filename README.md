# Mylan Pho Express — Website

Website concept cho nhà hàng phở **Mylan Pho Express** (Plano, Texas). React + TypeScript + Vite, không dùng UI library nặng.

## Cách chạy dự án

Yêu cầu: **Node.js 18+** đã cài trên máy.

```bash
# 1. Vào thư mục dự án
cd mylan-pho-express

# 2. Cài dependencies
npm install

# 3. Chạy dev server
npm run dev
```

Mở trình duyệt tại địa chỉ hiện ra trong terminal (thường là `http://localhost:5173`).

### Build bản production

```bash
npm run build   # xuất ra thư mục dist/
npm run preview # xem thử bản build
```

## Cấu trúc thư mục

```
src/
├── components/       # Navbar, Hero, Menu, About, Gallery, LocationHours, Footer
├── data/              # menuData.ts, siteData.ts — nội dung tách riêng khỏi component
├── hooks/             # useReveal.ts — hiệu ứng xuất hiện khi cuộn
├── assets/images/     # chỗ để ảnh thật của quán
├── App.tsx
└── index.css          # design tokens: màu, font, spacing dùng chung
```

## Việc cần làm để hoàn thiện

1. **Thay ảnh placeholder**: hiện site đang dùng ảnh minh hoạ từ Unsplash (trong `src/data/siteData.ts` và `src/components/Hero.tsx`/`About.tsx`) để bạn hình dung bố cục. Hãy chụp ảnh thật của quán (tô phở, không gian, món ăn) và:
   - Đặt file ảnh vào `src/assets/images/`
   - Import và thay vào `src` của các thẻ `<img>` tương ứng
2. **Cập nhật thông tin thật** trong `src/data/siteData.ts`:
   - Địa chỉ chính xác (`addressLine1`, `addressLine2`)
   - Số điện thoại (`phone`, `phoneHref`)
   - Link hệ thống order online thật (`orderUrl`)
   - Link Instagram / Google Maps thật
   - Giờ mở cửa (`hours`)
3. **Cập nhật thực đơn thật** trong `src/data/menuData.ts` — thêm/bớt món, sửa giá.
4. **Favicon**: `public/favicon.svg` hiện là icon tô phở đơn giản, có thể thay bằng logo thật nếu có.

## Ghi chú kỹ thuật

- Không dùng thư viện UI ngoài (không MUI, không Tailwind) — toàn bộ style là CSS thuần, tổ chức theo từng component (`ComponentName.css` đi kèm `ComponentName.tsx`).
- Design tokens (màu sắc, font, khoảng cách) tập trung ở `src/index.css` dưới dạng CSS variables — sửa ở một chỗ, áp dụng toàn site.
- Thực đơn dùng tab chuyển nhóm món (Phở / Khai vị / Nước uống) — thêm nhóm mới bằng cách thêm object vào `menuGroups` trong `menuData.ts`, không cần sửa component.
- Có tôn trọng `prefers-reduced-motion` cho người dùng tắt hiệu ứng chuyển động.
