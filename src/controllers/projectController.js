const Project = require('../models/Project');

// ➕ Create a new project
exports.createProject = async (req, res) => {
  try {
    const {
      name,
      status,
      day,
      projectDate,
      projectDirector,
      seniors,
      startDate,
      endDate,
      createdAt,
      tasks
    } = req.body;

    const project = new Project({
      name,
      status,
      day,
      projectDate,
      projectDirector, // <-- this will be saved and shown
      seniors,
      startDate,
      endDate,
      createdAt,
      tasks: tasks || []
    });

    const saved = await project.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error('❌ Project creation failed:', err.message);
    res.status(500).json({ error: 'Project creation failed', message: err.message });
  }
};

// 📄 Get all projects
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find(); // no populate needed unless referencing other collections
    res.status(200).json(projects);
  } catch (err) {
    console.error('❌ Failed to fetch projects:', err.message);
    res.status(500).json({ error: 'Fetching projects failed' });
  }
};
