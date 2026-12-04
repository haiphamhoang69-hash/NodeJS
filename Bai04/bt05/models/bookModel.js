
let books = [
    { id: 1, name: 'Lão Hạc', author: 'Nam Cao', category: 'Truyện ngắn', year: 1943, quantity: 10 },
    { id: 2, name: 'Chí Phèo', author: 'Nam Cao', category: 'Truyện ngắn', year: 1941, quantity: 8 },
    { id: 3, name: 'Tắt Đèn', author: 'Ngô Tất Tố', category: 'Tiểu thuyết', year: 1939, quantity: 12 },
    { id: 4, name: 'Số Đỏ', author: 'Vũ Trọng Phụng', category: 'Tiểu thuyết', year: 1936, quantity: 7 },
    { id: 5, name: 'Vợ Nhặt', author: 'Kim Lân', category: 'Truyện ngắn', year: 1962, quantity: 9 },
    { id: 6, name: 'Rừng Xà Nu', author: 'Nguyễn Trung Thành', category: 'Truyện ngắn', year: 1965, quantity: 6 },
    { id: 7, name: 'Đất Rừng Phương Nam', author: 'Đoàn Giỏi', category: 'Tiểu thuyết', year: 1957, quantity: 11 },
    { id: 8, name: 'Búp Sen Xanh', author: 'Sơn Tùng', category: 'Văn học', year: 1982, quantity: 5 },
    { id: 9, name: 'Không Gia Đình', author: 'Hector Malot', category: 'Tiểu thuyết', year: 1878, quantity: 4 },
    { id: 10, name: 'Những Tấm Lòng Cao Cả', author: 'Edmondo De Amicis', category: 'Văn học', year: 1886, quantity: 8 }
];

// Lấy danh sách sách
exports.getAll = () => books;

// Tìm sách theo mã
exports.getById = (id) => books.find(b => b.id === id);

// Thêm sách
exports.add = (book) => {
    const id = books.length > 0
        ? Math.max(...books.map(b => b.id)) + 1
        : 1;

    book.id = id;
    books.push(book);
};

// Sửa sách
exports.update = (id, data) => {
    const book = books.find(b => b.id === id);

    if (book) {
        Object.assign(book, data);
    }
};

// Xóa sách
exports.delete = (id) => {
    books = books.filter(b => b.id !== id);
};

// Tìm kiếm sách
exports.search = (name) => {
    return books.filter(b =>
        b.name.toLowerCase().includes(name.toLowerCase())
    );
};
