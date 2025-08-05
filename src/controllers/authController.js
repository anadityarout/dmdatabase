const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  console.log('✅ Incoming signup request:', req.body);  // <-- Add this line here

  try {
    const { name, email, userId, password, role, avatar } = req.body;
    
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: 'Email already exists' });

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ name, email, userId, password: hashed, role, avatar });
    await user.save();

    res.status(201).json({ message: 'User registered' });
  } catch (err) {
    console.error('❌ Registration failed:', err); // Optional: Log error
    res.status(500).json({ error: 'Registration failed' });
  }
};



exports.login = async (req, res) => {
  try {
    const { userId, password } = req.body; // ⬅️ Changed from `email` to `userId`

    const user = await User.findOne({ userId }); // ⬅️ Match with userId instead of email
    if (!user) return res.status(404).json({ error: 'User not found' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: 'Invalid password' });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);
    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ error: 'Login failed' });
  }
};
