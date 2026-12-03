# Phát hành website cưới

Dự án Cloudflare Pages `vuong-tam` dùng Direct Upload. Khi người dùng yêu cầu phát hành, chạy `npm run deploy` ở thư mục gốc của repo. Lệnh này build website và dùng Wrangler để tải bản production lên nhánh `main` của dự án Pages.

Nếu Cloudflare báo lỗi xác thực, dùng `wrangler whoami` để kiểm tra phiên đăng nhập có quyền truy cập tài khoản ghi trong script `deploy`. Sau khi Wrangler trả về URL của bản phát hành, mở https://vuong-tam.pages.dev và kiểm tra thay đổi vừa triển khai.

GitHub lưu lịch sử mã nguồn. Dự án hiện chưa kết nối Git với Cloudflare Pages hoặc cấu hình CI/CD để tự phát hành sau khi push.
