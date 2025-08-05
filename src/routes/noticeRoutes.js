const express = require('express');
const router = express.Router();
const { sendNotice, getNotices } = require('../controllers/noticeController');
const { protect, isDirector } = require('../middleware/authMiddleware');

router.post('/', protect, isDirector, sendNotice);
router.get('/', protect, getNotices);

module.exports = router;
