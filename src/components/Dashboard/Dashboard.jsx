import React, { useEffect, useState } from 'react';
import SearchBar from './SearchBar';
import './Dashboard.css';

export const Dashboard = ({ workspaces }) => {
  const [filteredStats, setFilteredStats] = useState([]);
  const [uniqueDirectors, setUniqueDirectors] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);

  useEffect(() => {
    // Flatten projects and tasks
    const projects = workspaces.flatMap(ws =>
      (ws.projects || []).map(p => ({
        ...p,
        workspaceName: ws.name || 'Unnamed Workspace',
        projectDirector: Array.isArray(p.projectDirector)
          ? p.projectDirector
          : [p.projectDirector]
      }))
    );

    const tasks = projects.flatMap(p =>
      (p.tasks || []).map(task => ({
        ...task,
        projectName: p.title || 'Unnamed Project'
      }))
    );

    const totalProjects = projects.length;
    const pendingTasks = tasks.filter(t => t.status === 'Pending').length;
    const progressTasks = tasks.filter(t => t.status === 'In Progress').length;
    const completedTasks = tasks.filter(t => t.status === 'Completed').length;
    const totalTasks = tasks.length;

    const uniqueDirectorSet = new Set();
    projects.forEach(p => {
      p.projectDirector.forEach(d => uniqueDirectorSet.add(d));
    });
    const totalDirectors = uniqueDirectorSet.size;

    setFilteredStats([
      { label: 'Total Projects', value: totalProjects },
      { label: 'Pending', value: pendingTasks },
      { label: 'In Progress', value: progressTasks },
      { label: 'Completed', value: completedTasks },
      { label: 'Unique Project Directors', value: totalDirectors },
      { label: 'Total Tasks', value: totalTasks }
    ]);

    setUniqueDirectors(Array.from(uniqueDirectorSet));
    setFilteredProjects(projects);
  }, [workspaces]);

  const handleSearch = (filtered) => {
    setFilteredProjects(filtered);
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return isNaN(date.getTime()) ? 'N/A' : date.toLocaleDateString();
  };

  const formatTime = (dateStr) => {
    const date = new Date(dateStr);
    return isNaN(date.getTime()) ? 'N/A' : date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatDay = (dateStr) => {
    const date = new Date(dateStr);
    return isNaN(date.getTime())
      ? 'N/A'
      : date.toLocaleDateString(undefined, { weekday: 'long' });
  };

  return (
    <div className="dashboard">
      <h2>Dashboard Overview</h2>

      <SearchBar data={filteredProjects} onSearch={handleSearch} />

      {/* Stats Cards */}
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

      {/* Unique Directors */}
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

      {/* Projects */}
      <div style={{ marginTop: '40px' }}>
        <h3>📦 All Projects</h3>
        <div className="dashboard-cards compact-cards">
          {filteredProjects.map((project, index) => {
            const startDate = formatDate(project.projectDate);
            const endDate = formatDate(project.endDate);
            const time = formatTime(project.projectDate + ' ' + project.createdAt);
            const day = formatDay(project.projectDate);

            return (
              <div key={index} className="dashboard-card small-card">
                <h4 style={{ fontSize: '15px', marginBottom: '4px', color: '#1d4ed8' }}>
                  {project.title}
                </h4>
                <p><strong>Project Name:</strong> {project.workspaceName}</p>
                <p><strong>Director:</strong> {project.projectDirector.join(' , ')}</p>
                <p><strong>Status:</strong> {project.status}</p>
                <p><strong>Start:</strong> {startDate} &nbsp;&nbsp;
                   <strong>📆 End:</strong> {endDate}</p>
                <p><strong>Time:</strong> {time}</p>
                <p><strong>Day:</strong> {day}</p>

                {(project.tasks || []).length > 0 && (
                  <div style={{ marginTop: '6px' }}>
                    <strong>Tasks:</strong>
                    <ul style={{ paddingLeft: '16px', fontSize: '12px' }}>
                      {project.tasks.map((task, i) => (
                        <li key={i}>
                          {task.title} - {task.status} - {task.assignedTo?.join(' , ') || 'N/A'}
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
