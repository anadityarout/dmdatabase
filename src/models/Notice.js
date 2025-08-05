const mongoose = require('mongoose');

const noticeSchema = new mongoose.Schema({
  message: String,
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  recipients: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Notice', noticeSchema);
