const { pool } = require('../config/database');

// GET: Fetch all tasks
const getAllTasks = async (req, res) => {
    try {
        const [tasks] = await pool.query(
            'SELECT * FROM tasks ORDER BY created_at DESC'
        );

        res.status(200).json({
            success: true,
            count: tasks.length,
            tasks
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            success: false,
            message: 'Unable to fetch tasks'
        });
    }
};


// POST: Create new task
const createTask = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (typeof title !== 'string' || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Task title is required'
            });
        }

        if (title.trim().length > 255) {
            return res.status(400).json({
                success: false,
                message: 'Title cannot exceed 255 characters'
            });
        }

        if (
            description !== undefined &&
            typeof description !== 'string'
        ) {
            return res.status(400).json({
                success: false,
                message: 'Description must be text'
            });
        }

        const [result] = await pool.query(
            'INSERT INTO tasks (title, description) VALUES (?, ?)',
            [title.trim(), description?.trim() || null]
        );

        res.status(201).json({
            success: true,
            message: 'Task created successfully',
            taskId: result.insertId
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            success: false,
            message: 'Unable to create task'
        });
    }
};


// PUT: Update task
const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description } = req.body;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid task ID'
            });
        }

        if (typeof title !== 'string' || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Task title is required'
            });
        }

        if (title.trim().length > 255) {
            return res.status(400).json({
                success: false,
                message: 'Title cannot exceed 255 characters'
            });
        }

        if (
            description !== undefined &&
            typeof description !== 'string'
        ) {
            return res.status(400).json({
                success: false,
                message: 'Description must be text'
            });
        }

        const [result] = await pool.query(
            'UPDATE tasks SET title = ?, description = ? WHERE id = ?',
            [title.trim(), description?.trim() || null, Number(id)]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Task updated successfully'
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            success: false,
            message: 'Unable to update task'
        });
    }
};


// PATCH: Toggle task status
const toggleTaskStatus = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid task ID'
            });
        }

        const [result] = await pool.query(
            `UPDATE tasks
             SET status = CASE
                 WHEN status = 'pending' THEN 'completed'
                 ELSE 'pending'
             END
             WHERE id = ?`,
            [Number(id)]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Task status updated successfully'
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            success: false,
            message: 'Unable to update task status'
        });
    }
};


// DELETE: Remove task
const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid task ID'
            });
        }

        const [result] = await pool.query(
            'DELETE FROM tasks WHERE id = ?',
            [Number(id)]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Task deleted successfully'
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            success: false,
            message: 'Unable to delete task'
        });
    }
};


// Export controller functions
module.exports = {
    getAllTasks,
    createTask,
    updateTask,
    toggleTaskStatus,
    deleteTask
};
