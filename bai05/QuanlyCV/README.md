QUẢN LÝ CÔNG VIỆC CÁ NHÂN (QuanlyCV)
1. Giới thiệu dự án

Tên dự án: QuanlyCV – RESTful API quản lý công việc cá nhân.

Môn học: Xây dựng ứng dụng web hướng máy chủ.

Bài thực hành: Bài 5 – Xây dựng RESTful API quản lý công việc cá nhân.

Mô tả:

Xây dựng hệ thống RESTful API hỗ trợ quản lý các công việc hằng ngày. Người dùng có thể thêm, xem, cập nhật, xóa và lọc công việc thông qua các API.

Mỗi công việc bao gồm:

Tiêu đề (title).
Mô tả (description).
Thời hạn (deadline).
Mức độ ưu tiên (priority).
Trạng thái (status).
2. Công nghệ sử dụng
Node.js: Môi trường chạy JavaScript phía máy chủ.
Express.js: Xây dựng RESTful API.
MongoDB: Hệ quản trị cơ sở dữ liệu NoSQL.
Mongoose: Kết nối và thao tác với MongoDB.
Postman: Kiểm thử các API.
Nodemon: Tự động khởi động lại server khi có thay đổi mã nguồn.

4. Hướng dẫn cài đặt và chạy dự án trên localhost
Bước 1: Cài đặt môi trường

Cài đặt các phần mềm cần thiết:

Node.js.
MongoDB Community Server.
MongoDB Compass.
Visual Studio Code.
Postman.
Bước 2: Mở thư mục dự án

Mở thư mục QuanlyCV bằng Visual Studio Code.

Mở Terminal và chạy lệnh:

bash
npm install

Bước 3: Cấu hình MongoDB

Tạo file .env:

env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/QuanlyCV


Database sử dụng: QuanlyCV.

Collection: tasks.

Bước 4: Khởi chạy server

Chạy lệnh:

bash
npm run dev


Kết quả:

text
Server running at http://localhost:5000
MongoDB connected successfully!

Bước 5: Kiểm tra ứng dụng

Truy cập địa chỉ:

http://localhost:5000/api/tasks

Server trả về dữ liệu JSON danh sách công việc.

5. Danh sách RESTful API
STT	Method	Endpoint	Chức năng
1	GET	/api/tasks	Lấy danh sách công việc
2	GET	/api/tasks/:id	Xem chi tiết công việc
3	POST	/api/tasks	Thêm công việc
4	PUT	/api/tasks/:id	Cập nhật công việc
5	DELETE	/api/tasks/:id	Xóa công việc
6	GET	/api/tasks?status=completed	Lọc công việc đã hoàn thành
7	GET	/api/tasks?priority=high	Lọc công việc ưu tiên cao
6. Kiểm thử API bằng Postman

Các API được kiểm thử bằng Postman với phương thức GET, POST, PUT và DELETE. Dữ liệu trao đổi giữa client và server được thực hiện dưới dạng JSON.

6.1. Lấy danh sách công việc

Method: GET

URL:

text
http://localhost:5000/api/tasks


Kết quả mong đợi: 200 OK.

!GET danh sách công việc

6.2. Xem chi tiết công việc

Method: GET

URL:

text
http://localhost:5000/api/tasks/:id


Kết quả mong đợi: 200 OK.

!GET chi tiết công việc

6.3. Thêm công việc

Method: POST

URL:

text
http://localhost:5000/api/tasks


Body JSON:

json
{
    "title": "Học NodeJS",
    "description": "Hoàn thành bài tập RESTful API",
    "deadline": "2026-12-20",
    "priority": "high",
    "status": "pending"
}


Kết quả mong đợi: 201 Created.

!POST thêm công việc

6.4. Cập nhật công việc

Method: PUT

URL:

text
http://localhost:5000/api/tasks/:id


Kết quả mong đợi: 200 OK.

!PUT cập nhật công việc

6.5. Xóa công việc

Method: DELETE

URL:

text
http://localhost:5000/api/tasks/:id


Kết quả mong đợi: 200 OK.

!DELETE xóa công việc

6.6. Lọc công việc đã hoàn thành

Method: GET

URL:

text
http://localhost:5000/api/tasks?status=completed


Kết quả mong đợi: 200 OK.

!Lọc công việc hoàn thành

6.7. Lọc công việc ưu tiên cao

Method: GET

URL:

text
http://localhost:5000/api/tasks?priority=high


Kết quả mong đợi: 200 OK.

!Lọc công việc ưu tiên cao

7. Kiểm thử các trường hợp dữ liệu không hợp lệ

Hệ thống sử dụng các mã trạng thái HTTP phù hợp:

Mã HTTP	Ý nghĩa	Trường hợp sử dụng
200	OK	Thực hiện yêu cầu thành công
201	Created	Thêm công việc thành công
400	Bad Request	Dữ liệu đầu vào không hợp lệ
404	Not Found	Không tìm thấy công việc
500	Internal Server Error	Lỗi xử lý phía máy chủ
7.1. Kiểm thử lỗi 400

Gửi dữ liệu không hợp lệ, ví dụ thiếu tiêu đề hoặc mức độ ưu tiên không đúng quy định.

Kết quả mong đợi: 400 Bad Request.

!Kiểm thử lỗi 400

7.2. Kiểm thử lỗi 404

Gửi yêu cầu GET với ID không tồn tại.

Kết quả mong đợi: 404 Not Found.

!Kiểm thử lỗi 404

7.3. Xử lý lỗi 500

Hệ thống sử dụng cơ chế try/catch để xử lý lỗi trong quá trình thực hiện truy vấn và trả về mã HTTP 500 khi xảy ra lỗi máy chủ.

8. Triển khai ứng dụng trên Free Host

Phần này trình bày quá trình triển khai ứng dụng lên dịch vụ hosting miễn phí.

Bước 1: Chuẩn bị dự án
Đưa mã nguồn lên GitHub.
Chuẩn bị MongoDB Atlas để lưu trữ dữ liệu trực tuyến.
Cấu hình biến môi trường cho môi trường triển khai.
Bước 2: Triển khai ứng dụng

Sử dụng dịch vụ hosting hỗ trợ Node.js, ví dụ Render.

Website: https://render.com/

Đăng nhập Render.
Kết nối tài khoản GitHub.
Chọn repository chứa dự án.
Tạo Web Service.
Cấu hình Build Command và Start Command.
Thêm biến môi trường MONGO_URI và PORT theo cấu hình hosting.
Tiến hành Deploy.
Bước 3: Kiểm tra ứng dụng sau triển khai

Truy cập đường dẫn ứng dụng được hosting cung cấp và kiểm tra API.

Link ứng dụng đã triển khai:

text
[Điền URL Render sau khi triển khai thành công]


Ảnh minh chứng triển khai:

[Thêm ảnh quá trình Deploy thành công và kết quả API trên hosting tại đây.]

9. Kết luận

Sau khi hoàn thành bài thực hành, dự án đã xây dựng được hệ thống RESTful API quản lý công việc cá nhân sử dụng Node.js, Express.js và MongoDB.

Các chức năng chính bao gồm thêm, xem, cập nhật, xóa và lọc công việc theo trạng thái hoặc mức độ ưu tiên.

Các API được kiểm thử bằng Postman, dữ liệu được trao đổi dưới dạng JSON và sử dụng các mã trạng thái HTTP phù hợp.

Bài thực hành giúp củng cố kiến thức về xây dựng ứng dụng web hướng máy chủ, thiết kế RESTful API và kết nối cơ sở dữ liệu MongoDB.
