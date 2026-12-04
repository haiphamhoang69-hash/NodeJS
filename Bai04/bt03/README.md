BÀI 03: XÂY DỰNG HỆ THỐNG GIÁM SÁT TRUY CẬP

Sinh viên: Phạm Hoàng Hải

1. Các lệnh thực hiện

Khởi tạo dự án:

bash
npm init -y


Cài đặt Express:

bash
npm install express


Chạy chương trình:

bash
node app.js


Truy cập website:

http://localhost:3000

2. Kết quả trên localhost

Website có các chức năng:

Trang chủ /.
Trang tin tức /news.
Trang quản trị /admin.
Trang thống kê /stats.
Ghi nhật ký truy cập.
Đếm số lượng yêu cầu.
Kiểm tra mã truy cập quản trị.
Xử lý lỗi HTTP 200, 403 và 404.

Mã truy cập quản trị: 123.

3. Hình ảnh minh họa:

Ảnh chạy chương trình trên Terminal.
Ảnh trang chủ.
Ảnh trang tin tức.
Ảnh trang quản trị.
Ảnh trang thống kê.
Ảnh Server Logs.


4. Kết luận

Đã xây dựng thành công hệ thống giám sát truy cập bằng Express Framework, sử dụng Middleware để ghi nhật ký, đếm yêu cầu và kiểm soát truy cập trang quản trị theo yêu cầu bài thực hành.