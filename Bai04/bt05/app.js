
const express = require('express');
const app = express();

// Sử dụng EJS
app.set('view engine', 'ejs');

// Nhận dữ liệu form
app.use(express.urlencoded({ extended: true }));

// Middleware ghi nhật ký
app.use((req, res, next) => {
    console.log(
        new Date().toLocaleString('vi-VN'),
        req.method,
        req.url
    );
    next();
});

// Kết nối routes
const bookRoutes = require('./routes/bookRoutes');
app.use('/books', bookRoutes);

// Trang chủ
app.get('/', (req, res) => {
    res.redirect('/books');
});

// Middleware xử lý lỗi
app.use((err, req, res, next) => {
    console.log(err.message);
    res.status(500).send('Có lỗi xảy ra trên máy chủ!');
});

// Xử lý trang không tồn tại
app.use((req, res) => {
    res.status(404).send('404 - Không tìm thấy trang!');
});

// Khởi động server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Website thư viện chạy tại http://localhost:${PORT}`);
});
