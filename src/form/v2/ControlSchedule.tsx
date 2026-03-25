import React, { useState } from "react";
import { Icons } from "../../assets/constants/Icons";

type FormType = {
  project: string;
  date: string;
  stage: string;
  revision: string;
  location: string;
  dwgRef: string;
  area: string;
  fixture: string;
  controlSubSystem: string;  // Added new field
  noOfControlPanels: string;  // Added new field
};

const ControlSchedule: React.FC = () => {

  const [form, setForm] = useState<FormType>({
    project: "",
    date: "",
    stage: "",
    revision: "",
    location: "",
    dwgRef: "",
    area: "",
    fixture: "",
    controlSubSystem: "",  // Initialize new field
    noOfControlPanels: "",  // Initialize new field
  });

  // ✅ CHANGED: now stores full project data
  const [projects, setProjects] = useState<FormType[]>([]);

  const [isEditingProject, setIsEditingProject] = useState(false);

  const [isAddingProject, setIsAddingProject] = useState(false);
  const [newProject, setNewProject] = useState("");

  const [isAddingArea, setIsAddingArea] = useState(false);
  const [newArea, setNewArea] = useState("");

  const [isAddingFixture, setIsAddingFixture] = useState(false);
  const [newFixture, setNewFixture] = useState("");

  const isProjectSelected = !!form.project;
  const isAreaSelected = !!form.area;

  // ✅ IMPORTANT FIX
  const handleChange = (key: keyof FormType, value: string) => {
    const updatedForm = { ...form, [key]: value };
    setForm(updatedForm);

    // update inside project list
    const updatedProjects = projects.map(p =>
      p.project === updatedForm.project ? updatedForm : p
    );

    setProjects(updatedProjects);
  };

  // ================= PROJECT =================

  const handleAddProject = () => {
    setIsAddingProject(true);
    setNewProject("");
  };

  const handleSaveProject = () => {
    if (!newProject.trim()) return;

    if (projects.find(p => p.project === newProject)) {
      alert("Project exists");
      return;
    }

    const newData: FormType = {
      project: newProject,
      date: "",
      stage: "",
      revision: "",
      location: "",
      dwgRef: "",
      area: "",
      fixture: "",
      controlSubSystem: "",
      noOfControlPanels: "",
    };

    setProjects([...projects, newData]);
    setForm(newData); // ✅ auto select

    setIsAddingProject(false);
  };

  const handleCancelProject = () => {
    setIsAddingProject(false);
    setNewProject("");
  };

  const deleteProject = () => {
    if (!form.project) return;

    setProjects(projects.filter(p => p.project !== form.project));
    setForm({
      project: "",
      date: "",
      stage: "",
      revision: "",
      location: "",
      dwgRef: "",
      area: "",
      fixture: "",
      controlSubSystem: "",
      noOfControlPanels: "",
    });
    setIsEditingProject(false);
  };

  const handleEditSave = () => {
    if (!form.project) {
      alert("Select project first");
      return;
    }

    if (!isEditingProject) {
      setIsEditingProject(true);
    } else {
      alert("Project Saved ✅");
      setIsEditingProject(false);
    }
  };

  // ================= AREA =================

  const handleAddArea = () => {
    setIsAddingArea(true);
    setNewArea("");
  };

  const handleSaveArea = () => {
    if (!newArea.trim()) return;

    handleChange("area", newArea);
    setIsAddingArea(false);
  };

  const handleCancelArea = () => {
    setIsAddingArea(false);
    setNewArea("");
  };

  // ================= FIXTURE =================

  const handleAddFixture = () => {
    if (!form.area) {
      alert("Select Area first");
      return;
    }
    setIsAddingFixture(true);
    setNewFixture("");
  };

  const handleSaveFixture = () => {
    if (!newFixture.trim()) return;

    handleChange("fixture", newFixture);
    setIsAddingFixture(false);
  };

  const handleCancelFixture = () => {
    setIsAddingFixture(false);
    setNewFixture("");
  };

  const handleDeleteFixture = () => {
    handleChange("fixture", "");
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.mainContainer}>
        {/* LEFT SIDE - Main Form */}
        <div style={styles.container}>

          {/* ROW 1 */}
          <div style={styles.row}>

            {/* PROJECT */}
            <div style={styles.field}>
              <label>Project</label>
              <div style={styles.projectRow}>

                {!isAddingProject ? (
                  <>
                    <select
                      value={form.project}
                      onChange={(e) => {
                        const selected = projects.find(p => p.project === e.target.value);
                        if (selected) setForm(selected); // ✅ MAIN FIX
                      }}
                      style={styles.select}
                    >
                      <option value="" disabled>Select Project</option>
                      {projects.map((p, i) => (
                        <option key={i}>{p.project}</option>
                      ))}
                    </select>

                    <button style={styles.iconBtn}>
                      <img src={Icons.search} width={14} />
                    </button>

                    <button onClick={handleAddProject} style={styles.iconBtn}>
                      <img src={Icons.add} width={14} />
                    </button>

                    <button onClick={deleteProject} style={styles.iconBtn}>
                      <img src={Icons.delete} width={14} />
                    </button>

                    <button
                      onClick={handleEditSave}
                      style={{
                        ...styles.iconBtn,
                        backgroundColor: isEditingProject ? "#4CAF50" : "#fff",
                      }}
                    >
                      <img src={Icons.edit} width={14} />
                    </button>
                  </>
                ) : (
                  <>
                    <input
                      value={newProject}
                      onChange={(e) => setNewProject(e.target.value)}
                      style={styles.select}
                      placeholder="Enter Project"
                    />

                    <button onClick={handleCancelProject} style={styles.iconBtn}>
                      <img src={Icons.cancel} width={14} />
                    </button>

                    <button onClick={handleSaveProject} style={styles.iconBtn}>
                      <img src={Icons.done} width={14} />
                    </button>
                  </>
                )}

              </div>
            </div>

            {/* DATE */}
            <div style={styles.field}>
              <label>Date</label>
              <input
                disabled={!isEditingProject || !isProjectSelected}
                type="date"
                value={form.date}
                onChange={(e) => handleChange("date", e.target.value)}
              />
            </div>

            {/* LOCATION */}
            <div style={styles.field}>
              <label>Location</label>
              <input
                disabled={!isEditingProject || !isProjectSelected}
                value={form.location}
                onChange={(e) => handleChange("location", e.target.value)}
              />
            </div>

            <div style={styles.field}>
              <label>Stage</label>
              <select
                disabled={!isEditingProject || !isProjectSelected}
                value={form.stage}
                onChange={(e) => handleChange("stage", e.target.value)}
              >
                <option value="">Select</option>
                <option>S1</option>
                <option>S2</option>
                <option>S3</option>
                <option>S4</option>
              </select>
            </div>
            <div style={styles.field}>
              <label>Revision</label>
              <select
                disabled={!isEditingProject || !isProjectSelected}
                value={form.revision}
                onChange={(e) => handleChange("revision", e.target.value)}
              >
                <option value="">Select</option>
                <option>A</option>
                <option>B</option>
                <option>C</option>
              </select>
            </div>
            <div style={styles.field}>
              <label>DWG Ref</label>
              <input
                disabled={!isEditingProject || !isProjectSelected}
                value={form.dwgRef}
                onChange={(e) => handleChange("dwgRef", e.target.value)}
              />
            </div>

          </div>

          {/* ROW 2 */}
          <div style={styles.row}>

            {/* AREA */}
            <div style={styles.field}>
              <label>Area</label>
              <div style={styles.projectRow}>
                {!isAddingArea ? (
                  <>
                    <input value={form.area} readOnly style={styles.select} />
                    <button onClick={handleAddArea} style={styles.iconBtn}>
                      <img src={Icons.add} width={14} />
                    </button>
                  </>
                ) : (
                  <>
                    <input value={newArea} onChange={(e) => setNewArea(e.target.value)} style={styles.select} />
                    <button onClick={handleCancelArea} style={styles.iconBtn}>
                      <img src={Icons.cancel} />
                    </button>
                    <button onClick={handleSaveArea} style={styles.iconBtn}>
                      <img src={Icons.done} />
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* FIXTURE */}
            <div style={styles.field}>
              <label>Fixture</label>
              <div style={styles.projectRow}>
                {!isAddingFixture ? (
                  <>
                    <input value={form.fixture} readOnly style={styles.select} />
                    <button onClick={handleAddFixture} style={styles.iconBtn}>
                      <img src={Icons.add} width={14} />
                    </button>
                    <button onClick={handleDeleteFixture} style={styles.iconBtn}>
                      <img src={Icons.delete} width={14} />
                    </button>
                  </>
                ) : (
                  <>
                    <input value={newFixture} onChange={(e) => setNewFixture(e.target.value)} style={styles.select} />
                    <button onClick={handleCancelFixture} style={styles.iconBtn}>
                      <img src={Icons.cancel} />
                    </button>
                    <button onClick={handleSaveFixture} style={styles.iconBtn}>
                      <img src={Icons.done} />
                    </button>
                  </>
                )}
              </div>
            </div>

          </div>

          <div style={styles.bottomWrapper}>

  {/* LEFT SIDE */}
  <div style={styles.bottomSection}>
    <div style={styles.bottomField}>
      <label style={styles.bottomLabel}>Project</label>
      <input style={styles.bottomInput} value={form.project} disabled />
    </div>

    <div style={styles.bottomField}>
      <label style={styles.bottomLabel}>Location</label>
      <input style={styles.bottomInput} value={form.location} disabled />
    </div>

    <div style={styles.bottomField}>
      <label style={styles.bottomLabel}>Area</label>
      <input style={styles.bottomInput} value={form.area} disabled />
    </div>
  </div>

  {/* RIGHT SIDE */}
  <div style={styles.rightSection}>
    <div style={styles.rightField}>
      <label style={styles.rightLabel}>Control Sub System</label>
      <input
        value={form.controlSubSystem}
        onChange={(e) => handleChange("controlSubSystem", e.target.value)}
        placeholder="Enter Control Sub System"
        style={styles.rightInput}
      />
    </div>

    <div style={styles.rightField}>
      <label style={styles.rightLabel}>No. of Control Panels</label>
      <input
        type="text"
        value={form.noOfControlPanels}
        onChange={(e) => handleChange("noOfControlPanels", e.target.value)}
        placeholder="Enter Value"
        style={styles.rightInput}
      />
    </div>
  </div>

</div>
        </div>

      </div>
    </div>
  );
};

export default ControlSchedule;

const styles: { [key: string]: React.CSSProperties } = {
  wrapper: { background: "#f0f0f0", padding: 10 },
  mainContainer: { display: "flex", gap: 20, alignItems: "flex-start" },
  container: { background: "#d2b48c", padding: 10, borderRadius: 8, flex: 1 },
  row: { display: "flex", gap: 15, marginBottom: 10, flexWrap: "wrap" },
  field: { display: "flex", alignItems: "center", gap: 5 },
  projectRow: { display: "flex", gap: 5 },
  select: { padding: 4, minWidth: 160 },
  iconBtn: {
    width: 26,
    height: 26,
    border: "1px solid #777",
    borderRadius: 4,
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer"
  },
  bottomSection: {
    marginTop: 20,
    display: "flex",
    flexDirection: "column",
    gap: 10,
    padding: 12,
    border: "1px solid #ccc",
    borderRadius: 8,
    background: "#f5deb3",
    width: "30%",
  },
  bottomField: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  bottomLabel: {
    width: 80,
    fontWeight: 500,
  },
  bottomInput: {
    flex: 1,
    padding: 4,
  },
  // Right section styles
  rightSection: {
  marginTop: 30,
  display: "flex",
  flexDirection: "column",
  gap: 15,
  padding: 20,                  // ✅ same as left
  border: "2px solid #e6cfa3",  // ✅ same border
  borderRadius: 12,             // ✅ same rounded
  background: "#f5deb3",        // ✅ same color
  width: "350px",
},
  rightField: {
  display: "flex",
  alignItems: "center",   // ✅ SAME ROW
  gap: 10,
},
rightLabel: {
  width: 160,           // ✅ cleaner alignment
  fontWeight: 600,      // ✅ bold like left
  whiteSpace: "nowrap", // ✅ no break
},
  rightInput: {
    padding: 6,
    border: "1px solid #777",
    borderRadius: 4,
    fontSize: 14,
      flex: 1,   // ✅ ADD THIS

  },
  bottomWrapper: {
  display: "flex",
  gap: 20,
  alignItems: "flex-start",
},
};