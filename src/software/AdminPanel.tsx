// @ts-nocheck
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
          projectDirector: Array.isArray(project.projectDirector)
            ? project.projectDirector
            : [project.projectDirector],
          hoursWorked: task.hoursWorked || 'N/A', // âœ… Use task.hoursWorked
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
      <h2>ðŸ› ï¸ Admin Task Monitoring Panel</h2>

      {['Completed', 'In Progress', 'Pending'].map((status) => (
        <div key={status} className="status-section">
          <h3>
            {status === 'Completed' && 'âœ…'}
            {status === 'In Progress' && 'â³'}
            {status === 'Pending' && 'âŒ'} {status} Tasks
          </h3>

          {grouped[status].length === 0 ? (
            <p>No {status.toLowerCase()} tasks yet.</p>
          ) : (
            grouped[status].map((task, idx) => (
              <div key={idx} className="task-card">
                <p><strong>Project Name:</strong> {task.workspace}</p>
                  <strong> Task Name : {task.title}</strong> â€” {task.status}
                <p><strong>Description:</strong> {task.description || 'N/A'}</p>
                <p><strong>Due:</strong> {task.dueDate || 'N/A'}</p>
                <p>
                  <strong>Project Director:</strong>{' '}
                  {Array.isArray(task.projectDirector)
                    ? task.projectDirector.join(', ')
                    : task.projectDirector || 'N/A'}
                </p>
                <p><strong>Worked Hours:</strong> {task.hoursWorked}</p>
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

