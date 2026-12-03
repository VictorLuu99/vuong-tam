# Một đời, bên nhau

Website cưới tiếng Việt, React + Vite, chạy cục bộ và xuất thành site tĩnh. Đã deploy lên Cloudflare Pages: https://vuong-tam.pages.dev .

## Chạy local

```sh
npm install
npm run dev
```

Mở http://127.0.0.1:5173. Build: `npm run build`; xem bản build: `npm run preview`. Thư mục đầu ra là `dist`.

## Cập nhật nội dung qua chat / source

Trang chủ dành cho khách xem thiệp. Trang /admin quản lý người nhận. Khi có ảnh/câu chuyện/nhạc/video mới, gửi qua chat để cập nhật trực tiếp mã nguồn.

- Nội dung chính thức tập trung tại `src/content.js`; không đọc nội dung từ localStorage. Các bản tùy chỉnh cũ trên trình duyệt không còn ảnh hưởng tới thiệp.
- Ngày cưới 17/01/2027 lúc 10h sáng (dự kiến) cho cả hai gia đình; ngày âm lịch giữ theo thông tin hai bạn cung cấp. Đếm ngược và lịch .ics cùng dùng 10:00 UTC+7. Lịch tháng 1/2027 đánh đỏ ngày 17.
- Câu chuyện có sáu chương viết thử (hư cấu theo yêu cầu), nằm trong `src/storyContent.js`; thay từng đoạn bằng kỷ niệm thật khi có nội dung.
- Hai gia đình có địa chỉ, link mở Google Maps và nút lưu lịch riêng; không nhúng iframe bản đồ.
- Form RSVP dành cho khách vẫn lưu thử vào localStorage (`wedding-rsvps`); chưa gửi hồi đáp tới backend.
- Trước khi công bố, bổ sung giờ tổ chức, thay ảnh minh họa và cân nhắc meta `noindex`.

## Lưu trữ ảnh, âm thanh, video và tệp khác

Hiện tại tài nguyên nằm trong `public/`: ảnh ở `public/images`, MP3 ở `public/audio`, font ở `public/fonts`. Có thể thêm video vào `public/videos` và tệp khác vào `public/files`. Vite sao chép các tệp này vào `dist` khi build để phát hành cùng website.

Các trường `heroSlides[].src`, `storyImage` và `gallery[].src` trong `src/content.js` nhận cả đường dẫn cục bộ (`/images/ten-anh.jpg`) lẫn URL HTTPS. Vì vậy có thể chuyển riêng từng tài nguyên sang R2 sau này, không cần thêm giao diện upload cho khách.

Khi cần lưu video hoặc nhiều tệp dung lượng lớn, có thể tạo bucket R2 và upload qua công cụ quản trị/CLI rồi cập nhật URL trong source. Chưa tạo bucket R2 hoặc upload tài nguyên lên R2. Video sẽ được thêm phần trình chiếu vào trang khi có nội dung cụ thể; việc lưu một tệp không tự tạo trình xem cho mọi định dạng.

Nhạc cưới là “Váy Cưới” — ERIK x Kai Đinh, file MP3 do người dùng cung cấp tại `public/audio/vaycuoi.mp3` (khoảng 3,6 MB, 3 phút 44 giây). Nhạc mặc định tự phát ở âm lượng 60%. Nếu trình duyệt yêu cầu tương tác, nút “Mở thiệp” sẽ bắt đầu phát. Khách có thể tạm dừng và phát tiếp bằng nút nhạc. Nhạc lặp khi hết bài. Nguồn và credit ghi trong `ASSET_CREDITS.md`.

## Thiết kế & tương tác

Hero tự chuyển ảnh sau 2 giây, lặp 1 → 2 → 3 → 4 → 1, bằng crossfade 0,7 giây và zoom chậm; nút chọn ảnh sẽ tạm dừng để xem, có nút tiếp tục; tự dừng khi ngoài màn hình/tab ẩn/mở hộp thoại và tắt autoplay khi reduced motion. Danh sách ảnh và vị trí crop desktop/mobile nằm trong `heroSlides` ở `src/content.js`. Chữ xuất hiện theo nhịp, nội dung hiện khi cuộn, ảnh kiểu giấy in, thiệp niêm phong mở 3D kèm cánh giấy, album lightbox có điều khiển bằng bàn phím, nhạc nền có nút tắt, đếm ngược, tải lịch .ics, form RSVP mẫu, nội dung cập nhật trực tiếp qua source. Có responsive, focus trap cho hộp thoại, Escape để đóng, hỗ trợ `prefers-reduced-motion`.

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
- Phát hành bản mới bằng `npm run deploy` theo hướng dẫn trong [AGENTS.md](AGENTS.md).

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

Commit và push lên `main` để lưu mã nguồn. Khi có yêu cầu phát hành, chạy `npm run deploy` rồi kiểm tra phiên bản trên website công khai.

## Bản thiết kế local đang chờ duyệt

- Toàn bộ trang sử dụng Cormorant Garamond từ font lưu cục bộ, giữ các biến thể nghiêng và đậm.
- Rèm xanh sage hiển thị tên người nhận và chờ khách bấm “Mở thiệp”. Phím Escape cho phép vào ngay. Reduced motion rút gọn hiệu ứng.
- Các khối nội dung bật lên và nảy nhẹ theo nhóm khi vào vùng nhìn, chạy lại khi cuộn trở lại.
- Loại bỏ Google Maps iframe, chỉ giữ hai link mở bản đồ.
- Các thay đổi này chưa commit/deploy; phần hiệu ứng xuyên trang trước đó đã commit riêng ở `da6058a`.

## Câu chuyện và album mở rộng (local)

`src/storyContent.js` chứa 6 chương: chú rể, cô dâu, cuộc gặp gỡ, chặng đường yêu, lời hẹn ước, đám cưới/khởi đầu mới. Trình bày như quyển sách, chọn chương hoặc đọc tiến/lùi; đây là nội dung dựng thử, không phải các sự kiện đã được xác nhận.

Album hiện dùng đủ 20 ảnh riêng biệt do người dùng cung cấp trong images-draft. Mỗi trang dùng 18 ô: 2 ảnh lớn (4 ô/ảnh), 2 ảnh vừa (2 ô/ảnh), 6 ảnh nhỏ (1 ô/ảnh). Desktop 6 cột, mobile xếp lại 2 cột; hai trang có nhịp bố cục khác nhau. Mỗi mục có id, src, caption và position trong `src/content.js`; thay các mục bằng ảnh thật sau. Hiển thị 10 ảnh/trang, tổng 2 trang (10 + 10), bố cục mosaic lớn/vừa/nhỏ, tải ảnh lười và lightbox duyệt đủ cả 20 ảnh bằng nút/bàn phím.

Câu chuyện và album mở rộng chưa commit/deploy.

Our Story hiện tự chuyển chương mỗi 5 giây và lặp lại từ đầu, ảnh/nội dung chuyển mờ mượt; khung giữ chiều cao ổn định, không tự kéo vị trí cuộn trang. Có nút tạm dừng để đọc; chọn chương thủ công sẽ dừng autoplay. Tạm ngừng khi ra khỏi vùng nhìn, tab ẩn, mở hộp thoại hoặc reduced motion. Đã bỏ khối giới thiệu “Chẳng cần một tình yêu hoàn hảo…”; nút cuộn từ hero dẫn thẳng tới Our Story. Chưa commit/deploy những chỉnh sửa này.

## Ảnh nháp người dùng cung cấp

Website đã thay toàn bộ ảnh stock bằng 20 ảnh từ `images-draft/`. Bản gốc giữ nguyên và không đưa vào Git; bản WebP tối ưu nằm ở `public/images/draft/`. Bản đồ tên gốc → đường dẫn web và thứ tự xáo trộn cố định ở `src/draftPhotos.js`. Album dùng đủ 20 ảnh riêng biệt; hero và từng chương lấy một số ảnh từ cùng bộ này. UI và lightbox chỉ hiển thị tiêu đề ảnh; tên file gốc được giữ trong cấu hình để đối chiếu về sau. Đây là bản thử local, chưa commit/push/deploy.

## Link thiệp theo người nhận

Thêm một tham số vào địa chỉ trang chủ. Điền tên và cách xưng hô đúng như muốn in trên thiệp, sau cụm “Trân trọng kính mời”.

- Cá nhân: `/?friend=Anh+Minh`
- Nhóm, công ty hoặc tổ chức: `/?group=Tập+thể+Công+ty+An+Phát`

Tên nằm ngay trong link. Dùng dấu `+` cho khoảng trắng, `%26` cho dấu `&` và `%2B` cho dấu cộng trong tên. Khi tạo link bằng mã, dùng `URLSearchParams` để mã hóa giá trị. Link trống dùng lời mời chung. Nếu cả hai tham số đều có tên, thiệp dùng `friend`.

### Quản trị người nhận

Chạy `npm run dev:admin` và mở `http://127.0.0.1:8788/admin`. Lệnh này build giao diện, áp dụng migrations vào D1 local và chạy cả API bằng Wrangler Pages. Đặt `ADMIN_TOKEN` trong `.dev.vars` để đăng nhập local. Trình duyệt giữ khóa trong bộ nhớ đến khi tải lại trang hoặc đăng xuất.

Chọn loại người nhận, nhập tên cùng cách xưng hô, bấm **Tạo link mời**, sau đó **Sao chép link**. Khi sửa tên hoặc loại người nhận, hãy gửi link mới. Link đã gửi giữ tên ban đầu. Các link sinh tại localhost dành cho xem thử; mở /admin trên tên miền công khai để tạo link gửi khách.

API Pages Functions dùng binding D1 `DB`. Trước khi triển khai lần đầu, đặt khóa production bằng `wrangler pages secret put ADMIN_TOKEN --project-name vuong-tam`, áp dụng `wrangler d1 migrations apply DB --remote`. Các lần phát hành website thực hiện theo [AGENTS.md](AGENTS.md). Khóa quản trị nên là chuỗi ngẫu nhiên dài. Mỗi môi trường dùng khóa riêng.

## Mèo mở thiệp và dẫn đường

Bấm **Mở thiệp** để mèo kéo rèm thêu. Sau đó một bé mèo tự chạy khắp màn hình và đi cùng khách khi cuộn trang. Bé đổi hướng, nghỉ chân và thi thoảng nói một câu về ngày cưới. Sửa lời thoại trong `src/CatGuide.jsx`. Nút hiệu ứng có thể ẩn mèo. Mèo cũng nghỉ khi khách mở hộp thoại hoặc khi thiết bị bật giảm chuyển động.

- Chỉnh nhịp kéo rèm trong `src/OpeningCurtain.jsx`. Workspace đã cài [skill gsap-timeline của GreenSock](https://skills.sh/greensock/gsap-skills/gsap-timeline) tại `.agents/skills/gsap-timeline`.
- Chỉnh chuyển động của mèo trong `src/cat-guide.css`. Mèo mướp vàng có bốn khung chạy cùng các dáng ngồi, cười, rưng rưng và ăn. Nguồn ảnh mèo, ảnh rèm và prompt được ghi trong `ASSET_CREDITS.md`.
