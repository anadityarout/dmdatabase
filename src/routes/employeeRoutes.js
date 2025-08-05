const express = require('express');
const router = express.Router();
const User = require('../models/User'); // ✅ Unified User model

// ✅ Add new employee (only if you're manually adding them — optional)
router.post('/', async (req, res) => {
  try {
    const employee = new User(req.body);
    await employee.save();
    res.status(201).json(employee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ Get ALL users (employee + director)
router.get('/', async (req, res) => {
  try {
    const users = await User.find(); // ✅ Not filtered
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Delete user
router.delete('/:id', async (req, res) => {
  try {
    const result = await User.findByIdAndDelete(req.params.id);
    if (!result) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ message: 'Employee deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete employee' });
  }
});

// ✅ Update user role
router.patch('/:id/role', async (req, res) => {
  const { role } = req.body;
  try {
    const updated = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ message: 'Role updated', user: updated });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update role' });
  }
});

module.exports = router;
