const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  userId: { type: String, unique: true, required: true }, // ✅ Add this line
  password: { type: String, required: true },
  role: { type: String, enum: ['employee', 'director', 'admin'], default: 'employee' }, // Optionally include 'admin'
  avatar: String
});

module.exports = mongoose.model('User', userSchema);
