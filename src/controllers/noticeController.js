const Notice = require('../models/Notice');

exports.sendNotice = async (req, res) => {
  try {
    const notice = new Notice(req.body);
    await notice.save();
    res.status(201).json(notice);
  } catch (err) {
    res.status(500).json({ error: 'Notice sending failed' });
  }
};

exports.getNotices = async (req, res) => {
  const notices = await Notice.find().populate('sender').populate('recipients');
  res.json(notices);
};
