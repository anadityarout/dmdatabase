// @ts-nocheck
// components/Employees/EmployeeTaskBox.jsx
import React, { useState, useEffect } from 'react';

const EmployeeTaskBox = ({ workspaces, employeeName, notifyAdmin }) => {
  const [tasksAssigned, setTasksAssigned] = useState([]);
  const [acknowledged, setAcknowledged] = useState(false);

  useEffect(() => {
    const tasks = [];
    workspaces.forEach(ws => {
      ws.projects?.forEach(project => {
        if (project.members?.includes(employeeName)) {
          project.tasks?.forEach(task => {
            tasks.push({
              project: project.title,
              taskTitle: task.title,
              description: task.description,
              dueDate: task.dueDate,
              status: task.status
            });
          });
        }
      });
    });
    setTasksAssigned(tasks);
  }, [workspaces, employeeName]);

  const handleAcknowledge = () => {
    notifyAdmin(`âœ… ${employeeName} acknowledged task assignment.`);
    setAcknowledged(true);
    setTimeout(() => setAcknowledged(false), 5000);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>ðŸ“‹ Tasks Assigned to {employeeName}</h2>
      {tasksAssigned.length === 0 ? (
        <p>No tasks currently assigned.</p>
      ) : (
        <ul>
          {tasksAssigned.map((task, i) => (
            <li key={i} style={{ marginBottom: '12px', border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
              <strong>{task.taskTitle}</strong> ({task.status})<br />
              Project: {task.project}<br />
              {task.description && <em>{task.description}</em>}<br />
              {task.dueDate && <small>Due: {task.dueDate}</small>}
            </li>
          ))}
        </ul>
      )}
      {!acknowledged && tasksAssigned.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <label>
            <input type="checkbox" onChange={handleAcknowledge} /> I acknowledge the assigned tasks
          </label>
        </div>
      )}
      {acknowledged && (
        <p style={{ color: 'green', marginTop: '10px' }}>âœ” Acknowledged. Message sent to admin.</p>
      )}
    </div>
  );
};

export default EmployeeTaskBox;

