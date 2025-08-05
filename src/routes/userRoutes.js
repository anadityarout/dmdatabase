const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const User = require('../models/User');

// Example route to get current user
router.get('/me', protect, async (req, res) => {
  res.json(req.user);
});

module.exports = router;
