import React, { useState, useEffect, useRef } from "react";
import { Icons } from "../../assets/constants/Icons";
import {
  GetAllControlSchedules,
  StartEditingControlSchedule,
  UpdateControlSchedule,
  DeleteControlSchedule,
} from "../../network/AwsControlSchedule";
import { StartEditingItem, UpdateItem,} from "../../network/AwsDbUpdate";

 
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
  id?: string;
  version?: number;
    currentAction?: string;
  project: string;
  date: string;
  stage: string;
  revision: string;
  location: string;
  dwgRef: string;
  area: string;
  areas: string[];

 areaData?: {
  [key: string]: {
    date?: string;
    location?: string;
    stage?: string;
    revision?: string;
    dwgRef?: string;

    controlSubSystem: string;
    noOfControlPanels: string;
    areaType: string;
    rows: RowType[];
  };
};
  fixture: string;
  controlSubSystem: string;
  noOfControlPanels: string;
  areaType: string; 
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
  areas: [],
areaData: {},
  fixture: "",
  controlSubSystem: "",
  noOfControlPanels: "",
    areaType: "Indoor",
  rows: [],   
});

  const [projects, setProjects] = useState<FormType[]>([]);
  useEffect(() => {

  localStorage.setItem(
    "pdfType",
    "control"
  );

  localStorage.setItem(
    "pdfData",
    JSON.stringify(form)
  );

}, [form]);
  const projectsRef = useRef<any>({});
   useEffect(() => {

  loadProjects();

}, []);

 const loadProjects = async () => {

  try {

    const data = await GetAllControlSchedules(false);

    const formatted = data.map((item: any) => {

       let parsedMetadata: any = {};

      try {

        parsedMetadata =
          typeof item.metadata === "string"
            ? JSON.parse(item.metadata)
            : item.metadata || {};

      } catch (e) {

        console.error(
          "Metadata Parse Error",
          e
        );
      }

      return {
  id: item.id,
  version: item.version,
  areaType: parsedMetadata.areaType || "Indoor",

  areas:
    parsedMetadata.areas?.length > 0
      ? parsedMetadata.areas
      : parsedMetadata.area
      ? [parsedMetadata.area]
      : [],

  ...parsedMetadata,
};
    });

    setProjects(formatted);
    formatted.forEach((p: any) => {

  projectsRef.current[p.id] = p;

});

    if (form.id) {

  const latest = formatted.find(
  (p: any) => p.id === form.id
);

  if (latest) {
    setForm(latest);
  }

} else if (formatted.length > 0) {

  setForm(formatted[0]);
}

  } catch (err) {

    console.error(
      "LOAD ERROR",
      err
    );
  }
};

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
  if (!form.project || !form.area) {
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

  const updatedRows = [...form.rows, newRow];

const updatedForm = {
  ...form,
  rows: updatedRows,

  areaData: {
    ...(form.areaData || {}),

    [form.area]: {
  date: form.date,
  location: form.location,
  stage: form.stage,
  revision: form.revision,
  dwgRef: form.dwgRef,

  controlSubSystem: form.controlSubSystem,
  noOfControlPanels: form.noOfControlPanels,
  areaType: form.areaType,
  rows: updatedRows,
},
  },
};

  setForm(updatedForm);

  const updatedProjects = projects.map(p =>
  p.id === form.id ? updatedForm : p
);

  setProjects(updatedProjects);
};

  const handleChange = (
  key: keyof FormType,
  value: string
) => {

  const updatedForm = {
    ...form,
    [key]: value,

    areaData: {
      ...(form.areaData || {}),

      [form.area]: {
  date:
    key === "date"
      ? value
      : form.date,

  location:
    key === "location"
      ? value
      : form.location,

  stage:
    key === "stage"
      ? value
      : form.stage,

  revision:
    key === "revision"
      ? value
      : form.revision,

  dwgRef:
    key === "dwgRef"
      ? value
      : form.dwgRef,

  controlSubSystem:
    key === "controlSubSystem"
      ? value
      : form.controlSubSystem,

  noOfControlPanels:
    key === "noOfControlPanels"
      ? value
      : form.noOfControlPanels,

  areaType:
    key === "areaType"
      ? value
      : form.areaType,

  rows: form.rows,
},
    },
  };

  setForm(updatedForm);
};


  const handleAddProject = () => {
    setIsAddingProject(true);
    setNewProject("");
  };
const handleSaveProject = async () => {

  if (!newProject.trim()) return;

  try {

    const newData = {
      project: newProject,
      date: "",
      stage: "",
      revision: "",
      location: "",
      dwgRef: "",
      area: "",
      areaData: {},
      areas: [],
      fixture: "",
      controlSubSystem: "",
      noOfControlPanels: "",
        areaType: "Indoor",
      rows: [],
    };

    const response = await StartEditingControlSchedule(
  null,
  newData,
  0,
  "create"
);
// Create the same project in FixtureDetails
try {
  await StartEditingItem(
    newProject, // <-- use project name
    {
        projectName: newProject,
        projectDate: "",
        location: "",
        dwgRef: "",
        areas: {
            keys: [],
            values: {},
        },
        images: {},
    },
    0,
    "create"
);
} catch (err) {
  console.error("Fixture project create failed:", err);
}

const createdVersion = Number(response.version) || 0;

// ✅ Immediately reset to "done" so Edit button works right away
try {
  await UpdateControlSchedule(
    response.id,
    newData,
    createdVersion
  );
} catch (resetErr) {
  console.warn("Post-create reset failed (ignored):", resetErr);
}

await loadProjects();

const latestData =
  await GetAllControlSchedules(false);

const currentProject =
  latestData.find(
    (p: any) => p.id === response.id
  );

if (currentProject) {

  const parsed =
    typeof currentProject.metadata === "string"
      ? JSON.parse(currentProject.metadata)
      : currentProject.metadata;

  setForm({
  id: currentProject.id,
  version: currentProject.version,

  areas:
    parsed.areas?.length > 0
      ? parsed.areas
      : parsed.area
      ? [parsed.area]
      : [],

  ...parsed,
});
}

setIsAddingProject(false);

setNewProject("");

  } catch (err) {

    console.error(err);

    alert("Project create failed");
  }
};
 
  const handleCancelProject = () => {
    setIsAddingProject(false);
    setNewProject("");
  };

  const deleteProject = async () => {

  if (!isEditingProject) {
    alert("Please click Edit first");
    return;
  }

  if (!form.id) return;

  try {

    const success = await DeleteControlSchedule(form.id);

    if (success) {

      const updated = projects.filter(
        (p) => p.id !== form.id
      );

      setProjects(updated);

      setForm({
        project: "",
        date: "",
        stage: "",
        revision: "",
        location: "",
        dwgRef: "",
        area: "",
        areas: [],
        fixture: "",
        controlSubSystem: "",
        noOfControlPanels: "",
          areaType: "Indoor",   // ADD THIS
        rows: [],
      });

      setIsEditingProject(false);
    }

  } catch (err) {

    console.error(err);
    alert("Delete failed");
  }
};

 const handleEditSave = async () => {

  if (!form.project) {
    alert("Select project first");
    return;
  }

  if (!isEditingProject) {
    if (form.currentAction === "edit") {

  setIsEditingProject(true);

  return;
}

  try {
    const latestProjects =
  await GetAllControlSchedules(false);

const latestProject =
  latestProjects.find(
    (p: any) => p.id === form.id
  );

if (!latestProject) {
  alert("Project not found");
  return;
}

const parsedMetadata =
  typeof latestProject.metadata === "string"
    ? JSON.parse(latestProject.metadata)
    : latestProject.metadata;

 const latestVersion = Number(latestProject.version) || 0;

 const cleanMetadata = {
  project: parsedMetadata.project || "",
  date: parsedMetadata.date || "",
  stage: parsedMetadata.stage || "",
  revision: parsedMetadata.revision || "",
  location: parsedMetadata.location || "",
  dwgRef: parsedMetadata.dwgRef || "",
  area: parsedMetadata.area || "",
  areas:
  parsedMetadata.areas?.length > 0
    ? parsedMetadata.areas
    : parsedMetadata.area
    ? [parsedMetadata.area]
    : [],
    areaData: parsedMetadata.areaData || {},
  fixture: parsedMetadata.fixture || "",
  controlSubSystem: parsedMetadata.controlSubSystem || "",
  noOfControlPanels: parsedMetadata.noOfControlPanels || "",
  areaType: parsedMetadata.areaType || "Indoor",
  rows: parsedMetadata.rows || [],
};

const latestForm = {
  ...cleanMetadata,
  id: latestProject.id,
  version: latestVersion,
};

setForm(latestForm);

let editResponse: any;

try {
  editResponse =
  await StartEditingControlSchedule(
    latestForm.id,
    cleanMetadata,   // ✅ only clean metadata fields, no id/version/currentAction
    latestVersion,
    "edit"
  );

 } catch (err) {

  console.error(err);

  // ✅ directly allow edit mode
  setIsEditingProject(true);

  return;
}

if (editResponse) {

  const parsedMetadata =
    typeof editResponse.metadata === "string"
      ? JSON.parse(editResponse.metadata)
      : editResponse.metadata;

  const latestEditProject = {
  ...parsedMetadata,
areaData: parsedMetadata.areaData || {},
  areas:
    parsedMetadata.areas?.length > 0
      ? parsedMetadata.areas
      : parsedMetadata.area
      ? [parsedMetadata.area]
      : [],

  areaType:
    parsedMetadata.areaType || "Indoor",

  id: editResponse.id,
  version: editResponse.version,
  currentAction: "edit",
};

  setForm(latestEditProject);

  projectsRef.current[
    latestEditProject.id
  ] = latestEditProject;
}

setIsEditingProject(true);

  } catch (err) {

    console.error(err);

    alert("Edit start failed");
  }

  return;
}

  try {

  const latestProjects =
    await GetAllControlSchedules(false);

  const latestProject =
    latestProjects.find(
      (p: any) => p.id === form.id
    );

  if (!latestProject) {

    alert("Project not found");

    return;
  }

  const latestVersion = Number(latestProject.version) || 0;

  const updatedProject =
    await UpdateControlSchedule(
      form.id,
      form,
      latestVersion
    );

if (updatedProject) {
  try {
  await UpdateItem(
    form.project,
    {
      projectName: form.project,
      projectDate: form.date,
      location: form.location,
      stage: form.stage,
      revision: form.revision,
      dwgRef: form.dwgRef,

      areas: {
  keys: form.areas || [],
  values: (form.areas || []).reduce((obj: any, area) => {

    const areaInfo: any = form.areaData?.[area] ?? {};

    obj[area] = {
      location: areaInfo.location ?? "",
      stage: areaInfo.stage ?? "",
      revision: areaInfo.revision ?? "",
      dwgRef: areaInfo.dwgRef ?? "",

      fixtures: {
        keys: [],
        values: {},
      },
    };

    return obj;

  }, {} as any),
},

      images: {},
    }
  );
} catch (err) {
  console.error("Fixture update failed", err);
}

  const parsedMetadata =
    typeof updatedProject.metadata === "string"
      ? JSON.parse(updatedProject.metadata)
      : updatedProject.metadata;

  const finalProject = {
  ...form, // keep current screen data
  id: updatedProject.id,
  version: updatedProject.version,
  currentAction: "done",
};

  setForm(finalProject);

  projectsRef.current[finalProject.id] =
    finalProject;

  setProjects((prev) =>
    prev.map((p) =>
      p.id === finalProject.id
        ? finalProject
        : p
    )
  );

  setIsEditingProject(false);

 // await loadProjects();

  alert("Saved Successfully");
}else {

      alert("Save failed");
    }

  } catch (err) {

    console.error(err);

    alert("API Error");
  }
};
  

  const handleAddArea = () => {
    setIsAddingArea(true);
    setNewArea("");
  };

  const handleSaveArea = () => {
  if (!newArea.trim()) return;

  let updatedAreas = [...(form.areas || [])];

  // Add old area if not already present
  if (
    form.area &&
    !updatedAreas.includes(form.area)
  ) {
    updatedAreas.push(form.area);
  }

  // Prevent duplicates
  if (updatedAreas.includes(newArea)) {
    alert("Area already exists");
    return;
  }

  // Add new area
  updatedAreas.push(newArea);

  const updatedForm = {
  ...form,
  area: newArea,
  areas: updatedAreas,

  areaData: {
  ...(form.areaData || {}),

  ...(form.area
  ? {
      [form.area]: {
        date: form.date,
        location: form.location,
        stage: form.stage,
        revision: form.revision,
        dwgRef: form.dwgRef,

        controlSubSystem: form.controlSubSystem,
        noOfControlPanels: form.noOfControlPanels,
        areaType: form.areaType,
        rows: form.rows,
      },
    }
  : {}),

  [newArea]: {
  date: "",
  location: "",
  stage: "",
  revision: "",
  dwgRef: "",

  controlSubSystem: "",
  noOfControlPanels: "",
  areaType: "Indoor",
  rows: [],
},
},

  controlSubSystem: "",
  noOfControlPanels: "",
  areaType: "Indoor",
  rows: [],
};

  setForm(updatedForm);

  setProjects((prev) =>
    prev.map((p) =>
      p.id === form.id ? updatedForm : p
    )
  );

  setIsAddingArea(false);
  setNewArea("");
};

  const handleCancelArea = () => {
    setIsAddingArea(false);
    setNewArea("");
  };
const handleDeleteArea = () => {
  if (!isEditingProject) {
    alert("Please click Edit first");
    return;
  }

  if (!form.area) {
    alert("Select an Area first");
    return;
  }

  const confirmDelete = window.confirm(
    `Delete Area "${form.area}"?`
  );

  if (!confirmDelete) return;

  const updatedAreas = (form.areas || []).filter(
    (a) => a !== form.area
  );

  const updatedAreaData = {
    ...(form.areaData || {}),
  };

  delete updatedAreaData[form.area];

  const nextArea =
    updatedAreas.length > 0
      ? updatedAreas[0]
      : "";

  const nextAreaInfo =
    updatedAreaData[nextArea] || {};

  const updatedForm = {
    ...form,
    area: nextArea,
    areas: updatedAreas,
    areaData: updatedAreaData,

    date: nextAreaInfo.date || "",
    location: nextAreaInfo.location || "",
    stage: nextAreaInfo.stage || "",
    revision: nextAreaInfo.revision || "",
    dwgRef: nextAreaInfo.dwgRef || "",

    controlSubSystem:
      nextAreaInfo.controlSubSystem || "",

    noOfControlPanels:
      nextAreaInfo.noOfControlPanels || "",

    areaType:
      nextAreaInfo.areaType || "Indoor",

    rows: nextAreaInfo.rows || [],
  };

  setForm(updatedForm);

  setProjects((prev) =>
    prev.map((p) =>
      p.id === form.id ? updatedForm : p
    )
  );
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

  const updatedForm = {
  ...form,
  rows: updatedRows,

  areaData: {
    ...(form.areaData || {}),

    [form.area]: {
  date: form.date,
  location: form.location,
  stage: form.stage,
  revision: form.revision,
  dwgRef: form.dwgRef,

  controlSubSystem: form.controlSubSystem,
  noOfControlPanels: form.noOfControlPanels,
  areaType: form.areaType,
  rows: updatedRows,
},
  },
};

  setForm(updatedForm);

  const updatedProjects = projects.map(p =>
  p.id === form.id ? updatedForm : p
);

  setProjects(updatedProjects);

  
};
 const deleteRow = (index: number) => {
  const updatedRows = form.rows.filter((_, i) => i !== index);

  const updatedForm = {
    ...form,
    rows: updatedRows,

    areaData: {
      ...(form.areaData || {}),

      [form.area]: {
  date: form.date,
  location: form.location,
  stage: form.stage,
  revision: form.revision,
  dwgRef: form.dwgRef,

  controlSubSystem: form.controlSubSystem,
  noOfControlPanels: form.noOfControlPanels,
  areaType: form.areaType,
  rows: updatedRows,
},
    },
  };

  setForm(updatedForm);

  setProjects(prev =>
    prev.map(p =>
      p.id === form.id ? updatedForm : p
    )
  );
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
                    {isEditingProject ? (
  <input
    value={form.project}
    onChange={(e) =>
      handleChange("project", e.target.value)
    }
    style={styles.select}
    placeholder="Enter Project Name"
  />
) : (
  <select
    value={form.project}
    onChange={(e) => {
      const selected = projects.find(
        p => p.project === e.target.value
      );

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
)}

                    <button style={styles.iconBtn}>
                      <img src={Icons.search} width={14} />
                    </button>

                    <button onClick={handleAddProject} style={styles.iconBtn}>
                      <img src={Icons.add} width={14} />
                    </button>

                    <button
  onClick={() => {
    if (!isEditingProject) {
      alert("Please click Edit first");
      return;
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (confirmDelete) {
      deleteProject();
    }
  }}
  style={{
    ...styles.iconBtn,
    opacity: !isEditingProject ? 0.5 : 1,
    cursor: !isEditingProject ? "not-allowed" : "pointer",
  }}
>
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
                <option>0</option>
                <option>A</option>
                <option>B</option>
                <option>C</option>
                <option>D</option>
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
                    <select
  value={form.area}
  onChange={(e) => {

  const currentArea = form.area;

  const updatedAreaData = {
  ...(form.areaData || {}),

  [currentArea]: {
    date: form.date,
    location: form.location,
    stage: form.stage,
    revision: form.revision,
    dwgRef: form.dwgRef,

    controlSubSystem: form.controlSubSystem,
    noOfControlPanels: form.noOfControlPanels,
    areaType: form.areaType,
    rows: form.rows,
  },
};

  const selectedArea = e.target.value;

  const areaInfo =
    updatedAreaData[selectedArea];
    console.log(
  "AREA SWITCH",
  selectedArea,
  updatedAreaData
);

  setForm({
  ...form,

  area: selectedArea,

  areaData: updatedAreaData,

  date:
    areaInfo?.date || "",

  location:
    areaInfo?.location || "",

  stage:
    areaInfo?.stage || "",

  revision:
    areaInfo?.revision || "",

  dwgRef:
    areaInfo?.dwgRef || "",

  controlSubSystem:
    areaInfo?.controlSubSystem || "",

  noOfControlPanels:
    areaInfo?.noOfControlPanels || "",

  areaType:
    areaInfo?.areaType || "Indoor",

  rows:
    areaInfo?.rows || [],
});
}}
  style={styles.select}
  disabled={isAddingArea}
>
  <option value="">Select Area</option>

  {(form.areas || []).map((a, index) => (
    <option key={index} value={a}>
      {a}
    </option>
  ))}
</select>
                    <button
  onClick={handleAddArea}
  style={styles.iconBtn}
>
  <img src={Icons.add} width={14} />
</button>

<button
  onClick={handleDeleteArea}
  style={{
    ...styles.iconBtn,
    opacity: !isEditingProject ? 0.5 : 1,
    cursor: !isEditingProject
      ? "not-allowed"
      : "pointer",
  }}
>
  <img src={Icons.delete} width={14} />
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
    <div style={styles.rightField}>
  <label style={styles.rightLabel}>Area Type</label>

  <select
    value={form.areaType}
    onChange={(e) =>
      handleChange("areaType" as keyof FormType, e.target.value)
    }
    style={styles.rightInput}
  >
    <option value="Indoor">Indoor</option>
    <option value="Outdoor">Outdoor</option>
  </select>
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
  "No.",
  "Domain",
  "Control Group",
  "Elec. Circuit",
  "Fixture Ref. Code",
  "Fixture Qty",
  "Units",
  "Sys. Wattage",
  "Total Load (W)",
  "Control Type",
  "No. of Drivers",
  "Driver Wattage",
  "Area",
  ...(form.areaType === "Outdoor"
    ? ["On Timing"]
    : []),
  "Delete"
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
          <td style={styles.td}>{i + 1}</td>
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
          {form.areaType === "Outdoor" && (
  <td
    style={{
      ...styles.td,
      backgroundColor:
        row.OnTiming === "A"
          ? "#FBE2CF"
          : row.OnTiming === "B"
          ? "#B1DCE6"
          : row.OnTiming === "C"
          ? "#C4D3A1"
          : row.OnTiming === "D"
          ? "#B3A3C9"
          : "transparent",
    }}
  >
    <select
      value={row.OnTiming}
      onChange={(e) =>
        updateCell(i, "OnTiming", e.target.value)
      }
      style={styles.cellInput}
    >
      <option value="">Select</option>
      <option value="A">A</option>
      <option value="B">B</option>
      <option value="C">C</option>
      <option value="D">D</option>
    </select>
  </td>
)}
<td style={styles.td}>
  <button
    onClick={() => deleteRow(i)}
    style={{
      border: "none",
      background: "transparent",
      cursor: "pointer",
      fontSize: 16,
      color: "red"
    }}
  >
    ❌
  </button>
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