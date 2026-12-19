const express = require('express');

const router = express.Router();

const {
    getAllTasks,
    createTask,
    updateTask,
    toggleTaskStatus,
    deleteTask
} = require('../controllers/taskController');


// GET: Fetch all tasks
router.get('/', getAllTasks);

// POST: Create new task
router.post('/', createTask);

// PUT: Update existing task
router.put('/:id', updateTask);

// PATCH: Change task status
router.patch('/:id/complete', toggleTaskStatus);

// DELETE: Delete task
router.delete('/:id', deleteTask);


module.exports = router;
