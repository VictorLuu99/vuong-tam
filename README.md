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
- Bữa cơm thân mật ngày 16/01/2027 tại tư gia nhà trai lúc 16h00 và nhà gái lúc 16h30. Lễ Thành Hôn ngày 17/01/2027 tại tư gia nhà gái lúc 09h00 và nhà trai lúc 11h00. Giờ Việt Nam.
- Thiệp chung `/` có đủ bốn sự kiện. Thiệp `/nha-trai` và `/nha-gai` giới thiệu cả hai gia đình, chỉ hiển thị lịch, bản đồ và hộp quà của bên mời. Đồng hồ đếm đến sự kiện tiếp theo của phiên bản đang xem. Tệp .ics chứa các sự kiện của phiên bản hoặc gia đình đã chọn.
- Điền tên bố mẹ kèm cách xưng hô vào `parents` của mỗi gia đình trong `src/content.js`. Danh sách trống sẽ không hiện trên thiệp.
- Câu chuyện có sáu chương viết thử (hư cấu theo yêu cầu), nằm trong `src/storyContent.js`; thay từng đoạn bằng kỷ niệm thật khi có nội dung.
- Mỗi gia đình có địa chỉ bấm được, bản đồ Google Maps nhúng và nút lưu lịch riêng.
- Form RSVP dành cho khách vẫn lưu thử vào localStorage (`wedding-rsvps`); chưa gửi hồi đáp tới backend.
- Trước khi công bố, thay ảnh minh họa và cân nhắc meta `noindex`.

## Lưu trữ ảnh, âm thanh, video và tệp khác

Hiện tại tài nguyên nằm trong `public/`: ảnh ở `public/images`, MP3 ở `public/audio`, font ở `public/fonts`. Có thể thêm video vào `public/videos` và tệp khác vào `public/files`. Vite sao chép các tệp này vào `dist` khi build để phát hành cùng website.

Các trường `heroSlides[].src`, `storyImage` và `gallery[].src` trong `src/content.js` nhận cả đường dẫn cục bộ (`/images/ten-anh.jpg`) lẫn URL HTTPS. Vì vậy có thể chuyển riêng từng tài nguyên sang R2 sau này, không cần thêm giao diện upload cho khách.

Khi cần lưu video hoặc nhiều tệp dung lượng lớn, có thể tạo bucket R2 và upload qua công cụ quản trị/CLI rồi cập nhật URL trong source. Chưa tạo bucket R2 hoặc upload tài nguyên lên R2. Video sẽ được thêm phần trình chiếu vào trang khi có nội dung cụ thể; việc lưu một tệp không tự tạo trình xem cho mọi định dạng.

Nhạc cưới là “Váy Cưới” — ERIK x Kai Đinh, file MP3 do người dùng cung cấp tại `public/audio/vaycuoi.mp3` (khoảng 3,6 MB, 3 phút 44 giây). Nhạc mặc định tự phát ở âm lượng 60%. Nếu trình duyệt yêu cầu tương tác, nút “Mở thiệp” sẽ bắt đầu phát. Khách có thể tạm dừng và phát tiếp bằng nút nhạc. Nhạc lặp khi hết bài. Nguồn và credit ghi trong `ASSET_CREDITS.md`.

## Thiết kế & tương tác

Hero tự chuyển ảnh sau 2,75 giây qua các ảnh đôi đã xáo trộn, bằng crossfade và zoom chậm; thanh chọn ảnh sẽ tạm dừng để xem, có nút tiếp tục; tự dừng khi ngoài màn hình/tab ẩn/mở hộp thoại và tắt autoplay khi reduced motion. Danh sách ảnh và vị trí crop desktop/mobile nằm ở `src/weddingPhotos.js`. Chữ xuất hiện theo nhịp, nội dung hiện khi cuộn, ảnh kiểu giấy in, thiệp niêm phong mở 3D kèm cánh giấy, album lightbox có điều khiển bằng bàn phím, nhạc nền có nút tắt, đếm ngược, tải lịch .ics, form RSVP mẫu, nội dung cập nhật trực tiếp qua source. Có responsive, focus trap cho hộp thoại, Escape để đóng, hỗ trợ `prefers-reduced-motion`.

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

Mỗi lượt mở thiệp xáo bộ ảnh một lần. Sáu chương chọn ảnh theo nội dung, phần trình chiếu dùng các ảnh đôi còn lại. Album hiển thị toàn bộ ảnh theo thứ tự đã xáo, mỗi trang tối đa 10 ảnh. Chọn ảnh để xem lớn tại đúng vị trí trong album. Vuốt ngang, kéo chuột hoặc dùng phím mũi tên để xem các ảnh liền kề.

Câu chuyện và album mở rộng chưa commit/deploy.

Our Story tự chuyển chương mỗi 5 giây và dừng ở chương cuối, ảnh/nội dung chuyển mờ mượt; khung giữ chiều cao ổn định, không tự kéo vị trí cuộn trang. Có nút tạm dừng để đọc; chọn chương thủ công sẽ dừng autoplay. Tạm ngừng khi ra khỏi vùng nhìn, tab ẩn, mở hộp thoại hoặc reduced motion. Đã bỏ khối giới thiệu “Chẳng cần một tình yêu hoàn hảo…”; nút cuộn từ hero dẫn thẳng tới Our Story. Chưa commit/deploy những chỉnh sửa này.

## Bộ ảnh cưới

Album gồm 20 ảnh từ bộ prewedding trên Google Drive. Website dùng các bản WebP đã xoay theo EXIF, bỏ metadata và xuất hai cỡ trong `public/images/album/`. Mã ảnh trong `src/weddingPhotos.js` khớp với tên gốc `DOE_XXXX.jpg`.

## Link thiệp theo người nhận

Thêm một tham số vào địa chỉ trang chủ. Điền tên và cách xưng hô đúng như muốn in trên thiệp, sau cụm “Trân trọng kính mời”.

- Cá nhân: `/?friend=Anh+Minh`
- Nhóm, công ty hoặc tổ chức: `/?group=Tập+thể+Công+ty+An+Phát`

Cả ba đường dẫn đều nhận `friend` và `group`, ví dụ `/nha-trai?friend=Anh+Minh` và `/nha-gai?group=Nhóm+đại+học`. Các thiệp đã tạo trước migration `0003_invitation_side.sql` mặc định là thiệp chung.

Tên nằm ngay trong link. Dùng dấu `+` cho khoảng trắng, `%26` cho dấu `&` và `%2B` cho dấu cộng trong tên. Khi tạo link bằng mã, dùng `URLSearchParams` để mã hóa giá trị. Link trống dùng lời mời chung. Nếu cả hai tham số đều có tên, thiệp dùng `friend`.

### Quản trị người nhận

Chạy `npm run dev:admin` và mở `http://127.0.0.1:8788/admin`. Lệnh này build giao diện, áp dụng migrations vào D1 local và chạy cả API bằng Wrangler Pages. Đặt `ADMIN_TOKEN` trong `.dev.vars` để đăng nhập local. Trình duyệt giữ khóa trong bộ nhớ đến khi tải lại trang hoặc đăng xuất.

Chọn phiên bản thiệp (chung, nhà trai hoặc nhà gái), chọn loại người nhận, nhập tên cùng cách xưng hô, bấm **Tạo link mời**, sau đó **Sao chép link**. Khi sửa phiên bản, tên hoặc loại người nhận, hãy gửi link mới. Link đã gửi giữ tên ban đầu. Các link sinh tại localhost dành cho xem thử; mở /admin trên tên miền công khai để tạo link gửi khách.

API Pages Functions dùng binding D1 `DB`. Trước khi triển khai lần đầu, đặt khóa production bằng `wrangler pages secret put ADMIN_TOKEN --project-name vuong-tam`, áp dụng `wrangler d1 migrations apply DB --remote`. Các lần phát hành website thực hiện theo [AGENTS.md](AGENTS.md). Khóa quản trị nên là chuỗi ngẫu nhiên dài. Mỗi môi trường dùng khóa riêng.

## Mèo mở thiệp và dẫn đường

Bấm **Mở thiệp** để mèo kéo rèm thêu. Sau đó một bé mèo thỉnh thoảng đi bộ sát mép dưới màn hình. Khi dừng lại, bé ngồi nghỉ, ăn, gãi đầu, gãi tai, cười hoặc nói một lời chúc cưới. Sửa lời thoại trong `src/CatGuide.jsx`. Nút hiệu ứng có thể ẩn mèo. Mèo cũng nghỉ khi khách mở hộp thoại hoặc khi thiết bị bật giảm chuyển động.

- Chỉnh nhịp kéo rèm trong `src/OpeningCurtain.jsx`. Workspace đã cài [skill gsap-timeline của GreenSock](https://skills.sh/greensock/gsap-skills/gsap-timeline) tại `.agents/skills/gsap-timeline`.
- Chỉnh chuyển động của mèo trong `src/cat-guide.css`. Mèo mướp vàng có bốn khung chạy cùng các dáng ngồi, cười, rưng rưng và ăn. Nguồn ảnh mèo, ảnh rèm và prompt được ghi trong `ASSET_CREDITS.md`.
