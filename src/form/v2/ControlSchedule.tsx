import React, { useState, useEffect } from "react";
import { Icons } from "../../assets/constants/Icons";
import { PDFViewer } from "@react-pdf/renderer";
import { MyDocument } from "../../assets/MyDocument";
 
type RowType = {
  domain: string;
  controlGroup: string;
  circuit: string;
  fixture: string;
  qty: string;
  units: string;
  watt: string;
  total: string;
  controlType: string;
  drivers: string;
  driverWatt: string;
  area: string;
  OnTiming: string;
};
 type FormType = {
  project: string;
  date: string;
  stage: string;
  revision: string;
  location: string;
  dwgRef: string;
  area: string;
  fixture: string;
  controlSubSystem: string;
  noOfControlPanels: string;
  rows: RowType[];   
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
  controlSubSystem: "",
  noOfControlPanels: "",
  rows: [],   
});

  const [projects, setProjects] = useState<FormType[]>([]);
   useEffect(() => {
  const savedProjects = localStorage.getItem("controlProjects");

  if (!savedProjects) return;

  try {
    const parsed = JSON.parse(savedProjects);

    const safeProjects = parsed
      .map((p: any) => ({
        ...p,
        rows: Array.isArray(p.rows) ? p.rows : [],
      }))
      .filter((p: any) => p.project && p.project.trim() !== "");

    setProjects(safeProjects);

    if (safeProjects.length > 0) {
      setForm(safeProjects[0]);
    }
  } catch (e) {
    console.error("Error loading data", e);
  }
}, []);

  const [isEditingProject, setIsEditingProject] = useState(false);

  const [isAddingProject, setIsAddingProject] = useState(false);
  const [newProject, setNewProject] = useState("");

  const [isAddingArea, setIsAddingArea] = useState(false);
  const [newArea, setNewArea] = useState("");

  const [isAddingFixture, setIsAddingFixture] = useState(false);
  const [newFixture, setNewFixture] = useState("");

  const isProjectSelected = !!form.project;
  const isAreaSelected = !!form.area;


  const addRowFromForm = () => {
  if (!form.project || !form.area || !form.fixture) {
    alert("Fill required fields first");
    return;
  }

  const newRow: RowType = {
    domain: "",
    controlGroup: "",
    circuit: "",
    fixture: "",
    qty: "",
    units: "",
    watt: "",
    total: "",
    controlType: "",
    drivers: "",
    driverWatt: "",
    area: "",
    OnTiming:"",
  };

  const updatedForm = {
    ...form,
    rows: [...form.rows, newRow],
  };

  setForm(updatedForm);

  const updatedProjects = projects.map(p =>
    p.project === form.project ? updatedForm : p
  );

  setProjects(updatedProjects);
};

  const handleChange = (key: keyof FormType, value: string) => {
    const updatedForm = { ...form, [key]: value };
    setForm(updatedForm);

    const updatedProjects = projects.map(p =>
    p.project === form.project ? updatedForm : p
    );

    setProjects(updatedProjects);
  };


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
  rows: [],   
};

    const updated = [...projects, newData];
setProjects(updated);

localStorage.setItem("controlProjects", JSON.stringify(updated));
    setForm(newData); 

    setIsAddingProject(false);
  };

  const handleCancelProject = () => {
    setIsAddingProject(false);
    setNewProject("");
  };

  const deleteProject = () => {
  if (!form.project) return;

  const updated = projects.filter(p => p.project !== form.project);

  setProjects(updated);

  localStorage.setItem("controlProjects", JSON.stringify(updated));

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
    rows: [],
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
    const saved = localStorage.getItem("controlProjects");
    let existing = saved ? JSON.parse(saved) : [];

    const index = existing.findIndex(
      (p: any) => p.project === form.project
    );

    if (index !== -1) {
      existing[index] = { ...form };
    } else {
      existing.push({ ...form });
    }

    localStorage.setItem("controlProjects", JSON.stringify(existing));

    setProjects(existing);
    setIsEditingProject(false);

    alert("Saved ");
  }

const latestForm = {
  ...form,
  rows: [...form.rows],
};

localStorage.setItem("pdfData", JSON.stringify(latestForm));
localStorage.setItem("pdfType", "control");
};
  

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

 const updateCell = (
  rowIndex: number,
  key: keyof RowType,
  value: string
) => {
  const updatedRows = [...form.rows];

  // ✅ Update value first
  updatedRows[rowIndex][key] = value;

  // ✅ ONLY auto calculate when qty or watt changes
  if (key === "qty" || key === "watt") {
    const qty = Number(updatedRows[rowIndex].qty);
    const watt = Number(updatedRows[rowIndex].watt);

    if (!isNaN(qty) && !isNaN(watt)) {
      updatedRows[rowIndex].total = (qty * watt).toString();
    }
  }

  const updatedForm = { ...form, rows: updatedRows };

  setForm(updatedForm);

  const updatedProjects = projects.map(p =>
    p.project === form.project ? updatedForm : p
  );

  setProjects(updatedProjects);

  localStorage.setItem("pdfData", JSON.stringify(updatedForm));
  localStorage.setItem("pdfType", "control");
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

  if (selected) {
    setForm(selected);
  }
}}
                      style={styles.select}
                    >
                      
                      {projects
  .filter(p => p.project)
  .map((p, i) => (
  <option key={i} value={p.project}>
    {p.project}
  </option>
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

      <div style={styles.tableWrapper}>
  <table style={styles.table}>

    <thead>
      <tr>
        {[
          "Domain","Control Group","Elec. Circuit","Fixture Ref. Code",
          "Fixture Qty","Units","Sys. Wattage","Total Load (W)",
          "Control Type","No. of Drivers","Driver Wattage","Area","On Timing"
        ].map((h, i) => (
          <th key={i} style={styles.th}>
            <div style={styles.headerText}>{h}</div>
          </th>
        ))}
      </tr>
    </thead>

    <tbody>
       {(form.rows || []).map((row, i) => (
        <tr key={i}>
          <td style={styles.td}><input value={row.domain} onChange={(e)=>updateCell(i,"domain",e.target.value)} style={styles.cellInput}/></td>
          <td style={styles.td}><input value={row.controlGroup} onChange={(e)=>updateCell(i,"controlGroup",e.target.value)} style={styles.cellInput}/></td>
          <td style={styles.td}><input value={row.circuit} onChange={(e)=>updateCell(i,"circuit",e.target.value)} style={styles.cellInput}/></td>
          <td style={styles.td}><input value={row.fixture} onChange={(e)=>updateCell(i,"fixture",e.target.value)} style={styles.cellInput}/></td>
          <td style={styles.td}><input value={row.qty} onChange={(e)=>updateCell(i,"qty",e.target.value)} style={styles.cellInput}/></td>
          <td style={styles.td}><input value={row.units} onChange={(e)=>updateCell(i,"units",e.target.value)} style={styles.cellInput}/></td>
          <td style={styles.td}><input value={row.watt} onChange={(e)=>updateCell(i,"watt",e.target.value)} style={styles.cellInput}/></td>
          <td style={styles.td}><input value={row.total} onChange={(e)=>updateCell(i,"total",e.target.value)} style={styles.cellInput}/></td>
          <td style={styles.td}><input value={row.controlType} onChange={(e)=>updateCell(i,"controlType",e.target.value)} style={styles.cellInput}/></td>
          <td style={styles.td}><input value={row.drivers} onChange={(e)=>updateCell(i,"drivers",e.target.value)} style={styles.cellInput}/></td>
          <td style={styles.td}><input value={row.driverWatt} onChange={(e)=>updateCell(i,"driverWatt",e.target.value)} style={styles.cellInput}/></td>
          <td style={styles.td}><input value={row.area} onChange={(e)=>updateCell(i,"area",e.target.value)} style={styles.cellInput}/></td>
          <td
  style={{
    ...styles.td,
    backgroundColor:
      row.OnTiming === "A"
        ? "#d4edda"
        : row.OnTiming === "B"
        ? "#fff3cd"
        : row.OnTiming === "C"
        ? "#cce5ff"
        : row.OnTiming === "D"
        ? "#f8d7da"
        : "transparent",
  }}
>
  <select
    value={row.OnTiming}
    onChange={(e) => updateCell(i, "OnTiming", e.target.value)}
    style={styles.cellInput}
  >
    <option value="">Select</option>
    <option value="A">A</option>
    <option value="B">B</option>
    <option value="C">C</option>
    <option value="D">D</option>
  </select>
</td>
        </tr>
      ))}
    </tbody>

  </table>
  <button onClick={addRowFromForm}>
  Add to Table
</button>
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
  rightSection: {
  marginTop: 30,
  display: "flex",
  flexDirection: "column",
  gap: 15,
  padding: 20,                  
  border: "2px solid #e6cfa3", 
  borderRadius: 12,             
  background: "#f5deb3",        
  width: "350px",
},
  rightField: {
  display: "flex",
  alignItems: "center",   
  gap: 10,
},
rightLabel: {
  width: 160,           
  fontWeight: 600,      
  whiteSpace: "nowrap", 
},
  rightInput: {
    padding: 6,
    border: "1px solid #777",
    borderRadius: 4,
    fontSize: 14,
      flex: 1,   

  },
  bottomWrapper: {
  display: "flex",
  gap: 20,
  alignItems: "flex-start",
},
tableWrapper: {
  marginTop: 30,
  background: "#fff",
  padding: 10,
  maxHeight: "700px",   
  overflowY: "auto",    
},

table: {
  borderCollapse: "collapse",
  width: "100%",
},

th: {
  border: "1px solid #cfcfcf",
  background: "#e9e9e9",
  width: 70,
  height: 160,
  verticalAlign: "bottom",
  position: "sticky",  
  top: 0,               
  zIndex: 2,          
},

td: {
  border: "1px solid #cfcfcf",
  height: 40,
},

headerText: {
  writingMode: "vertical-rl",
  transform: "rotate(180deg)",
},

cellInput: {
  width: "100%",
  height: "100%",
  border: "none",
  outline: "none",
  background: "transparent",
  textAlign: "center",
  appearance: "none", 
}
};