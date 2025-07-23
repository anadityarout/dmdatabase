import React, { useState } from 'react';
import ProjectForm from "../Projects/ProjectFrom.jsx";
import TaskForm from "../Tasks/TaskForm.jsx";
import '../Workspace/Workspace.css';

const Workspace = ({ workspaces, addWorkspace, addProject, addTask, setWorkspaces }) => {
  const [showProjectFormForWS, setShowProjectFormForWS] = useState({});
  const [showTaskFormForProject, setShowTaskFormForProject] = useState({});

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

  return (
    <div className="workspace" style={{ padding: '20px' }}>
      <h2>Project</h2>
      <button onClick={handleAddWorkspace} style={{
        marginBottom: '16px',
        padding: '6px 12px',
        backgroundColor: '#2563eb',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        fontSize: '14px'
      }}>
        + Create Project
      </button>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '16px'
      }}>
        {workspaces.map((ws, wsIndex) => (
          <div key={wsIndex} style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '10px',
            backgroundColor: '#f9f9f9',
            fontSize: '12px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '14px' }}>{ws.name}</h3>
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

            {!showProjectFormForWS[wsIndex] ? (
              <button onClick={() => setShowProjectFormForWS(prev => ({ ...prev, [wsIndex]: true }))} style={{
                marginTop: '6px',
                backgroundColor: '#22c55e',
                color: 'white',
                padding: '4px 8px',
                border: 'none',
                borderRadius: '4px',
                fontSize: '11px'
              }}>
                + Create Project
              </button>
            ) : (
              <div style={{ marginTop: '6px' }}>
                <ProjectForm
                  onAddProject={(project) => handleAddProject(wsIndex, project)}
                  onExit={() => setShowProjectFormForWS(prev => ({ ...prev, [wsIndex]: false }))}
                />
              </div>
            )}

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '10px',
              marginTop: '10px'
            }}>
              {ws.projects?.map((proj, projIndex) => (
                <div key={projIndex} style={{
                  border: '1px solid #ccc',
                  borderRadius: '6px',
                  padding: '8px',
                  backgroundColor: '#fff',
                  fontSize: '12px',
                  lineHeight: '1.3'
                }}>
                  <strong>{proj.title}</strong>  {proj.status}<br />
                  <div><b>Day:</b> {proj.day}</div>
                  <div><b>Date:</b> {proj.projectDate}</div>

                  {/* ✅ Project Deadline Section */}
                  <div style={{
                    backgroundColor: '#fef3c7',
                    padding: '6px',
                    borderRadius: '6px',
                    marginTop: '6px'
                  }}>
                    <b>📅 Project Deadline:</b><br />
                    <span><b>Start:</b> {proj.startDate || "N/A"}</span><br />
                    <span><b>End:</b> {proj.endDate || "N/A"}</span>
                  </div>

                  <div><b>Department:</b> {proj.department}</div>

                  <div style={{
                    backgroundColor: '#e0f2fe',
                    padding: '6px',
                    borderRadius: '6px',
                    marginTop: '6px',
                    border: '1px solid #60a5fa'
                  }}>
                    <b>Assigned Project Directors:</b>
                    <ul style={{ paddingLeft: '18px', marginTop: '4px' }}>
                      {Array.isArray(proj.projectDirector) && proj.projectDirector.length > 0 ? (
                        proj.projectDirector.map((dir, i) => <li key={i}>{dir}</li>)
                      ) : (
                        <li>{proj.projectDirector}</li>
                      )}
                    </ul>
                  </div>

                  <div style={{ display: 'flex', gap: '5px', marginTop: '6px' }}>
                    <button onClick={() => handleDeleteProject(wsIndex, projIndex)} style={{
                      backgroundColor: '#dc2626',
                      color: 'white',
                      padding: '4px',
                      fontSize: '11px',
                      borderRadius: '4px',
                      border: 'none',
                      flex: 1
                    }}>Delete</button>
                    <button onClick={() => setShowTaskFormForProject(prev => ({ ...prev, [`${wsIndex}-${projIndex}`]: true }))} style={{
                      backgroundColor: '#4caf50',
                      color: 'white',
                      padding: '4px',
                      fontSize: '11px',
                      borderRadius: '4px',
                      border: 'none',
                      flex: 1
                    }}>+ Task</button>
                  </div>

                  {showTaskFormForProject[`${wsIndex}-${projIndex}`] && (
                    <div style={{ marginTop: '8px' }}>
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

                  {proj.tasks?.length > 0 && (
                    <div style={{
                      marginTop: '10px',
                      maxHeight: '140px',
                      overflowY: 'auto',
                      paddingRight: '4px'
                    }}>
                      <h5 style={{ fontSize: '12px', marginBottom: '4px' }}>Tasks:</h5>
                      {proj.tasks.map((task, tIdx) => {
                        const directorAssigned = Array.isArray(proj.projectDirector)
                          ? task.assignedTo?.some(name => proj.projectDirector.includes(name))
                          : task.assignedTo?.includes(proj.projectDirector);

                        const employeeList = (task.assignedTo || []).filter(name =>
                          Array.isArray(proj.projectDirector)
                            ? !proj.projectDirector.includes(name)
                            : name !== proj.projectDirector
                        );

                        return (
                          <div key={tIdx} style={{
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                            padding: '4px',
                            marginBottom: '4px',
                            backgroundColor: '#f1f1f1',
                            fontSize: '11.5px'
                          }}>
                            <b>{task.title}</b> — {task.status}<br />
                            <small><strong>Employees:</strong> {employeeList.length > 0 ? employeeList.join(', ') : 'None'}</small><br />
                            {directorAssigned && (
                              <small><strong>Project Director:</strong> {
                                Array.isArray(proj.projectDirector)
                                  ? proj.projectDirector.filter(name => task.assignedTo?.includes(name)).join(', ')
                                  : proj.projectDirector
                              }</small>
                            )}<br />
                            <small>{task.description}</small><br />
                            <small>Created at: {task.createdAt}</small>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Workspace;
