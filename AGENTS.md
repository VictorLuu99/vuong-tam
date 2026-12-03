# Phát hành website cưới

Khi người dùng yêu cầu deploy, chạy `npm run build`, commit các thay đổi đã duyệt và push lên nhánh `main` của `origin` để CI/CD phát hành. Không chạy Wrangler hoặc `npm run deploy` để phát hành từ máy local.

Sau khi push, kiểm tra trạng thái CI/CD và mở https://vuong-tam.pages.dev để xác nhận bản mới đã lên. Nếu production vẫn phục vụ bản cũ, báo rõ commit đã push và trạng thái triển khai.
