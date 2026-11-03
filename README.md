# Một đời, bên nhau

Website cưới tiếng Việt, React + Vite, chạy cục bộ và xuất thành site tĩnh. Đã deploy lên Cloudflare Pages: https://vuong-tam.pages.dev .

## Chạy local

```sh
npm install
npm run dev
```

Mở http://127.0.0.1:5173. Build: `npm run build`; xem bản build: `npm run preview`. Thư mục đầu ra là `dist`.

## Cập nhật nội dung qua chat / source

Website chỉ dành cho khách xem thiệp; không có form quản trị, tải ảnh hoặc chỉnh nội dung trên trang. Khi có ảnh/câu chuyện/nhạc/video mới, gửi qua chat để cập nhật trực tiếp mã nguồn.

- Nội dung chính thức tập trung tại `src/content.js`; không đọc nội dung từ localStorage. Các bản tùy chỉnh cũ trên trình duyệt không còn ảnh hưởng tới thiệp.
- Ngày cưới 17/01/2027 lúc 10h sáng (dự kiến) cho cả hai gia đình; ngày âm lịch giữ theo thông tin hai bạn cung cấp. Đếm ngược và lịch .ics cùng dùng 10:00 UTC+7. Lịch tháng 1/2027 đánh đỏ ngày 17.
- Câu chuyện và `milestones` đang để trống, chỉ hiện lời hẹn cập nhật.
- Hai gia đình có địa chỉ, bản đồ và nút lưu lịch riêng.
- Form RSVP dành cho khách vẫn lưu thử vào localStorage (`wedding-rsvps`); chưa gửi hồi đáp tới backend.
- Trước khi công bố, bổ sung giờ tổ chức, thay ảnh minh họa và cân nhắc meta `noindex`.

## Lưu trữ ảnh, âm thanh, video và tệp khác

Hiện tại tài nguyên nằm trong `public/`: ảnh ở `public/images`, MP3 ở `public/audio`, font ở `public/fonts`. Có thể thêm video vào `public/videos` và tệp khác vào `public/files`. Vite sao chép các tệp này vào `dist` khi build để phát hành cùng website.

Các trường `heroSlides[].src`, `storyImage` và `gallery` trong `src/content.js` nhận cả đường dẫn cục bộ (`/images/ten-anh.jpg`) lẫn URL HTTPS. Vì vậy có thể chuyển riêng từng tài nguyên sang R2 sau này, không cần thêm giao diện upload cho khách.

Khi cần lưu video hoặc nhiều tệp dung lượng lớn, có thể tạo bucket R2 và upload qua công cụ quản trị/CLI rồi cập nhật URL trong source. Chưa tạo bucket R2 hoặc upload tài nguyên lên R2. Video sẽ được thêm phần trình chiếu vào trang khi có nội dung cụ thể; việc lưu một tệp không tự tạo trình xem cho mọi định dạng.

Nhạc cưới là “Váy Cưới” — ERIK x Kai Đinh, file MP3 do người dùng cung cấp tại `public/audio/vaycuoi.mp3` (khoảng 3,6 MB, 3 phút 44 giây). Chạm nút nhạc để phát trực tiếp; chạm lần nữa để tạm dừng; bấm lại tiếp tục từ vị trí đang nghe. Nhạc lặp khi hết bài, không mở video hoặc tải trình nhúng YouTube. Audio chỉ được tải khi tương tác (`preload="none"`), không tự phát lúc mở website. Nguồn và credit ghi trong `ASSET_CREDITS.md`.

## Thiết kế & tương tác

Hero tự chuyển ảnh sau 3,6 giây bằng crossfade 1,8 giây và zoom chậm; nút chọn ảnh sẽ tạm dừng để xem, có nút tiếp tục; tự dừng khi ngoài màn hình/tab ẩn/mở hộp thoại và tắt autoplay khi reduced motion. Danh sách ảnh và vị trí crop desktop/mobile nằm trong `heroSlides` ở `src/content.js`. Chữ xuất hiện theo nhịp, nội dung hiện khi cuộn, ảnh kiểu giấy in, thiệp niêm phong mở 3D kèm cánh giấy, album lightbox có điều khiển bằng bàn phím, nhạc nền có nút tắt, đếm ngược, tải lịch .ics, form RSVP mẫu, nội dung cập nhật trực tiếp qua source. Có responsive, focus trap cho hộp thoại, Escape để đóng, hỗ trợ `prefers-reduced-motion`.

## Nguồn tham khảo

Khảo sát ngày 03/11/2026, chọn lọc hướng thiết kế chứ không sao chép mã hoặc template trả phí. Đây không phải khảo sát mọi template hay bảng xếp hạng có dữ liệu doanh số.

- [Framer Wedding Marketplace — recent](https://www.framer.com/marketplace/templates/categories/weddings/explore/recent/): tham khảo nhóm editorial/cinematic, typography và cách trình bày lịch trình.
- [Vowframes](https://vowframes.com/templates): tham khảo Modern Luxe, Editorial Classic, Pure Elegance, Paper Keepsake và Cinema Reel; ưu tiên ảnh lớn, khoảng trắng, câu chuyện cá nhân và RSVP dễ thấy.
- [Webflow — 13 wedding templates](https://webflow.com/de/blog/wedding-websites): tham khảo cấu trúc one-page, câu chuyện, ảnh, thông tin sự kiện.

Nguồn ảnh, nhạc, giấy phép và ghi chú chỉnh sửa: `ASSET_CREDITS.md`. Nhạc và ảnh đã tải về máy; font được tự lưu trong `public/fonts`.

## Cloudflare Pages

Tên website: **Quang Vượng & Thanh Tâm — Một đời, bên nhau**.

- URL chính: https://vuong-tam.pages.dev
- Project: `vuong-tam`
- Account: `fa2d121bef68dce48efd907dcc068dfb`
- Production branch: `main`
- Output: `dist`
- Deployment đầu tiên: https://ceb3c37d.vuong-tam.pages.dev
- Deploy lại: `npm run deploy` (cần Wrangler v4 đã đăng nhập).

Đây là bản chia sẻ đầu tiên, vẫn dùng ảnh minh họa; câu chuyện và giờ tổ chức đang dự kiến 10h sáng. RSVP vẫn chỉ lưu trên trình duyệt, chưa kết nối backend. Giữ `noindex,nofollow` trong giai đoạn hoàn thiện; đây không phải cơ chế bảo vệ truy cập. Tài nguyên tĩnh được đưa cùng Pages; chưa tạo bucket R2.

Đã deploy lịch tháng 1/2027, giờ dự kiến 10h sáng và slideshow lên production theo yêu cầu ngày 03/11/2026. Deployment: https://9f42fa25.vuong-tam.pages.dev .

## Hộp quà mừng

Mỗi thẻ gia đình có nút mở hộp quà riêng: QR, ngân hàng, chủ tài khoản, sao chép số tài khoản và tải QR. Thông tin nằm trong `families[].gift` ở `src/content.js`. Ảnh QR tại `public/images/gifts` được cắt từ ảnh người dùng cung cấp, đã giải mã đối chiếu số tài khoản và kiểm tra lại sau khi cắt. Clipboard có thông báo thành công và hướng dẫn sao chép thủ công nếu trình duyệt từ chối.

Hộp quà đã deploy lên https://vuong-tam.pages.dev . Deployment: https://d05d3c51.vuong-tam.pages.dev .

## Quản lý phiên bản

Repository public: https://github.com/VictorLuu99/vuong-tam

Nhánh chính là `main`. Source, cấu hình và tài nguyên website được lưu trong Git; credential, file môi trường, dependency, thư mục build và ảnh kiểm thử được bỏ qua.

```sh
git log --oneline
git diff
```

Commit và push các thay đổi đã duyệt để lưu lịch sử. Push GitHub chưa tự deploy Cloudflare; chỉ chạy `npm run deploy` khi có yêu cầu phát hành.
