// @ts-nocheck
import React, { useEffect, useState } from "react";
import CreateWord from "./CreateWord";

function WordView() {
  const [currentProject, setCurrentProject] = useState(null);
  const [allProjects, setAllProjects] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  // 🔥 MOVED IMAGE STATE HERE (IMPORTANT)
  const [categoryImages, setCategoryImages] = useState({
    heritage: [],
    commercial: [],
    retail: [],
  });

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newProject, setNewProject] = useState({
    name: "",
    date: "",
    documentNumber: "",
  });

  /* -----------------------------
      LOAD SAVED PROJECTS
  ------------------------------ */
  useEffect(() => {
    const cur = JSON.parse(localStorage.getItem("currentProject") || "null");
    const all = JSON.parse(localStorage.getItem("allProjects") || "[]");

    if (cur) setCurrentProject(cur);
    if (all.length) setAllProjects(all);
  }, []);

  /* -----------------------------
      CHANGE PROJECT
  ------------------------------ */
  const handleProjectChange = (e) => {
    const docNum = e.target.value;
    const proj = allProjects.find((p) => p.documentNumber === docNum);

    if (proj) {
      setCurrentProject(proj);
      localStorage.setItem("currentProject", JSON.stringify(proj));
      setSelectedCategory("");

      // 🔥 Reset images when changing project
      setCategoryImages({
        heritage: [],
        commercial: [],
        retail: [],
      });

      window.dispatchEvent(new Event("project-changed"));
    }
  };

  /* -----------------------------
      CREATE NEW PROJECT
  ------------------------------ */
  const handleCreateProject = () => {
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

    const updatedProjects = [...allProjects, newProject];

    localStorage.setItem("allProjects", JSON.stringify(updatedProjects));
    setAllProjects(updatedProjects);

    setCurrentProject(newProject);
    localStorage.setItem("currentProject", JSON.stringify(newProject));

    setSelectedCategory("");

    setShowCreateModal(false);
    setNewProject({ name: "", date: "", documentNumber: "" });

    window.dispatchEvent(new Event("project-changed"));
  };

  /* -----------------------------
      DELETE PROJECT
  ------------------------------ */
  const handleDeleteProject = () => {
    if (!currentProject) {
      alert("Please select a project first.");
      return;
    }

    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${currentProject.name}"?`
    );

    if (!confirmDelete) return;

    const updatedProjects = allProjects.filter(
      (p) => p.documentNumber !== currentProject.documentNumber
    );

    localStorage.setItem("allProjects", JSON.stringify(updatedProjects));
    setAllProjects(updatedProjects);

    localStorage.removeItem("currentProject");
    setCurrentProject(null);
    setSelectedCategory("");

    // 🔥 Clear images
    setCategoryImages({
      heritage: [],
      commercial: [],
      retail: [],
    });

    window.dispatchEvent(new Event("project-changed"));
  };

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
        <div
          style={{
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
          }}
        >
          <div
            style={{
              background: "white",
              padding: 30,
              borderRadius: 10,
              width: 400,
            }}
          >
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
      <div
  style={{
    position: "sticky",
    top: 70,              // adjust depending on your toggle bar height
    zIndex: 999,
    display: "flex",
    gap: 20,
    padding: "15px",
    border: "1px solid #ccc",
    background: "#f9f9f9",
    borderRadius: 8,
    marginBottom: 20,
    flexWrap: "wrap",
  }}
>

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

      {/* A4 EDITOR */}
      <CreateWord
        selectedCategory={selectedCategory}
        categoryImages={categoryImages}
        setCategoryImages={setCategoryImages}
      />
    </div>
  );
}

export default WordView;
