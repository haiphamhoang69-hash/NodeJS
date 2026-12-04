
const express = require('express');
const app = express();

app.set('view engine', 'ejs');

// Biến đếm số lượng yêu cầu
let requestCount = 0;

// Mã truy cập quản trị giả lập
const ADMIN_CODE = '123456';

// Middleware 1: Ghi nhật ký truy cập
app.use((req, res, next) => {
    const time = new Date().toLocaleString('vi-VN');

    console.log(
        `[${time}] ${req.method} ${req.url}`
    );

    next();
});

// Middleware 2: Đếm số lượng yêu cầu
app.use((req, res, next) => {
    requestCount++;
    next();
});

// Trang chủ /
app.get('/', (req, res) => {
    res.status(200).render('home');
});

// Trang tin tức /news
app.get('/news', (req, res) => {
    res.status(200).render('news');
});

// Middleware kiểm tra mã truy cập
function checkAdmin(req, res, next) {
    const code = req.query.code;

    if (code === ADMIN_CODE) {
        next();
    } else {
        res.status(403).send('403 - Bạn không có quyền truy cập trang quản trị!');
    }
}

// Trang quản trị
app.get('/admin', (req, res) => {
    const code = String(req.query.code || '').trim();

    if (code === '123') {
        res.status(200).send('Chào mừng bạn đến trang quản trị!');
    } else {
        res.status(403).send('403 - Bạn không có quyền truy cập trang quản trị!');
    }
});

// Trang thống kê /stats
app.get('/stats', (req, res) => {
    res.status(200).render('stats', {
        requestCount: requestCount
    });
});

// Xử lý trang không tồn tại
app.use((req, res) => {
    res.status(404).send('404 - Không tìm thấy trang!');
});

// Khởi chạy server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
