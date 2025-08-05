const express = require('express');
const router = express.Router();
const {
  createTask,
  updateTaskStatus,
  getTaskById,
  getAllTasks // ✅ Import the getAllTasks function
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');

// Create a task
router.post('/', createTask);

// Update task status
router.put('/:id/status', updateTaskStatus);

//get Task by Id
router.get('/:id', protect, getTaskById); // ✅ Optional: get one

// ✅ Get all tasks
router.get('/', getAllTasks);

module.exports = router;
