const express = require('express');
const router = express.Router();
const { createProject, getProjects } = require('../controllers/projectController');
const { protect, isDirector } = require('../middleware/authMiddleware');

// 🔐 Only authenticated users can create projects (optional: limit to directors)
router.post('/', protect, isDirector, createProject);

// 👁️‍🗨️ Any authenticated user can view projects
router.get('/', protect, getProjects);

module.exports = router;
