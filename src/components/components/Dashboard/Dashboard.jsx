import React, { useState, useEffect } from 'react';
import SearchBar from './SearchBar';
import './Dashboard.css';

const Dashboard = ({ workspaces }) => {
  const [filteredStats, setFilteredStats] = useState([]);
  const [uniqueDirectors, setUniqueDirectors] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);

  const projects = workspaces.flatMap(ws =>
    (ws.projects || []).map(p => ({
      ...p,
      workspaceName: ws.title || 'Unnamed Workspace'
    }))
  );

  const tasks = projects.flatMap(p =>
    (p.tasks || []).map(task => ({
      ...task,
      projectName: p.title || 'Unnamed Project'
    }))
  );

  const totalProjects = projects.length;
  const pending = projects.filter(p => p.status === 'Pending').length;
  const progress = projects.filter(p => p.status === 'In Progress').length;
  const complete = tasks.filter(t => t.status === 'Completed').length;
  const totalTasks = tasks.length;

  const uniqueDirectorSet = new Set();
  projects.forEach(p => {
    if (Array.isArray(p.projectDirector)) {
      p.projectDirector.forEach(d => uniqueDirectorSet.add(d));
    } else if (p.projectDirector) {
      uniqueDirectorSet.add(p.projectDirector);
    }
  });

  const totalDirectors = uniqueDirectorSet.size;

  const stats = [
    { label: 'Total Projects', value: totalProjects },
    { label: 'Pending', value: pending },
    { label: 'In Progress', value: progress },
    { label: 'Completed', value: complete },
    { label: 'Unique Project Directors', value: totalDirectors },
    { label: 'Total Tasks', value: totalTasks }
  ];

  useEffect(() => {
    setFilteredStats(stats);
    setUniqueDirectors(Array.from(uniqueDirectorSet));
    setFilteredProjects(projects);
  }, [workspaces]);

  const handleSearch = (filtered) => {
    setFilteredStats(stats); // Keep top cards
    setFilteredProjects(filtered);
  };

  return (
    <div className="dashboard">
      <h2>Dashboard Overview</h2>

      <SearchBar data={projects} onSearch={handleSearch} />

      {/* Stats cards */}
      <div className="dashboard-cards">
        {filteredStats.map((stat, index) => (
          <div
            key={index}
            className="dashboard-card"
            onClick={() => {
              if (stat.label === 'Completed' && typeof window.setActive === 'function') {
                window.setActive('achieved');
              }
            }}
            style={{ cursor: stat.label === 'Completed' ? 'pointer' : 'default' }}
          >
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Project Directors */}
      {uniqueDirectors.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h3>👤 Unique Project Directors ({uniqueDirectors.length})</h3>
          <ul style={{ paddingLeft: '20px' }}>
            {uniqueDirectors.map((director, idx) => (
              <li key={idx}>{director}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Project Card View */}
      <div style={{ marginTop: '40px' }}>
        <h3>📦 All Projects</h3>
        <div className="dashboard-cards compact-cards">
          {filteredProjects.map((project, index) => {
            const date = new Date(project.projectDate);
            const formattedDate = isNaN(date.getTime()) ? 'N/A' : date.toLocaleDateString();
            const formattedTime = isNaN(date.getTime()) ? 'N/A' : date.toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit'
            });
            const formattedDay = isNaN(date.getTime()) ? 'N/A' : date.toLocaleDateString(undefined, {
              weekday: 'long'
            });

            return (
              <div key={index} className="dashboard-card small-card">
                <h4 style={{ fontSize: '15px', marginBottom: '6px', color: '#1d4ed8' }}>{project.title}</h4>
                <p><strong>Director:</strong> {Array.isArray(project.projectDirector)
                  ? project.projectDirector.join(', ')
                  : project.projectDirector}</p>
                <p><strong>Status:</strong> {project.status}</p>
                <p><strong>Date:</strong> {formattedDate}</p>
                <p><strong>Time:</strong> {formattedTime}</p>
                <p><strong>Day:</strong> {formattedDay}</p>

                {(project.tasks || []).length > 0 && (
                  <div style={{ marginTop: '6px' }}>
                    <strong>Tasks:</strong>
                    <ul style={{ paddingLeft: '16px', fontSize: '12px' }}>
                      {project.tasks.map((task, i) => (
                        <li key={i}>
                          {task.title} - {task.status} - {task.assignedTo?.join(', ') || 'N/A'}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
