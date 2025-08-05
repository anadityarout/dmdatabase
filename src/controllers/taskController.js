const Task = require('../models/Task');
const Project = require('../models/Project');

// ✅ Create a new task
exports.createTask = async (req, res) => {
  try {
    console.log('📥 Task Body Received:', req.body);

    const task = new Task(req.body);
    await task.save();

    // Add task ID to the project's tasks array
    await Project.findByIdAndUpdate(task.project, {
      $push: { tasks: task._id }
    });

    res.status(201).json(task);
  } catch (err) {
    console.error('❌ Task creation failed:', err);
    res.status(500).json({
      error: 'Task creation failed',
      message: err.message
    });
  }
};

// ✅ Get all tasks
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate('project', 'title')         // optional: shows project info
      .populate('assignedTo', 'name');     // optional: shows employee info
    res.status(200).json(tasks);
  } catch (err) {
    console.error('❌ Failed to get tasks:', err);
    res.status(500).json({ error: 'Failed to get tasks' });
  }
};

// ✅ Get task by ID (optional)
exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate('project')
      .populate('assignedTo');

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json(task);
  } catch (err) {
    console.error('❌ Failed to get task:', err);
    res.status(500).json({ error: 'Failed to get task' });
  }
};

// ✅ Update task status
exports.updateTaskStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Task.findByIdAndUpdate(
      id,
      { status: req.body.status },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    console.error('❌ Failed to update task status:', err);
    res.status(500).json({ error: 'Failed to update task' });
  }
};
