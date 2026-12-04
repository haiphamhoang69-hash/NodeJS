
const express = require('express');
const app = express();

// Sử dụng Pug
app.set('view engine', 'pug');

// Nhận dữ liệu từ form
app.use(express.urlencoded({ extended: true }));

// Trang chủ
app.get('/', (req, res) => {
    res.render('index', {
        result: null,
        error: null
    });
});

// Tính điểm học tập
app.post('/calculate', (req, res) => {
    const name = req.body.name;
    const tx = Number(req.body.tx);
    const gk = Number(req.body.gk);
    const ck = Number(req.body.ck);

    // Kiểm tra dữ liệu
    if (
        !name || name.trim() === '' ||
        req.body.tx === '' ||
        req.body.gk === '' ||
        req.body.ck === '' ||
        !Number.isFinite(tx) ||
        !Number.isFinite(gk) ||
        !Number.isFinite(ck) ||
        tx < 0 || tx > 10 ||
        gk < 0 || gk > 10 ||
        ck < 0 || ck > 10
    ) {
        return res.status(400).render('index', {
            result: null,
            error: 'Vui lòng nhập đầy đủ thông tin và điểm từ 0 đến 10!'
        });
    }

    // Tính điểm trung bình
    const dtb = tx * 0.2 + gk * 0.3 + ck * 0.5;

    // Xếp loại học tập
    let xeploai;

    if (dtb >= 8) {
        xeploai = 'Giỏi';
    } else if (dtb >= 6.5) {
        xeploai = 'Khá';
    } else if (dtb >= 5) {
        xeploai = 'Trung bình';
    } else {
        xeploai = 'Yếu';
    }

    // Hiển thị kết quả
    res.render('index', {
        result: {
            name: name,
            dtb: dtb.toFixed(2),
            xeploai: xeploai
        },
        error: null
    });
});

// Middleware xử lý lỗi
app.use((err, req, res, next) => {
    console.log(err.message);
    res.status(500).send('Đã xảy ra lỗi máy chủ!');
});

// Xử lý trang không tồn tại
app.use((req, res) => {
    res.status(404).send('404 - Không tìm thấy trang!');
});

// Khởi chạy server (chỉ khai báo PORT một lần)
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server chạy tại http://localhost:${PORT}`);
});
