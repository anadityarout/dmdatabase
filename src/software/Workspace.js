import React, { useState } from 'react';
import ProjectForm from "../Projects/ProjectFrom.jsx";
import TaskForm from "../Tasks/TaskForm.jsx";
import '../Workspace/Workspace.css';

const thStyle = {
  border: '1px solid #e5e7eb',
  padding: '8px',
  textAlign: 'left',
  backgroundColor: '#f9fafb',
  fontWeight: '600'
};

const tdStyle = {
  border: '1px solid #e5e7eb',
  padding: '6px'
};

const Workspace = ({ workspaces, addWorkspace, addProject, addTask, setWorkspaces }) => {
  const [showProjectFormForWS, setShowProjectFormForWS] = useState({});
  const [showTaskFormForProject, setShowTaskFormForProject] = useState({});
  const [expandedWorkspaceIndex, setExpandedWorkspaceIndex] = useState(null);

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleDeleteProject = (wsIndex, projIndex) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    const updated = [...workspaces];
    updated[wsIndex].projects = updated[wsIndex].projects.filter((_, index) => index !== projIndex);
    setWorkspaces(updated);
  };

  const handleDeleteWorkspace = (wsIndex) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    const updated = [...workspaces];
    updated.splice(wsIndex, 1);
    setWorkspaces(updated);
  };

  const handleAddWorkspace = () => {
    const name = prompt("Enter Project Name:");
    if (name?.trim()) {
      addWorkspace({ name, projects: [] });
    }
  };

  const handleAddProject = (wsIndex, project) => {
    addProject(wsIndex, { ...project, createdAt: getCurrentTime() });
    setShowProjectFormForWS(prev => ({ ...prev, [wsIndex]: false }));
  };

  const toggleWorkspaceTasks = (index) => {
    setExpandedWorkspaceIndex(prev => (prev === index ? null : index));
  };

  const updateProjectStatus = (wsIndex, projIndex, newStatus) => {
    const updated = [...workspaces];
    updated[wsIndex].projects[projIndex].status = newStatus;
    setWorkspaces(updated);
  };

  return (
    <div className="workspace" style={{ padding: '20px' }}>
      <h2>Project</h2>
      <button onClick={handleAddWorkspace} style={{
        marginBottom: '16px',
        padding: '8px 14px',
        backgroundColor: '#2563eb',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        fontSize: '14px'
      }}>
        + Create Project
      </button>

      <div style={{ display: 'flex', flexDirection: 'row', gap: '20px' }}>
        {workspaces.map((ws, wsIndex) => (
          <div key={wsIndex} style={{
            width: '100%',
            border: '1px solid #ccc',
            borderRadius: '8px',
            backgroundColor: '#f9fafb',
            padding: '16px',
            fontSize: '12.5px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3
                style={{ margin: 0, fontSize: '15px', cursor: 'pointer', textTransform: 'uppercase to lowercase' }}
                onClick={() => toggleWorkspaceTasks(wsIndex)}
              >
                {ws.name}
              </h3>
              <button onClick={() => handleDeleteWorkspace(wsIndex)} style={{
                backgroundColor: '#dc2626',
                color: 'white',
                border: 'none',
                padding: '4px 10px',
                borderRadius: '4px',
                fontSize: '11px'
              }}>
                Delete Project
              </button>
            </div>

            {expandedWorkspaceIndex !== wsIndex && (
              <>
                {!showProjectFormForWS[wsIndex] ? (
                  <button onClick={() => setShowProjectFormForWS(prev => ({ ...prev, [wsIndex]: true }))} style={{
                    marginTop: '10px',
                    backgroundColor: '#22c55e',
                    color: 'white',
                    padding: '6px 10px',
                    border: 'none',
                    borderRadius: '4px',
                    fontSize: '12px'
                  }}>
                    + Create Project
                  </button>
                ) : (
                  <div style={{ marginTop: '10px' }}>
                    <ProjectForm
                      onAddProject={(project) => handleAddProject(wsIndex, project)}
                      onExit={() => setShowProjectFormForWS(prev => ({ ...prev, [wsIndex]: false }))}
                    />
                  </div>
                )}

                <div style={{ marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {ws.projects?.map((proj, projIndex) => (
                    <div key={projIndex} style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      border: '1px solid #ccc',
                      borderRadius: '6px',
                      padding: '10px 14px',
                      backgroundColor: '#fff',
                      fontSize: '12.5px',
                      minHeight: '60px',
                      gap: '10px',
                      flexWrap: 'wrap'
                    }}>
                      {/* 🔽 Status Dropdown */}
                      <div style={{ minWidth: '120px' }}>
                       <b>Status:</b> {proj.status}
                       </div>

                      {/* 📅 Day | Date */}
                      <div style={{ minWidth: '180px' }}>
                        <b>Day:</b> {proj.day} | <b>Date:</b> {proj.projectDate}
                      </div>

                      {/* ⏱ Start-End */}
                      <div style={{
                        backgroundColor: '#fef3c7',
                        borderRadius: '4px',
                        padding: '6px 10px',
                        fontSize: '12px',
                        minWidth: '200px'
                      }}>
                          <b>Start:</b> {proj.startDate || 'N/A'} &nbsp; | &nbsp; <b>End:</b> {proj.endDate || 'N/A'}

                      </div>

                      {/* 👤 Director */}
                      <div style={{
                        backgroundColor: '#e0f2fe',
                        border: '1px solid #60a5fa',
                        borderRadius: '4px',
                        padding: '6px 10px',
                        minWidth: '200px'
                      }}>
                        <b>Director(s):</b>
                        <ul style={{ margin: 0, paddingLeft: '16px' }}>
                          {Array.isArray(proj.projectDirector) ? (
                            proj.projectDirector.map((dir, i) => <li key={i}>{dir}</li>)
                          ) : (
                            <li>{proj.projectDirector}</li>
                          )}
                        </ul>
                      </div>

                      {/* Buttons */}
                      <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                        <button onClick={() => handleDeleteProject(wsIndex, projIndex)} style={{
                          backgroundColor: '#dc2626',
                          color: 'white',
                          padding: '4px 10px',
                          fontSize: '12px',
                          borderRadius: '4px',
                          border: 'none'
                        }}>Delete</button>
                        <button onClick={() => setShowTaskFormForProject(prev => ({ ...prev, [`${wsIndex}-${projIndex}`]: true }))} style={{
                          backgroundColor: '#4caf50',
                          color: 'white',
                          padding: '4px 10px',
                          fontSize: '12px',
                          borderRadius: '4px',
                          border: 'none'
                        }}>+ Task</button>
                      </div>

                      {showTaskFormForProject[`${wsIndex}-${projIndex}`] && (
                        <div style={{ marginTop: '10px', width: '100%' }}>
                          <TaskForm
                            onAddTask={(task) => {
                              addTask(wsIndex, projIndex, { ...task, createdAt: getCurrentTime() });
                              setShowTaskFormForProject(prev => ({ ...prev, [`${wsIndex}-${projIndex}`]: false }));
                            }}
                            employees={proj.employees || []}
                            projectDirector={proj.projectDirector}
                            onExit={() => setShowTaskFormForProject(prev => ({ ...prev, [`${wsIndex}-${projIndex}`]: false }))}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}

            {expandedWorkspaceIndex === wsIndex && (
              <div style={{ marginTop: '16px' }}>
                <h4 style={{ fontSize: '14px', marginBottom: '8px' }}>📋 All Tasks in {ws.name}</h4>
                {ws.projects?.flatMap(proj => proj.tasks || []).length > 0 ? (
                  <table style={{
                    width: '600px', // or '70%' for percentage
                    maxWidth: '100%',
                    fontSize: '12.5px',
                    borderCollapse: 'collapse',
                    backgroundColor: '#fff',
                    marginBottom: '10px'
                  }}>
                    <thead>
                      <tr style={{ backgroundColor: '#f3f4f6' }}>
                        <th style={thStyle}>Task</th>
                        <th style={thStyle}>Description</th>
                        <th style={thStyle}>Department</th>
                        <th style={thStyle}>Due Date</th>
                        <th style={thStyle}>Status</th>
                        <th style={thStyle}>Assigned To</th>
                        <th style={thStyle}>Created At</th>
                        <th style={thStyle}>Hours worked</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ws.projects.flatMap((proj, projIndex) =>
                        (proj.tasks || []).map((task, tIdx) => (
                          <tr key={`${projIndex}-${tIdx}`}>
                            <td style={tdStyle}>{task.title}</td>
                            <td style={tdStyle}>{task.description}</td>
                            <td style={tdStyle}>{task.department || '—'}</td>
                            <td style={tdStyle}>{task.dueDate || '—'}</td>
                            <td style={tdStyle}>{task.status}</td>
                            <td style={tdStyle}>{task.assignedTo?.join(', ') || '—'}</td>
                            <td style={tdStyle}>{task.createdAt || '—'}</td>
                            <td style={tdStyle}>{task.hoursWorked || '—'}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                ) : (
                  <p style={{ fontStyle: 'italic', fontSize: '12px' }}>No tasks available yet.</p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Workspace;
