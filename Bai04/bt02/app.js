
const express = require('express');
const app = express();

app.set('view engine', 'ejs');

// 1. Danh sách sản phẩm trái cây
const products = [
    { id: 1, name: 'Xoài cát Hòa Lộc', price: 50000, category: 'Trái cây nhiệt đới' },
    { id: 2, name: 'Sầu riêng Ri6', price: 120000, category: 'Trái cây nhiệt đới' },
    { id: 3, name: 'Măng cụt', price: 80000, category: 'Trái cây nhiệt đới' },
    { id: 4, name: 'Chôm chôm', price: 35000, category: 'Trái cây nhiệt đới' },
    { id: 5, name: 'Bưởi da xanh', price: 45000, category: 'Trái cây có múi' },
    { id: 6, name: 'Cam sành', price: 30000, category: 'Trái cây có múi' },
    { id: 7, name: 'Dưa hấu', price: 20000, category: 'Trái cây giải nhiệt' },
    { id: 8, name: 'Thanh long ruột đỏ', price: 40000, category: 'Trái cây nhiệt đới' },
    { id: 9, name: 'Ổi nữ hoàng', price: 25000, category: 'Trái cây nhiệt đới' },
    { id: 10, name: 'Nhãn xuồng', price: 60000, category: 'Trái cây nhiệt đới' }
];

// 2. Hiển thị danh sách sản phẩm
app.get('/products', (req, res) => {
    res.render('products', {
        products: products,
        title: 'VƯỜN TRÁI CÂY NHÀ HẢI'
    });
});

// 3. Xem chi tiết sản phẩm
app.get('/products/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).send('Không tìm thấy trái cây!');
    }

    res.render('detail', {
        product: product
    });
});

// 4. Tìm kiếm theo tên
app.get('/search', (req, res) => {
    const name = (req.query.name || '').trim().toLowerCase();

    const result = products.filter(p =>
        p.name.toLowerCase().includes(name)
    );

    if (result.length === 0) {
        return res.send('Không tìm thấy trái cây cần tìm!');
    }

    res.render('products', {
        products: result,
        title: 'KẾT QUẢ TÌM KIẾM'
    });
});

// 5. Lọc sản phẩm theo giá
app.get('/filter', (req, res) => {
    const maxPrice = Number(req.query.maxPrice);

    if (
        req.query.maxPrice === undefined ||
        req.query.maxPrice.trim() === '' ||
        !Number.isFinite(maxPrice) ||
        maxPrice < 0
    ) {
        return res.send('Vui lòng nhập giá hợp lệ!');
    }

    const result = products.filter(p =>
        p.price <= maxPrice
    );

    if (result.length === 0) {
        return res.send('Không có trái cây phù hợp với mức giá!');
    }

    res.render('products', {
        products: result,
        title: 'TRÁI CÂY THEO MỨC GIÁ'
    });
});

// Trang chủ
app.get('/', (req, res) => {
    res.redirect('/products');
});

// Khởi chạy server
app.listen(3000, () => {
    console.log('Vườn trái cây Nhà Hải đang chạy tại http://localhost:3000');
});
