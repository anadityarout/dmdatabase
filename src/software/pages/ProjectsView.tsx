// @ts-nocheck
import React, { useState } from "react";
import TaskForm from "../TaskForm";
import "./ProjectsView.css";
import ProjectForm, { ProjectDetails } from "../ProjectForm";
import { Role } from "../EmployeesList";
import { randomUUID } from "crypto";
import { Status } from "../App";

const thStyle = {
  padding: "4px 6px",
  textAlign: "left",
  backgroundColor: "#f9fafb",
  fontWeight: "600",
};

const tdStyle = {
  padding: "4px 6px",
};

const ProjectsView = ({ projects, addProject, addTask, setWorkspaces }) => {
  const [showProjectFormForWS, setShowProjectFormForWS] = useState({});
  const [showTaskFormForProject, setShowTaskFormForProject] = useState({});
  const [expandedWorkspaceIndex, setExpandedWorkspaceIndex] = useState(null);
  const [showGlobalProjectForm, setShowGlobalProjectForm] = useState(false);

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };
const computeProjectStatus = (tasks = []) => {
  if (!tasks.length) return "Pending";

  const statuses = tasks.map(t => t.status);

  if (statuses.every(s => s === "COMPLETED")) return "Completed";
  if (statuses.some(s => s === "STARTED" || s === "IN_PROGRESS")) return "In Progress";

  return "Pending";
};

  const handleDeleteProject = (wsIndex: number, projIndex: number) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    const updated = [...projects];
    updated[wsIndex].projects = updated[wsIndex].projects.filter((_, index) => index !== projIndex);
    setWorkspaces(updated);
  };

  const handleDeleteWorkspace = (wsIndex: number) => {
    if (!window.confirm("Are you sure you want to delete this workspace?")) return;
    const updated = [...projects];
    updated.splice(wsIndex, 1);
    setWorkspaces(updated);
  };

  const handleAddProject = (wsIndex: number, project: ProjectDetails) => {
    addProject(wsIndex, { ...project, createdAt: getCurrentTime() });
    setShowProjectFormForWS((prev) => ({ ...prev, [wsIndex]: false }));
  };

  const toggleWorkspaceTasks = (index: number) => {
    setExpandedWorkspaceIndex((prev) => (prev === index ? null : index));
  };

  console.log(JSON.stringify(projects))
  return (
    <div className="workspace" style={{ padding: "12px" }}>
      {/* Global Create Project Button */}
      <button
        onClick={() => setShowGlobalProjectForm(true)}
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

      {showGlobalProjectForm && (
        <div style={{ marginBottom: "12px" }}>
          <ProjectForm
            currentUser={{ userId: "", name: "", role: Role.EMPLOYEE }}
            onAddProject={() => {
              // ProjectForm handles API call internally; just close the form here
              setShowGlobalProjectForm(false);
            }}
            onExit={() => setShowGlobalProjectForm(false)}
          />
        </div>
      )}

      {/* Workspaces List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {(projects ?? []).map((proj: ProjectDetails, projIndex: number) => (
          <div
            key={projIndex}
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
                onClick={() => toggleWorkspaceTasks(projIndex)}
              >
                {proj.title}
              </h3>
              <button
                onClick={() => handleDeleteWorkspace(projIndex)}
                style={{
                  backgroundColor: "#dc2626",
                  color: "white",
                  border: "none",
                  padding: "3px 8px",
                  borderRadius: "4px",
                  fontSize: "11px",
                }}
              >
                Delete Project
              </button>
            </div>

            {/* Project Form / Button */}
            {expandedWorkspaceIndex !== projIndex && (
              <>
                {!showProjectFormForWS[projIndex] ? (
                  null
                ) : (
                  <div style={{ marginTop: "6px" }}>
                    <ProjectForm
                      currentUser={{ userId: "", name: "", role: Role.EMPLOYEE }}
                      onAddProject={(project) => handleAddProject(projIndex, project)}
                      onExit={() => setShowProjectFormForWS((prev) => ({ ...prev, [projIndex]: false }))}
                    />
                  </div>
                )}

                {/* Projects List */}
                <div style={{ marginTop: "8px", display: "flex", gap: "4px" }}>
                  <div
                    key={projIndex}
                    style={{
                      fontSize: "12px",
                      padding: "4px 6px",
                    }}
                  >
                    <b>Status:</b> {computeProjectStatus(proj.tasks)} &nbsp; | &nbsp;
                    <b>Start:</b> {proj.startTimeMs ? new Date(proj.startTimeMs).toLocaleDateString("en-IN") : "—"} &nbsp; | &nbsp;
<b>End:</b> {proj.endTimeMs ? new Date(proj.endTimeMs).toLocaleDateString("en-IN") : "—"} &nbsp; | &nbsp;
<b>Created:</b> {proj.createTimeMs ? new Date(proj.createTimeMs).toLocaleDateString("en-IN") : "—"} &nbsp; | &nbsp;
<b>Director:</b> {Array.isArray(proj.directors)
  ? proj.directors.map(d => (typeof d === "string" ? d : d.name)).join(", ")
  : proj.directors || "—"}
&nbsp; | &nbsp;

                    {/* Buttons */}
                    <button
                      onClick={() => handleDeleteProject(projIndex, projIndex)}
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
                        setShowTaskFormForProject((prev) => ({ ...prev, [`${projIndex}`]: true }))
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
                    {showTaskFormForProject[`${projIndex}`] && (
                      <div style={{ marginTop: "4px" }}>
                        <TaskForm
                          selectedProjectId={proj.id}
                          onAddTask={(task) => {
                            addTask(projIndex, projIndex, { ...task, createdAt: getCurrentTime() });
                            setShowTaskFormForProject((prev) => ({
                              ...prev,
                              [`${projIndex}`]: false,
                            }));
                          }}
                          directors={proj.directors}
                          onExit={() =>
                            setShowTaskFormForProject((prev) => ({ ...prev, [`${projIndex}-${projIndex}`]: false }))
                          }
                        />
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            {/* Expanded Tasks Table */}
            {expandedWorkspaceIndex === projIndex && (
              <div style={{ marginTop: "10px" }}>
                <h4 style={{ fontSize: "13px", marginBottom: "6px" }}>📋 All Tasks in {proj.title}</h4>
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
                    {(proj.tasks || []).map((task, tIdx) => (
                      <tr key={`${projIndex}-${tIdx}`}>
                        <td style={tdStyle}>{task.title}</td>
                        <td style={tdStyle}>{task.description}</td>
                        <td style={tdStyle}>
  {task.dueDate ? new Date(task.dueDate).toLocaleDateString("en-IN") : "—"}
</td>
                        <td style={tdStyle}>{task.status}</td>
                        <td style={tdStyle}>{task.assignedTo?.join(", ") || "—"}</td>
                        <td style={tdStyle}>{task.hoursWorked || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsView;
