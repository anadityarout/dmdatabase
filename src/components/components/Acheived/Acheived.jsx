// components/Acheived/Achieved.jsx
import React from 'react';
import "../Acheived/Acheived.css"; // Optional: you can style this better with your custom styles

const Achieved = ({ workspaces }) => {
  const achievedProjects = [];

  workspaces.forEach((workspace) => {
    workspace.projects.forEach((project) => {
      const allTasksCompleted =
        project.tasks &&
        project.tasks.length > 0 &&
        project.tasks.every(task => task.status === 'Completed');

      if (project.status === 'Completed' && allTasksCompleted) {
        achievedProjects.push({
          ...project,
          workspaceName: workspace.name,
        });
      }
    });
  });

  return (
    <div className="achieved-projects">
      <h2> Completed Projects</h2>

      {achievedProjects.length === 0 ? (
        <p>No completed projects yet.</p>
      ) : (
        <div className="achieved-grid">
          {achievedProjects.map((proj, index) => (
            <div key={index} className="achieved-card">
              <h3>📁 {proj.title}</h3>
              <p><strong>Project Name:</strong> {proj.workspaceName}</p>
              <p><strong>Status:</strong> ✅ {proj.status}</p>
              <p><strong>Day:</strong> {proj.day}</p>
              <p><strong>Date:</strong> {proj.projectDate}</p>
              <p><strong>Time:</strong> {proj.createdAt}</p>
              <p><strong>Department:</strong> {proj.department}</p>
              <p><strong>Project Director:</strong> {proj.projectDirector}</p>
              <p><strong>Total Tasks:</strong> {proj.tasks?.length}</p>
              <p><strong>Task Completion:</strong> ✅ All Tasks Completed</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Achieved;
