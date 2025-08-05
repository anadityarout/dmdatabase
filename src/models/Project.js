const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  name: String,
  description: { type: String, default: '' },
  projectDirector: [String], // <-- change from `director: ObjectId` to array of names
  status: { type: String, enum: ['Pending', 'In Progress', 'Completed'], default: 'Pending' },
   projectDate: String,
   day: String,  // ✅ Add this line
   startDate: String,       // ✅ Add this
  endDate: String,    
  createdAt: String,
  tasks: { type: Array, default: [] }
});

module.exports = mongoose.model('Project', projectSchema);
