import React from 'react';
import './AdminPanel.css';

const AdminPanel = ({ workspaces }) => {
  const allTasks = [];

  workspaces.forEach((ws) => {
    ws.projects.forEach((project) => {
      project.tasks.forEach((task) => {
        allTasks.push({
          ...task,
          project: project.title,
          workspace: ws.name,
          projectDirector: project.projectDirector,
          hoursWorked: project.hoursWorked || 'N/A',
          members: Array.isArray(task.assignedTo)
            ? task.assignedTo
            : task.assignedTo
              ? [task.assignedTo]
              : []
        });
      });
    });
  });

  const grouped = {
    Completed: [],
    'In Progress': [],
    Pending: [],
  };

  allTasks.forEach((task) => {
    if (grouped[task.status]) {
      grouped[task.status].push(task);
    }
  });

  return (
    <div className="admin-panel">
      <h2>🛠️ Admin Task Monitoring Panel</h2>

      {['Completed', 'In Progress', 'Pending'].map((status) => (
        <div key={status} className="status-section">
          <h3>
            {status === 'Completed' && '✅'}
            {status === 'In Progress' && '⏳'}
            {status === 'Pending' && '❌'} {status} Tasks
          </h3>

          {grouped[status].length === 0 ? (
            <p>No {status.toLowerCase()} tasks yet.</p>
          ) : (
            grouped[status].map((task, idx) => (
              <div key={idx} className="task-card">
                <strong>{task.title}</strong> — {task.status}
                <p>
                  <strong>Project Name:</strong> {task.project} |{' '}
                </p>
                <p>
                  <strong>Description:</strong> {task.description || 'N/A'}
                </p>
                <p>
                  <strong>Due:</strong> {task.dueDate || 'N/A'}
                </p>
                <p>
                  <strong>Project Director:</strong> {task.projectDirector || 'N/A'}
                </p>
                <p>
                  <strong>Worked Hours:</strong> {task.hoursWorked}
                </p>
                <p>
                  <strong>Employees:</strong>{' '}
                  {task.members.length > 0 ? task.members.join(', ') : 'None'}
                </p>
              </div>
            ))
          )}
        </div>
      ))}
    </div>
  );
};

export default AdminPanel;
