# AnGiHomNay – Bản bổ sung giao diện và mô phỏng chức năng

## Cài đặt và chạy

```bash
npm install
npm run dev
```

## Đường dẫn chức năng

- `/dang-ky`: đăng ký tài khoản.
- `/dang-nhap`: đăng nhập.
- `/ho-so`: xem và cập nhật hồ sơ cá nhân.
- `/danh-gia`: gửi, chỉnh sửa, xóa đánh giá; xác nhận xóa; báo cáo đánh giá/nội dung.
- `/admin`: khu vực quản trị (chỉ tài khoản có vai trò Quản trị viên).

## Tài khoản quản trị demo

- Email: `admin@angihomnay.vn`
- Mật khẩu: `admin123`

## Các nhóm chức năng quản trị

- Tổng quan: thống kê người dùng, địa điểm, món ăn và báo cáo chờ xử lý.
- Người dùng: thêm, sửa, xóa, phân vai trò, thay đổi trạng thái.
- Địa điểm: thêm, sửa, xóa, cập nhật địa chỉ, loại hình, URL ảnh và trạng thái duyệt.
- Món ăn & hình ảnh: thêm, sửa, xóa món ăn, danh mục, giá, URL ảnh và trạng thái.
- Kiểm soát nội dung: duyệt hoặc ẩn đánh giá/bình luận.
- Báo cáo vi phạm: đánh dấu đã xử lý hoặc từ chối.
- Danh mục: thêm và xóa danh mục món ăn.
- Nhật ký hệ thống: ghi lại thao tác quản trị và xem lịch sử.

## Phạm vi mô phỏng / giới hạn

Đây là phiên bản frontend demo, lưu dữ liệu bằng `localStorage` trên trình duyệt hiện tại. Dữ liệu không đồng bộ giữa thiết bị hoặc người dùng, có thể mất khi xóa dữ liệu trình duyệt. Đăng nhập chỉ mô phỏng luồng xác thực; không có mã hóa mật khẩu, máy chủ, API, phân quyền bảo mật thực sự, gửi email, tải ảnh lên máy chủ hoặc nhật ký tập trung. Không sử dụng tài khoản/mật khẩu thật. Các chức năng này phục vụ trình diễn giao diện và luồng Use Case trong bản prototype, không thay thế backend khi triển khai thực tế.
