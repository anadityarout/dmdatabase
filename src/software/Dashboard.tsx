// @ts-nocheck
import React, { useEffect, useState } from 'react';
import SearchBar from './SearchBar';
import './Dashboard.css';
import { ProjectDetails } from './ProjectForm';
import { Status } from './App';

interface TaskRecord {
  title?: string;
  status?: string;
  assignedTo?: string[];
}

type StatSummary = {
  label: string;
  value: number;
};

interface DashboardProps {
  allProjects: ProjectDetails[];
}

const Dashboard: React.FC<DashboardProps> = ({ allProjects }) => {
  const [filteredStats, setFilteredStats] = useState<StatSummary[]>([]);
  const [uniqueDirectors, setUniqueDirectors] = useState<string[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<ProjectDetails[]>([]);

  useEffect(() => {
    const projects: ProjectDetails[] = allProjects.flatMap(project => {
        const rawDirectors = project.projectDirector;
        const directors = Array.isArray(rawDirectors)
          ? rawDirectors.filter((director): director is string => Boolean(director))
          : rawDirectors
            ? [rawDirectors].filter((director) => Boolean(director))
            : [];

        return {
          ...project,
          workspaceName: project.title,
          projectDirector: directors.map(String),
        };
      }
    );

    const tasks = projects.flatMap(project =>
      (project.tasks ?? []).map(task => ({
        ...task,
        projectName: project.title ?? 'Unnamed Project',
      }))
    );

    const totalProjects = projects.length;
    const plannedTasks = tasks.filter(t => t.status === Status.PLANNED).length;
    const startedTasks = tasks.filter(t => t.status === Status.STARTED).length;
    const completedTasks = tasks.filter(t => t.status === Status.COMPLETED).length;
    const totalTasks = tasks.length;

    const uniqueDirectorSet = new Set<string>();
    projects.forEach(project => {
      project.projectDirector.forEach(director => uniqueDirectorSet.add(director));
    });
    const totalDirectors = uniqueDirectorSet.size;

    setFilteredStats([
      { label: 'Total Projects', value: totalProjects },
      { label: 'Pending', value: plannedTasks },
      { label: 'In Progress', value: startedTasks },
      { label: 'Completed', value: completedTasks },
      { label: 'Unique Project Directors', value: totalDirectors },
      { label: 'Total Tasks', value: totalTasks },
    ]);

    setUniqueDirectors(Array.from(uniqueDirectorSet));
    setFilteredProjects(projects);
  }, [allProjects]);

  const handleSearch = (filtered: ProjectDetails[]) => {
    setFilteredProjects(filtered);
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) {
      return 'N/A';
    }
    const date = new Date(dateStr);
    return isNaN(date.getTime()) ? 'N/A' : date.toLocaleDateString();
  };

  const formatTime = (dateStr?: string) => {
    if (!dateStr) {
      return 'N/A';
    }
    const date = new Date(dateStr);
    return isNaN(date.getTime())
      ? 'N/A'
      : date.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
  };

  const formatDay = (dateStr?: string) => {
    if (!dateStr) {
      return 'N/A';
    }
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
          <h3>dY`\u000f Unique Project Directors ({uniqueDirectors.length})</h3>
          <ul style={{ paddingLeft: '20px' }}>
            {uniqueDirectors.map((director, idx) => (
              <li key={idx}>{director}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Projects */}
      <div style={{ marginTop: '40px' }}>
        <h3>dY"? All Projects</h3>
        <div className="dashboard-cards compact-cards">
          {filteredProjects.map((project, index) => {
            const startDate = formatDate(project.projectDate);
            const endDate = formatDate(project.endDate);
            const timestampSource = [project.projectDate, project.createdAt].filter(Boolean).join(' ');
            const time = formatTime(timestampSource);
            const day = formatDay(project.projectDate);

            return (
              <div key={index} className="dashboard-card small-card">
                <h4 style={{ fontSize: '15px', marginBottom: '4px', color: '#1d4ed8' }}>
                  {project.title}
                </h4>
                <p><strong>Project Name:</strong> {project.title}</p>
                <p><strong>Director:</strong> {project.projectDirector.join(' , ')}</p>
                <p><strong>Status:</strong> {project.status}</p>
                <p><strong>Start:</strong> {startDate} &nbsp;&nbsp;
                  <strong>dY"+ End:</strong> {endDate}</p>
                <p><strong>Time:</strong> {time}</p>
                <p><strong>Day:</strong> {day}</p>

                {(project.tasks || []).length > 0 && (
                  <div style={{ marginTop: '6px' }}>
                    <strong>Tasks:</strong>
                    <ul style={{ paddingLeft: '16px', fontSize: '12px' }}>
                      {(project.tasks ?? []).map((task, i) => (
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
