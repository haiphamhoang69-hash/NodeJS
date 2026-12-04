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


<img width="412" height="44" alt="image" src="https://github.com/user-attachments/assets/86e16fcc-f62f-4cef-bafc-08c050b9952d" />


Ảnh trang chủ.


<img width="636" height="254" alt="image" src="https://github.com/user-attachments/assets/ebdb80d9-9a10-4a51-9c7d-d79e8993f381" />


Ảnh trang tin tức.


<img width="477" height="277" alt="image" src="https://github.com/user-attachments/assets/d43e727b-b355-4dd5-afb2-6c0321c913b8" />


Ảnh trang quản trị.


<img width="341" height="61" alt="image" src="https://github.com/user-attachments/assets/3287b6be-246f-4b09-92dc-5edff903fae7" />


Ảnh trang thống kê.


<img width="446" height="262" alt="image" src="https://github.com/user-attachments/assets/b9f225ed-3bbc-4c62-b189-6f3a3de0c270" />


Ảnh Server Logs.


<img width="352" height="182" alt="image" src="https://github.com/user-attachments/assets/01382bd2-76f5-4ccd-ba08-cf71cbd6b547" />


4. Kết luận

Đã xây dựng thành công hệ thống giám sát truy cập bằng Express Framework, sử dụng Middleware để ghi nhật ký, đếm yêu cầu và kiểm soát truy cập trang quản trị theo yêu cầu bài thực hành.
