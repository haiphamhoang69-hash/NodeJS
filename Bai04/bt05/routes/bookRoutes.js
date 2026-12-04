
const express = require('express');
const router = express.Router();

const controller = require('../controllers/bookController');

// Danh sách và tìm kiếm
router.get('/', controller.index);
router.get('/search', controller.search);

// Thêm sách
router.post('/add', controller.add);

// Chi tiết sách
router.get('/:id', controller.detail);

// Sửa sách
router.post('/edit/:id', controller.update);

// Xóa sách
router.post('/delete/:id', controller.delete);

module.exports = router;
