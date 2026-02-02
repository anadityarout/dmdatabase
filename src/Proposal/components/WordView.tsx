// @ts-nocheck
import React, { useEffect, useState } from "react";
import CreateWord from "./CreateWord";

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

      // reset category when switching project
      setSelectedCategory("");

      window.dispatchEvent(new Event("project-changed"));
      window.dispatchEvent(new Event("word-update"));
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

    // Prevent duplicate document numbers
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

    window.dispatchEvent(new Event("project-changed"));
    window.dispatchEvent(new Event("word-update"));

    setShowCreateModal(false);
    setNewProject({ name: "", date: "", documentNumber: "" });
  };

  return (
    <div style={{ padding: 20, marginTop: 80 }}>
      <h2>Word View</h2>

      {/* CREATE PROJECT BUTTON */}
      <button
        onClick={() => setShowCreateModal(true)}
        style={{
          padding: "10px 16px",
          background: "black",
          color: "white",
          borderRadius: 6,
          marginBottom: 20,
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
              style={{
                width: "100%",
                padding: 8,
                marginBottom: 12,
                border: "1px solid #ccc",
              }}
            />

            <label>Date</label>
            <input
              type="date"
              value={newProject.date}
              onChange={(e) =>
                setNewProject({ ...newProject, date: e.target.value })
              }
              style={{
                width: "100%",
                padding: 8,
                marginBottom: 12,
                border: "1px solid #ccc",
              }}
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
              style={{
                width: "100%",
                padding: 8,
                marginBottom: 20,
                border: "1px solid #ccc",
              }}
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
        {/* Project Name Dropdown */}
        <div style={{ display: "flex", gap: 8 }}>
          <strong>Project Name:</strong>

          <select
            value={currentProject?.documentNumber || ""}
            onChange={handleProjectChange}
            style={{
              padding: "5px 10px",
              border: "1px solid #ccc",
              borderRadius: 4,
            }}
          >
            <option value="">-- Select Project --</option>
            {allProjects.map((p) => (
              <option key={p.documentNumber} value={p.documentNumber}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <strong>Date:</strong> {currentProject?.date || "-"}
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <strong>Document No:</strong>{" "}
          {currentProject?.documentNumber || "-"}
        </div>

        {/* CATEGORY DROPDOWN */}
        <div style={{ display: "flex", gap: 8 }}>
          <strong>Select Category:</strong>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{
              padding: "5px 10px",
              borderRadius: 4,
              border: "1px solid #ccc",
              width: "180px",
            }}
          >
            <option value="">-- Select Category --</option>
            <option value="heritage">Heritage</option>
            <option value="commercial">Commercial</option>
            <option value="retail">Retail</option>
          </select>
        </div>
      </div>

      {/* A4 EDITOR */}
      <CreateWord selectedCategory={selectedCategory} />
    </div>
  );
}

export default WordView;
