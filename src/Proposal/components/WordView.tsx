// @ts-nocheck
import React, { useEffect, useState } from "react";
import CreateWord from "./CreateWord";
import {
  GetAllProjects,
  StartEditingItem,
  DeleteItem
} from "../../network/AwsDbUpdate";

function WordView() {
  const [currentProject, setCurrentProject] = useState(null);
  const [allProjects, setAllProjects] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newProject, setNewProject] = useState({
    name: "",
    date: "",
    documentNumber: "",
  });

  /* ==============================
      LOAD PROJECTS FROM AWS
  ============================== */
  useEffect(() => {
    loadProjectsFromAWS();
  }, []);

  const loadProjectsFromAWS = async () => {
    try {
      const projects = await GetAllProjects();

      const formatted = projects.map((item) => {
        const metadata = JSON.parse(item.metadata || "{}");

        return {
          name: metadata.name,
          date: metadata.date,
          documentNumber: metadata.documentNumber,
          version: item.version
        };
      });

      setAllProjects(formatted);

    } catch (error) {
      console.error("Failed to load projects:", error);
    }
  };

  /* ==============================
      LOAD SINGLE PROJECT
  ============================== */
  const loadSingleProject = async (docNumber) => {
    try {
      const projects = await GetAllProjects();

      const project = projects.find((p) => p.id === docNumber);
      if (!project) return;

      const metadata = JSON.parse(project.metadata || "{}");

      setCurrentProject({
        ...metadata,
        version: project.version
      });

    } catch (error) {
      console.error("Failed to load project:", error);
    }
  };

  const handleProjectChange = async (e) => {
    const docNum = e.target.value;
    await loadSingleProject(docNum);
  };

  /* ==============================
      CREATE PROJECT (AWS)
  ============================== */
  const handleCreateProject = async () => {
    if (!newProject.name || !newProject.date || !newProject.documentNumber) {
      alert("Please enter all fields");
      return;
    }

    const alreadyExists = allProjects.some(
      (p) => p.documentNumber === newProject.documentNumber
    );

    if (alreadyExists) {
      alert("Document Number already exists!");
      return;
    }

    try {
      const metadata = {
        name: newProject.name,
        date: newProject.date,
        documentNumber: newProject.documentNumber,
        pages: [],
        images: {},
        createdAt: new Date().toISOString(),
      };

      await StartEditingItem(
        newProject.documentNumber,
        metadata,
        1,
        "create"
      );

      await loadProjectsFromAWS();

      setShowCreateModal(false);
      setNewProject({ name: "", date: "", documentNumber: "" });

      alert("✅ Project created successfully in AWS!");

    } catch (error) {
      console.error(error);
      alert("❌ Failed to create project");
    }
  };

  /* ==============================
      DELETE PROJECT (AWS)
  ============================== */
  const handleDeleteProject = async () => {
    if (!currentProject) {
      alert("Please select a project first.");
      return;
    }

    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${currentProject.name}"?`
    );

    if (!confirmDelete) return;

    try {
      await DeleteItem(currentProject.documentNumber);

      setCurrentProject(null);
      await loadProjectsFromAWS();

      alert("Project deleted from AWS");

    } catch (error) {
      console.error(error);
      alert("Failed to delete project");
    }
  };

  /* ==============================
      UI
  ============================== */
  return (
    <div style={{ width: "100%", padding: 20, marginTop: -60 }}>

      {/* CREATE PROJECT BUTTON */}
      <button
        onClick={() => setShowCreateModal(true)}
        style={{
          padding: "10px 16px",
          background: "black",
          color: "white",
          borderRadius: 6,
          marginBottom: 20,
          border: "none",
          cursor: "pointer",
        }}
      >
        + Create Project
      </button>

      {/* CREATE PROJECT MODAL */}
      {showCreateModal && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          background: "rgba(0,0,0,0.4)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1000,
        }}>
          <div style={{
            background: "white",
            padding: 30,
            borderRadius: 10,
            width: 400,
          }}>
            <h3>Create New Project</h3>

            <label>Project Name</label>
            <input
              type="text"
              value={newProject.name}
              onChange={(e) =>
                setNewProject({ ...newProject, name: e.target.value })
              }
              style={{ width: "100%", padding: 8, marginBottom: 12 }}
            />

            <label>Date</label>
            <input
              type="date"
              value={newProject.date}
              onChange={(e) =>
                setNewProject({ ...newProject, date: e.target.value })
              }
              style={{ width: "100%", padding: 8, marginBottom: 12 }}
            />

            <label>Document Number</label>
            <input
              type="text"
              value={newProject.documentNumber}
              onChange={(e) =>
                setNewProject({
                  ...newProject,
                  documentNumber: e.target.value,
                })
              }
              style={{ width: "100%", padding: 8, marginBottom: 20 }}
            />

            <button
              onClick={handleCreateProject}
              style={{
                width: "100%",
                padding: 10,
                background: "black",
                color: "white",
                borderRadius: 6,
                marginBottom: 10,
                border: "none",
              }}
            >
              Save Project
            </button>

            <button
              onClick={() => setShowCreateModal(false)}
              style={{
                width: "100%",
                padding: 10,
                background: "#ccc",
                borderRadius: 6,
                border: "none",
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* TOP BAR */}
      <div style={{
        display: "flex",
        gap: 20,
        padding: "15px",
        border: "1px solid #ccc",
        background: "#f9f9f9",
        borderRadius: 8,
        marginBottom: 20,
        flexWrap: "wrap",
      }}>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <strong>Project Name:</strong>

          <select
            value={currentProject?.documentNumber || ""}
            onChange={handleProjectChange}
            style={{ padding: "5px 10px", borderRadius: 4 }}
          >
            <option value="">-- Select Project --</option>
            {allProjects.map((p) => (
              <option key={p.documentNumber} value={p.documentNumber}>
                {p.name}
              </option>
            ))}
          </select>

          <button
            onClick={handleDeleteProject}
            style={{
              padding: "5px 10px",
              background: "#ff4d4f",
              color: "white",
              border: "none",
              borderRadius: 4,
              cursor: "pointer",
            }}
          >
            Delete
          </button>
        </div>

        <div><strong>Date:</strong> {currentProject?.date || "-"}</div>
        <div><strong>Document No:</strong> {currentProject?.documentNumber || "-"}</div>

        <div style={{ display: "flex", gap: 8 }}>
          <strong>Select Category:</strong>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{ padding: "5px 10px", width: "180px" }}
          >
            <option value="">-- Select Category --</option>
            <option value="heritage">Heritage</option>
            <option value="commercial">Commercial</option>
            <option value="retail">Retail</option>
          </select>
        </div>
      </div>

      {/* CREATE WORD COMPONENT */}
      {currentProject && (
        <CreateWord
          currentProject={currentProject}
          selectedCategory={selectedCategory}
        />
      )}

    </div>
  );
}

export default WordView;
