
const Task = require("../models/Task");

// GET: Lấy danh sách công việc và lọc
exports.getTasks = async (req, res) => {
    try {
        const filter = {};

        if (req.query.status) {
            filter.status = req.query.status;
        }

        if (req.query.priority) {
            filter.priority = req.query.priority;
        }

        const tasks = await Task.find(filter).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: tasks
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET: Lấy chi tiết công việc
exports.getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Không tìm thấy công việc"
            });
        }

        res.status(200).json(task);
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "ID không hợp lệ"
            });
        }

        res.status(500).json({ message: error.message });
    }
};

// POST: Thêm công việc
exports.createTask = async (req, res) => {
    try {
        const task = await Task.create(req.body);

        res.status(201).json({
            message: "Thêm công việc thành công",
            data: task
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// PUT: Cập nhật công việc
exports.updateTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: "Không tìm thấy công việc"
            });
        }

        res.status(200).json({
            message: "Cập nhật thành công",
            data: task
        });
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "ID không hợp lệ"
            });
        }

        res.status(400).json({ message: error.message });
    }
};

// DELETE: Xóa công việc
exports.deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Không tìm thấy công việc"
            });
        }

        res.status(200).json({
            message: "Xóa công việc thành công"
        });
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "ID không hợp lệ"
            });
        }

        res.status(500).json({ message: error.message });
    }
};
