
const Book = require('../models/bookModel');

// Hiển thị danh sách
exports.index = (req, res) => {
    res.render('books', {
        books: Book.getAll(),
        title: 'DANH SÁCH SÁCH'
    });
};

// Xem chi tiết
exports.detail = (req, res) => {
    const book = Book.getById(Number(req.params.id));

    if (!book) {
        return res.status(404).send('Không tìm thấy sách!');
    }

    res.render('detail', { book });
};

// Tìm kiếm
exports.search = (req, res) => {
    const name = (req.query.name || '').trim();

    const result = Book.search(name);

    res.render('books', {
        books: result,
        title: 'KẾT QUẢ TÌM KIẾM'
    });
};

// Thêm sách
exports.add = (req, res) => {
    const { name, author, category, year, quantity } = req.body;

    if (
        !name.trim() ||
        !author.trim() ||
        !category.trim() ||
        !Number.isInteger(Number(year)) ||
        Number(year) < 1 ||
        !Number.isInteger(Number(quantity)) ||
        Number(quantity) < 0
    ) {
        return res.status(400).send('Dữ liệu sách không hợp lệ!');
    }

    Book.add({
        name: name.trim(),
        author: author.trim(),
        category: category.trim(),
        year: Number(year),
        quantity: Number(quantity)
    });

    res.redirect('/books');
};

// Sửa sách
exports.update = (req, res) => {
    const id = Number(req.params.id);

    if (!Book.getById(id)) {
        return res.status(404).send('Không tìm thấy sách!');
    }

    const { name, author, category, year, quantity } = req.body;

    if (
        !name.trim() ||
        !author.trim() ||
        !category.trim() ||
        !Number.isInteger(Number(year)) ||
        Number(year) < 1 ||
        !Number.isInteger(Number(quantity)) ||
        Number(quantity) < 0
    ) {
        return res.status(400).send('Dữ liệu sách không hợp lệ!');
    }

    Book.update(id, {
        name: name.trim(),
        author: author.trim(),
        category: category.trim(),
        year: Number(year),
        quantity: Number(quantity)
    });

    res.redirect('/books');
};

// Xóa sách
exports.delete = (req, res) => {
    const id = Number(req.params.id);

    if (!Book.getById(id)) {
        return res.status(404).send('Không tìm thấy sách!');
    }

    Book.delete(id);
    res.redirect('/books');
};
