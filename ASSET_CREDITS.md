# Tài nguyên minh họa

Ảnh và âm nhạc dưới đây là nội dung mẫu cho giao diện thiệp cưới. Các cặp đôi trong ảnh không phải chủ nhân website. Thay bằng ảnh và câu chuyện thật trước khi phát hành thiệp.

## Ảnh Unsplash cũ (không còn dùng trên trang)

Đã tải bản tối ưu và lưu cục bộ, không phụ thuộc hotlink khi xem website. [Unsplash License](https://unsplash.com/license) cho phép tải và sử dụng miễn phí cho mục đích thương mại và phi thương mại. Ảnh không được bán nguyên trạng hoặc dùng để xây dịch vụ cạnh tranh Unsplash. Kiểm tra giấy phép ngày 03/11/2026.

| File | Kích thước | Nội dung | URL nguồn |
| --- | --- | --- | --- |
| `public/images/wedding-hero.jpg` | 1920 × 1280 | Cặp đôi và bó hoa dưới ánh nắng | https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=85 |
| `public/images/wedding-embrace.jpg` | 1200 × 801 | Cặp đôi thả bóng bay tại lễ cưới | https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85 |
| `public/images/wedding-details.jpg` | 1000 × 1500 | Lối vào lễ cưới sân vườn | https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1000&q=85 |
| `public/images/wedding-kiss.jpg` | 1200 × 800 | Chân dung cặp đôi trong vườn | https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=1200&q=85 |
| `public/images/wedding-table.jpg` | 1200 × 801 | Bàn tiệc và hoa | https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85 |
| `public/images/wedding-garden.jpg` | 1200 × 800 | Không gian tiệc cưới | https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85 |

## Âm nhạc

“Almost in F” — Kevin MacLeod ([incompetech.com](https://incompetech.com/)).
Licensed under [Creative Commons: By Attribution 4.0](https://creativecommons.org/licenses/by/4.0/).

- File: `public/audio/almost-in-f.mp3`.
- [Trang bài nhạc](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100394).
- [Nguồn tải MP3](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Almost%20in%20F.mp3).
- [Giấy phép và công cụ tạo credit chính thức](https://incompetech.com/music/royalty-free/licenses/): tùy chọn Creative Commons miễn phí yêu cầu ghi credit; nội dung credit được công cụ xuất là CC BY 4.0.
- Phiên bản sử dụng đã cắt còn 180 giây từ đầu bài, fade-in 2 giây, fade-out 5 giây và nén MP3 128 kbps để giảm tải trên điện thoại. Đây là bản chỉnh sửa phục vụ bản mẫu.
- Đã xác nhận metadata tên bài/tác giả, thời lượng 180 giây, và giải mã toàn bộ MP3 bằng FFmpeg không có lỗi.
- Giữ tên bài, tác giả, liên kết nguồn và giấy phép trong credit hiển thị trên website khi tiếp tục sử dụng bản nhạc này.

## Fonts

Be Vietnam Pro and Cormorant Garamond, downloaded from Google Fonts and served locally in `public/fonts`. Both use SIL Open Font License 1.1; full license files are included in that directory. Fonts are unmodified.


## Nhạc đang dùng trên website

“Váy Cưới” — ERIK x Kai Đinh. File `vaycuoi.mp3` do người dùng trực tiếp cung cấp ngày 03/11/2026, được lưu nguyên bản tại `public/audio/vaycuoi.mp3`, phát qua HTML audio. Thời lượng 223,75 giây. Liên kết nguồn bài hát: https://www.youtube.com/watch?v=Y5VoCfbB6As . Không sử dụng YouTube embed. “Almost in F” ở trên là tài nguyên cũ còn lưu trong source, không được phát trên website.

## Bộ ảnh nháp hiện tại

20 ảnh do người dùng cung cấp trong thư mục `images-draft`. Bản gốc được giữ nguyên tại máy; website dùng bản WebP trong `public/images/draft`, đã chỉnh hướng EXIF, giới hạn kích thước và bỏ metadata khi xuất. Toàn bộ 20 ảnh xuất hiện một lần trong album; 4 ảnh được dùng thêm cho hero và 6 ảnh cho câu chuyện. Vị trí tạm, không xác nhận danh tính nhân vật hoặc nội dung sự kiện trong ảnh. Danh mục tên gốc và bản web: `src/draftPhotos.js`.
