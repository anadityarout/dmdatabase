import React, { useState } from "react";
import ProjectForm from "../Projects/ProjectFrom.jsx";
import TaskForm from "../Tasks/TaskForm.jsx";
import "../Workspace/Workspace.css";

const thStyle = {
  padding: "4px 6px",
  textAlign: "left",
  backgroundColor: "#f9fafb",
  fontWeight: "600",
};

const tdStyle = {
  padding: "4px 6px",
};

const Workspace = ({ workspaces, addWorkspace, addProject, addTask, setWorkspaces }) => {
  const [showProjectFormForWS, setShowProjectFormForWS] = useState({});
  const [showTaskFormForProject, setShowTaskFormForProject] = useState({});
  const [expandedWorkspaceIndex, setExpandedWorkspaceIndex] = useState(null);

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const handleDeleteProject = (wsIndex, projIndex) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    const updated = [...workspaces];
    updated[wsIndex].projects = updated[wsIndex].projects.filter((_, index) => index !== projIndex);
    setWorkspaces(updated);
  };

  const handleDeleteWorkspace = (wsIndex) => {
    if (!window.confirm("Are you sure you want to delete this workspace?")) return;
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
    setShowProjectFormForWS((prev) => ({ ...prev, [wsIndex]: false }));
  };

  const toggleWorkspaceTasks = (index) => {
    setExpandedWorkspaceIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="workspace" style={{ padding: "12px" }}>
      {/* Create Workspace Button */}
      <button
        onClick={handleAddWorkspace}
        style={{
          marginBottom: "10px",
          padding: "6px 12px",
          backgroundColor: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "6px",
          fontSize: "13px",
        }}
      >
        + Create Project
      </button>

      {/* Workspaces List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {workspaces.map((ws, wsIndex) => (
          <div
            key={wsIndex}
            style={{
              width: "100%",
              border: "1px solid #ccc",
              borderRadius: "8px",
              backgroundColor: "#f9fafb",
              padding: "10px",
              fontSize: "12.5px",
            }}
          >
            {/* Workspace Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3
                style={{ margin: 0, fontSize: "14px", cursor: "pointer", textTransform: "capitalize" }}
                onClick={() => toggleWorkspaceTasks(wsIndex)}
              >
                {ws.name}
              </h3>
              <button
                onClick={() => handleDeleteWorkspace(wsIndex)}
                style={{
                  backgroundColor: "#dc2626",
                  color: "white",
                  border: "none",
                  padding: "3px 8px",
                  borderRadius: "4px",
                  fontSize: "11px",
                }}
              >
                Delete Workspace
              </button>
            </div>

            {/* Project Form / Button */}
            {expandedWorkspaceIndex !== wsIndex && (
              <>
                {!showProjectFormForWS[wsIndex] ? (
                  <button
                    onClick={() => setShowProjectFormForWS((prev) => ({ ...prev, [wsIndex]: true }))}
                    style={{
                      marginTop: "6px",
                      backgroundColor: "#22c55e",
                      color: "white",
                      padding: "5px 8px",
                      border: "none",
                      borderRadius: "4px",
                      fontSize: "12px",
                    }}
                  >
                    + Create Project
                  </button>
                ) : (
                  <div style={{ marginTop: "6px" }}>
                    <ProjectForm
                      onAddProject={(project) => handleAddProject(wsIndex, project)}
                      onExit={() => setShowProjectFormForWS((prev) => ({ ...prev, [wsIndex]: false }))}
                    />
                  </div>
                )}

                {/* Projects List */}
                <div style={{ marginTop: "8px", display: "flex", flexDirection: "column", gap: "4px" }}>
                  {ws.projects?.map((proj, projIndex) => (
                    <div
                      key={projIndex}
                      style={{
                        fontSize: "12px",
                        padding: "4px 6px",
                      }}
                    >
                      <b>Status:</b> {proj.status || "—"} &nbsp; | &nbsp;
                      <b>Day:</b> {proj.day || "—"} &nbsp; | &nbsp;
                      <b>Date:</b> {proj.projectDate || "—"} &nbsp; | &nbsp;
                      <b>Start:</b> {proj.startDate || "—"} &nbsp; | &nbsp;
                      <b>End:</b> {proj.endDate || "—"} &nbsp; | &nbsp;
                      <b>Director:</b>{" "}
                      {Array.isArray(proj.projectDirector)
                        ? proj.projectDirector.join(", ")
                        : proj.projectDirector || "—"}
                      &nbsp; | &nbsp;

                      {/* Buttons */}
                      <button
                        onClick={() => handleDeleteProject(wsIndex, projIndex)}
                        style={{
                          backgroundColor: "#dc2626",
                          color: "white",
                          padding: "2px 6px",
                          fontSize: "11px",
                          borderRadius: "4px",
                          border: "none",
                          marginLeft: "6px",
                        }}
                      >
                        Delete
                      </button>
                      <button
                        onClick={() =>
                          setShowTaskFormForProject((prev) => ({ ...prev, [`${wsIndex}-${projIndex}`]: true }))
                        }
                        style={{
                          backgroundColor: "#4caf50",
                          color: "white",
                          padding: "2px 6px",
                          fontSize: "11px",
                          borderRadius: "4px",
                          border: "none",
                          marginLeft: "6px",
                        }}
                      >
                        + Task
                      </button>

                      {/* Task Form */}
                      {showTaskFormForProject[`${wsIndex}-${projIndex}`] && (
                        <div style={{ marginTop: "4px" }}>
                          <TaskForm
                            onAddTask={(task) => {
                              addTask(wsIndex, projIndex, { ...task, createdAt: getCurrentTime() });
                              setShowTaskFormForProject((prev) => ({
                                ...prev,
                                [`${wsIndex}-${projIndex}`]: false,
                              }));
                            }}
                            employees={proj.employees || []}
                            projectDirector={proj.projectDirector}
                            onExit={() =>
                              setShowTaskFormForProject((prev) => ({ ...prev, [`${wsIndex}-${projIndex}`]: false }))
                            }
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Expanded Tasks Table */}
            {expandedWorkspaceIndex === wsIndex && (
              <div style={{ marginTop: "10px" }}>
                <h4 style={{ fontSize: "13px", marginBottom: "6px" }}>📋 All Tasks in {ws.name}</h4>
                {ws.projects?.flatMap((proj) => proj.tasks || []).length > 0 ? (
                  <table
                    style={{
                      width: "100%",
                      fontSize: "12px",
                      borderCollapse: "collapse",
                      backgroundColor: "#fff",
                      marginBottom: "6px",
                    }}
                  >
                    <thead>
                      <tr style={{ backgroundColor: "#f3f4f6" }}>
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
                            <td style={tdStyle}>{task.department || "—"}</td>
                            <td style={tdStyle}>{task.dueDate || "—"}</td>
                            <td style={tdStyle}>{task.status}</td>
                            <td style={tdStyle}>{task.assignedTo?.join(", ") || "—"}</td>
                            <td style={tdStyle}>{task.createdAt || "—"}</td>
                            <td style={tdStyle}>{task.hoursWorked || "—"}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                ) : (
                  <p style={{ fontStyle: "italic", fontSize: "12px" }}>No tasks available yet.</p>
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
