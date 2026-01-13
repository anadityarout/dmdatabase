// @ts-nocheck
import React, { useState, useRef, useEffect, useContext } from "react";
import { Icons } from "../../assets/constants/Icons";
import { Nomenclature } from "../../assets/constants/Nomenclature";
import { IconButton } from "../../assets/IconButton";
import { MyDocument } from "../../assets/MyDocument";
import { Context } from "../../Context";
import { DeleteItem, GetAllProjects, StartEditingItem } from "../../network/AwsDbUpdate";
import { getValueFromStorage, setValueInStorage, StorageKeys } from "../../storage/StorageUtils";
import { Dropdown } from "../FixtureDetails";
import { metadata } from "../FixturePage";
import { S3BaseUrl, UploadFiles } from "../../network/AwsUploader";

const DEFAULT_FIXTURE_VALUES = {
  // Mechanical
  "Shape": "CIRCULAR",
  "Dimensions": "600 mm L x 600 mm W ",
  "Recessing Depth": "69 mm H",
  "Mounting": "RECESSED IN CEILING",
  "Aiming": "Adjustable",
  "Weight (kg)": "",
  "Trim Color": "RAL",
  "Reflector Color": "TBD",
  "IP Rating": "54",
  "IK Rating": "IK 09",
  // Electrical
  "System Wattage": "80W",
  "Driver Type": "CONSTANT CURRENT",
  "Driver Tech": "INTEGRAL DRIVER",
  "Dimming Type": "DIMMABLE - DALI",
  "I/O Voltage Range": "PC1 220-240V / OUTPUT VOLTAGE AS REQUIRED",
  "Electrical Class": "III",
  "T Ambient": "35",
  "T Maximum": "45",
  "Max THD": "<10%",
  "System Power Factor": "0.9",
  // Optical
  "CCT": "4000K",
  "R9": "",
  "Optics": "NARROW BEAM (12°)",
  "UGR": "",
  "Min CRI": "<90",
  "Life Expectancy": "L70B10 |50,000H",
  "System Lumen": "7585 lm",
  "System Lumen/Watt": "1100 lm/w",
  "MacAdam Eclipse": "3",
  "Special Considerations": ""
};

const FormRow = ({ label, children, alignLeft, gridTemplateColumns, alignItems }) => (
    <div style={{ display: 'grid', gridTemplateColumns: gridTemplateColumns ? gridTemplateColumns : '40% 60%', alignItems: alignItems | 'center' }}>
        <label style={{ textAlign: alignLeft ? 'left' : 'right', paddingRight: alignLeft ? '0' : '1rem', fontWeight: '500' }}>{label}</label>
        <div style={{ display: "flex", flexDirection: "row" }}>{children}</div>
    </div>
);

export const getImageFileAsBinary = (file, callback) => {
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.src = reader.result;

    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      const MAX_SIZE = 1000;
      let { width, height } = img;

      if (width > height && width > MAX_SIZE) {
        height = Math.round(height * (MAX_SIZE / width));
        width = MAX_SIZE;
      } else if (height > MAX_SIZE) {
        width = Math.round(width * (MAX_SIZE / height));
        height = MAX_SIZE;
      }

      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);

      const compressedBase64 = canvas.toDataURL("image/jpeg", 0.8);

      fetch(compressedBase64)
        .then(res => res.blob())
        .then(blob => {
          const compressedFile = new File([blob], file.name.replace(/\.[^.]+$/, ".jpg"), {
            type: "image/jpeg",
          });

          callback({
            file: compressedFile,
            data: compressedBase64,
            name: compressedFile.name,
            state: 0,
          });
        });
    };
  };

  reader.readAsDataURL(file);
};

const ImageUploader  = ({
  label,
  handleImage,
  width,
  height,
  onBinary,
  binaryData,
  disabled,
  projectName,
  url,
  onDelete,
}) => {
  const [image, setImage] = React.useState(null);
  const [isFocused, setIsFocused] = React.useState(false);

  const handleFile = (file) => {
    if (disabled || !file?.type?.startsWith("image/")) return;

   getImageFileAsBinary(file, async ({ data, file: compressedFile }) => {
    setImage(data);

    const folder = projectName || "UnknownProject";  
    const uploadKey = `${folder}/${label}.jpg`;

    console.log("Uploading to S3:", uploadKey);
    const url = await UploadFiles(uploadKey, compressedFile);

    
    onBinary?.(label, data);
    handleImage?.(label, compressedFile, url);
});

            console.log("image: " + label)
            console.log("file: " + file.name)

  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files.length > 0)
      handleFile(e.dataTransfer.files[0]);
  };

  const handlePaste = (e) => {
    if (!isFocused) return;
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of items) {
      if (item.type.startsWith("image/")) {
        handleFile(item.getAsFile());
      }
    }
  };

  React.useEffect(() => {
    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, [isFocused]);

  return (
    <div
  onDrop={handleDrop}
  onDragOver={(e) => e.preventDefault()}
  onClick={() => setIsFocused(true)}
  onBlur={() => setIsFocused(false)}
  tabIndex={0}
  style={{
    position: "relative",
    border: isFocused ? "2px solid #007bff" : "1px solid #ccc",
    borderRadius: "0.5rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f3f3f3",
    width,
    height: height ?? "100%",
    cursor: disabled ? "not-allowed" : "pointer",
    overflow: "hidden",
    outline: "none",
  }}
>
  {(binaryData || image || url) && (
    <div
      onClick={(e) => {
        e.stopPropagation();
        onDelete?.(label);
        setImage(null);
      }}
      style={{
        position: "absolute",
        top: 4,
        right: 4,
        width: 18,
        height: 18,
        borderRadius: "50%",
        backgroundColor: "#fff",
        border: "1px solid #999",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 11,
        cursor: "pointer",
        zIndex: 10,
      }}
    >
      ❌
    </div>
  )}

  {(binaryData ?? image ?? url) ? (
   <img
  src={binaryData ?? image ?? S3BaseUrl + url}
  alt="uploaded"
  style={{
    maxWidth: "100%",
    maxHeight: "100%",
    width: "auto",
    height: "auto",
    objectFit: "contain",
  }}
/>

  ) : (
    <div style={{ fontSize: "0.9rem", color: "#555", textAlign: "center" }}>
      {label}
      <br />
      <span style={{ fontSize: "0.8rem", color: "#888" }}>
        Click + Paste / Drag Image
      </span>
    </div>
  )}
</div>

  );
};

const createProject = (metadata) => {
    if (metadata != null) {
        return JSON.parse(metadata);
    } else {
        return {
            projectName: "",
            projectDate: "",
            location: "",
            dwgRef: "",
            areas: {
                keys: [],
                values: {}
            }
        }
    }
};

const SmallDropdown = ({ selectedValue, values, onChange }) => {
    const [actualValues, setActualValues] = React.useState([]);

    useEffect(() => {
        if (selectedValue == null || selectedValue.length <= 0) {
            return;
        }

        setActualValues(values);
        onChange({ target: { value: selectedValue } })
    }, [selectedValue]);

    return (
        <select
            value={selectedValue}
            onChange={onChange}
            style={{ width: '100%' }} >
            <option value="" disabled hidden>
                -- Select an option --
            </option>
            {values.map(item => <option style={{ textAlignLast: "center" }} value={item}>{item}</option>)}
        </select>
    )
}

export default function LightFixtureForm() {
    const context = useContext(Context)
    const [key, setKey] = useState(0);
    const projects = React.useRef({});
    const [projectNames, setProjectNames] = React.useState([]);
    const [selectedProject, setSelectedProject] = useState("");
    const [selectedArea, setSelectedArea] = useState("");
    const [selectedFixture, setSelectedFixture] = useState("");
    const [formData, setFormData] = React.useState(createProject())
    const [saving, setSaving] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [size, setSize] = useState(0);
    const images = JSON.parse(getValueFromStorage(StorageKeys.images) ?? "{}");

    const fixtures = formData.areas?.values?.[selectedArea]?.fixtures?.keys ?? [];
    const [selectedFixtures, setSelectedFixtures] = useState<Record<string, boolean>>({});
    const [selectAll, setSelectAll] = useState(false);
    
    // 🔥 NEW: Add state to track source project for copying checkboxes
    const [sourceProjectForCheckboxes, setSourceProjectForCheckboxes] = useState("");

    const handleFixtureSelect = (fixtureRef: string) => {
      setSelectedFixtures(prev => ({
        ...prev,
        [fixtureRef]: !prev[fixtureRef]
      }));
    };

    const handleSelectAll = () => {
      const allFixtures = {};
      fixtures.forEach(fixture => {
        allFixtures[fixture] = !selectAll;
      });
      setSelectedFixtures(allFixtures);
      setSelectAll(!selectAll);
    };

    useEffect(() => {
      const savedSelections = getValueFromStorage(StorageKeys.selectedFixtures);
      if (savedSelections) {
        setSelectedFixtures(JSON.parse(savedSelections));
      }
    }, []);

    useEffect(() => {
      setValueInStorage(StorageKeys.selectedFixtures, JSON.stringify(selectedFixtures));
    }, [selectedFixtures]);

    React.useState(() => {
        GetAllProjects().then(fetchedProjects => {
            if (fetchedProjects.length == 0) {
                return;
            }

            const projectsObject = {};

            setValueInStorage(StorageKeys.busy, false);
            setValueInStorage(StorageKeys.modified, false)
            fetchedProjects.forEach(fetchedProject => {
                projectsObject[fetchedProject.id] = { ...fetchedProject, currentUser: fetchedProject.currentUser };
                if (fetchedProject.currentUser === getValueFromStorage(StorageKeys.userId)) {
                    setValueInStorage(StorageKeys.busy, true);
                    context.setEditing(true)
                }
            });

            const cachedMetadata = JSON.parse(getValueFromStorage(StorageKeys.project) ?? "{}");
            const selectedProject = fetchedProjects.find(item => item.currentUser === getValueFromStorage(StorageKeys.userId)) ?? fetchedProjects[0];
            const metadata = cachedMetadata.projectName === selectedProject.id ? JSON.stringify(cachedMetadata) : selectedProject.metadata;

            projects.current = { ...projectsObject, [fetchedProjects.id]: { ...projectsObject[selectedProject.id], metadata: metadata } };

            setProjectNames(fetchedProjects.map(projectDetail => { return projectDetail.id; }));
            onProjectSelected(selectedProject.id, JSON.parse(metadata));
            setFetching(false)
        });

        context.setSaveToCloud()
    }, []);

    const onProjectSelected = (id, metadata) => {
        const selectedAreaName = metadata.areas?.keys?.[0] ?? "";

        const cachedMetadata = JSON.parse(getValueFromStorage(StorageKeys.project) ?? "{}");
        metadata = cachedMetadata.projectName === id ? cachedMetadata : metadata;

        setFormData(metadata);
        setSelectedProject(id);
        setSelectedArea(selectedAreaName);
        setSelectedFixture(metadata.areas?.values[selectedAreaName]?.fixtures.keys[0] ?? "");

        setKey(key + 1)
    }

const handleFieldChange = (field, value) => {
    const fixture =
        formData.areas.values[selectedArea].fixtures.values[selectedFixture];

    fixture[field] = value;

    if (field === "imageLayout") {
        console.log("✅ SAVED imageLayout to fixture data:", value);
        console.log("Fixture data after save:", fixture);
    }

    if (field === "System Wattage" || field === "System Lumen") {
        const watt = parseFloat((fixture["System Wattage"] || "").replace(/[^0-9.]/g, ""));
        const lumen = parseFloat((fixture["System Lumen"] || "").replace(/[^0-9.]/g, ""));

        if (!isNaN(watt) && watt > 0 && !isNaN(lumen) && lumen > 0) {
            fixture["System Lumen/Watt"] = (lumen / watt).toFixed(2);
        } else {
            fixture["System Lumen/Watt"] = "";
        }
    }

    projects.current[selectedProject].metadata = JSON.stringify(formData);
    setFormData(prev => ({ ...prev, ...formData }));
    context.setCurrentState(projects.current[selectedProject]);
    setValueInStorage(StorageKeys.project, JSON.stringify(formData));
    setKey(k => k + 1);
};

    const handleProjectChange = (field, value) => {
    if (field === 'projectName') {
        formData.projectName = value;
        
        if (projects.current[selectedProject]) {
            projects.current[selectedProject].metadata = JSON.stringify(formData);
            setValueInStorage(StorageKeys.project, JSON.stringify(formData));
            context.setCurrentState(projects.current[selectedProject]);
        }
        
        setFormData(prev => ({ ...prev, ...formData }));
        setKey(key + 1);
        return;
    }
    
    formData[field] = value;
    
    if (projects.current[selectedProject]) {
        projects.current[selectedProject].metadata = JSON.stringify(formData);
        setValueInStorage(StorageKeys.project, JSON.stringify(formData));
        context.setCurrentState(projects.current[selectedProject]);
    }
    
    setFormData(prev => ({ ...prev, ...formData }));
    setKey(key + 1);
};

const renameArea = (oldName, newName) => {
    if (!newName || newName.trim() === "" || oldName === newName) return;

    newName = newName.trim();

    const index = formData.areas.keys.indexOf(oldName);
    if (index !== -1) formData.areas.keys[index] = newName;

    formData.areas.values[newName] = formData.areas.values[oldName];
    delete formData.areas.values[oldName];

    formData.areas.values[newName].fixtures.keys.forEach(fx => {
        formData.areas.values[newName].fixtures.values[fx]["Area"] = newName;
    });

    projects.current[selectedProject].metadata = JSON.stringify(formData);
    setFormData({ ...formData });
    setSelectedArea(newName);
    setValueInStorage(StorageKeys.project, JSON.stringify(formData));
    context.setCurrentState(projects.current[selectedProject]);
    setKey(k => k + 1);
};

const renameFixture = (oldRef, newRef) => {
  if (!newRef || newRef.trim() === "" || oldRef === newRef) return;

  newRef = newRef.trim();

  const fixtures = formData.areas.values[selectedArea].fixtures;

  if (fixtures.keys.includes(newRef)) {
    alert("A fixture with this reference already exists!");
    return;
  }

  const index = fixtures.keys.indexOf(oldRef);
  if (index !== -1) {
    fixtures.keys[index] = newRef;
  }

  fixtures.values[newRef] = fixtures.values[oldRef];
  delete fixtures.values[oldRef];

  fixtures.values[newRef]["Reference"] = newRef;

  projects.current[selectedProject].metadata = JSON.stringify(formData);
  setFormData({ ...formData });
  setSelectedFixture(newRef);
  setValueInStorage(StorageKeys.project, JSON.stringify(formData));
  context.setCurrentState(projects.current[selectedProject]);
  setKey(k => k + 1);
};

    const addArea = (areaName) => {
        formData.areas.keys.push(areaName);
        formData.areas.values[areaName] = {
            fixtures: {
                keys: [],
                values: {}
            }
        };

        projects.current[selectedProject].metadata = JSON.stringify(formData);
        setFormData(prev => ({ ...prev, ...formData }));

        setSelectedArea(areaName);
        setValueInStorage(StorageKeys.project, JSON.stringify(formData));
        context.setCurrentState(projects.current[selectedProject]);
    };

    const deleteArea = (area) => {
        formData.areas.keys = formData.areas.keys.filter(item => item !== area);
        delete formData.areas.values[area];

        projects.current[selectedProject].metadata = JSON.stringify(formData);
        setFormData(prev => ({ ...prev, ...formData }));

        setSelectedArea(formData.areas.keys[0] ?? "");
        setValueInStorage(StorageKeys.project, JSON.stringify(formData));
        context.setCurrentState(projects.current[selectedProject]);
    };

    // 🔥 MODIFIED: Update addFixture to copy checkbox marks from source project
    const addFixture = (fixture) => {
        formData.areas.values[selectedArea].fixtures.keys.push(fixture);

        const baseFixture = {
            "Application": Nomenclature.MountingLabels[fixture[0]],
            "Mounting": Nomenclature.MountingLabels[fixture[1]],
            "Fixture Name": Nomenclature.Application[fixture[0]] + " " + Nomenclature.MountingLabels[fixture[1]],
            "Area": selectedArea,
            "Reference": fixture,
            "imageLayout": "A",
            ...DEFAULT_FIXTURE_VALUES
        };

        // 🔥 NEW: Copy checkbox values from source project if exists
        if (sourceProjectForCheckboxes && projects.current[sourceProjectForCheckboxes]) {
            const sourceMetadata = JSON.parse(projects.current[sourceProjectForCheckboxes].metadata);
            
            // Find a fixture from source project to copy checkboxes from
            const sourceAreas = sourceMetadata.areas?.values || {};
            const firstSourceArea = Object.keys(sourceAreas)[0];
            
            if (firstSourceArea) {
                const sourceFixtures = sourceAreas[firstSourceArea]?.fixtures?.values || {};
                const firstSourceFixture = Object.keys(sourceFixtures)[0];
                
                if (firstSourceFixture) {
                    const sourceFixtureData = sourceFixtures[firstSourceFixture];
                    
                    // Copy all checkbox fields (fields ending with "-check")
                    Object.keys(sourceFixtureData).forEach(key => {
                        if (key.endsWith("-check") && sourceFixtureData[key] === true) {
                            baseFixture[key] = true;
                        }
                    });
                }
            }
        }

        formData.areas.values[selectedArea].fixtures.values[fixture] = baseFixture;

        // Update storage + UI
        projects.current[selectedProject].metadata = JSON.stringify(formData);
        setFormData(prev => ({ ...prev, ...formData }));
        setSelectedFixture(fixture);
        setValueInStorage(StorageKeys.project, JSON.stringify(formData));
        context.setCurrentState(projects.current[selectedProject]);
    };

    const deleteFixture = (fixture) => {
        formData.areas.values[selectedArea].fixtures.keys = formData.areas.values[selectedArea].fixtures.keys.filter(item => item !== fixture);
        delete formData.areas.values[selectedArea][fixture];

        projects.current[selectedProject].metadata = JSON.stringify(formData);
        setFormData(prev => ({ ...prev, ...formData }));
        setValueInStorage(StorageKeys.project, JSON.stringify(formData));
        context.setCurrentState(projects.current[selectedProject]);
    };

    const handleImage = (key, imageFile, url) => {
        formData.areas.values[selectedArea].fixtures.values[selectedFixture][key] = url;
    };
    
    const onBinary = (key, image) => {
        const images = JSON.parse(getValueFromStorage(StorageKeys.images, "{}"));
        const areaImages = images[selectedArea] ?? {};
        const fixtureImages = areaImages[selectedFixture] ?? {};

        fixtureImages[key] = image;
        areaImages[selectedFixture] = fixtureImages;
        images[selectedArea] = areaImages;

        console.log("current: " + size);

        setValueInStorage(StorageKeys.images, JSON.stringify(images));

        setSize(JSON.stringify(images).length);
        console.log("new: " + (JSON.stringify(images).length / (1024 * 1024)));
    };
    
    const deleteImage = (imageKey) => {
        delete formData
        .areas.values[selectedArea]
        .fixtures.values[selectedFixture][imageKey];

        const allImages = JSON.parse(getValueFromStorage(StorageKeys.images, "{}"));

        if (allImages[selectedArea]?.[selectedFixture]) {
        delete allImages[selectedArea][selectedFixture][imageKey];
        }

        setValueInStorage(StorageKeys.images, JSON.stringify(allImages));

        projects.current[selectedProject].metadata = JSON.stringify(formData);
        setFormData({ ...formData });
        context.setCurrentState(projects.current[selectedProject]);
    };

    const addProject = (projectName) => {
        console.log("🟢 addProject called with:", projectName);
        
        const projectDetails = {
            projectName: projectName,
            projectDate: new Date().toISOString().split("T")[0],
            location: "",
            dwgRef: "",
            areas: {
                keys: [],
                values: {}
            }
        };
        
        console.log("📝 Project details:", projectDetails);

        StartEditingItem(projectName, projectDetails, 0, "create")
            .then(item => {
                console.log("🎉 Project created:", item);
                
                item.currentUser = getValueFromStorage(StorageKeys.userId);
                projects.current[item.id] = item;

                setProjectNames(prev => [...prev, item.id]);
                onProjectSelected(item.id, projectDetails);
                setValueInStorage(StorageKeys.project, JSON.stringify(projectDetails));
                context.setEditing(true);
                setValueInStorage(StorageKeys.busy, "true");
                context.setCurrentState(projects.current[projectName]);
                setKey(key + 1);
            })
            .catch(error => {
                console.error("🔥 Error creating project:", error);
                alert("Error: " + error.message);
            });
    }

    const deleteProject = (projectName) => {
        DeleteItem(projectName).then(item => {

            projects.current[projectName] = null;
            delete projects.current[projectName];

            const currentProject = projects.current[Object.keys(projects.current)[0]]

            setValueInStorage(StorageKeys.project, null);
            setValueInStorage(StorageKeys.busy, false);
            context.setEditing(false)
            if (currentProject == null) {
                setProjectNames([]);
                setSelectedArea("");
                setSelectedFixture("");
                setSelectedProject("");
            } else {
                setProjectNames(prev => prev.filter(item => item !== projectName));
                onProjectSelected(currentProject.id, JSON.parse(currentProject.metadata));
            }
        })
    }

    const onEditProject = () => {
        setSaving(true)
        StartEditingItem(selectedProject, JSON.parse(projects.current[selectedProject].metadata), projects.current[selectedProject].version, "edit")
            .then(item => {
                item.currentUser = getValueFromStorage(StorageKeys.userId);
                projects.current[item.id] = item;

                onProjectSelected(item.id, JSON.parse(item.metadata));
                context.setEditing(true);
                setValueInStorage(StorageKeys.busy, true);
                setValueInStorage(StorageKeys.modified, true)
                context.setCurrentState(projects.current[selectedProject])
                setValueInStorage(StorageKeys.project, item.metadata);
                setKey(key + 1);
                setSaving(false)
            });
    };

    const onSaveToCloud = () => {
        setSaving(true);
        StartEditingItem(selectedProject, formData, projects.current[selectedProject].version, "done")
            .then(item => {
                projects.current[item.id] = item;

                onProjectSelected(item.id, JSON.parse(item.metadata));
                setValueInStorage(StorageKeys.project, null);
                context.setEditing(false);
                setValueInStorage(StorageKeys.busy, false);
                context.setCurrentState(null)
                setKey(key + 1);
                setSaving(false)
            });
    }

    // 🔥 NEW: Function to copy checkboxes to ALL fixtures in current project
    const copyCheckboxesToAllFixtures = () => {
        if (!sourceProjectForCheckboxes || !projects.current[sourceProjectForCheckboxes]) {
            alert("Please select a source project first by clicking 'Copy Thick' button");
            return;
        }
        
        const sourceMetadata = JSON.parse(projects.current[sourceProjectForCheckboxes].metadata);
        const sourceAreas = sourceMetadata.areas?.values || {};
        const firstSourceArea = Object.keys(sourceAreas)[0];
        
        if (!firstSourceArea) {
            alert("Source project has no areas/fixtures");
            return;
        }
        
        const sourceFixtures = sourceAreas[firstSourceArea]?.fixtures?.values || {};
        const firstSourceFixture = Object.keys(sourceFixtures)[0];
        
        if (!firstSourceFixture) {
            alert("Source project has no fixtures");
            return;
        }
        
        const sourceFixtureData = sourceFixtures[firstSourceFixture];
        
        // Get all checkbox keys from source fixture
        const checkboxKeys = Object.keys(sourceFixtureData).filter(key => key.endsWith("-check"));
        
        if (checkboxKeys.length === 0) {
            alert("Source fixture has no checkbox marks to copy");
            return;
        }
        
        // Apply to all fixtures in current project
        Object.keys(formData.areas.values).forEach(areaName => {
            const fixtures = formData.areas.values[areaName].fixtures.values;
            
            Object.keys(fixtures).forEach(fixtureRef => {
                checkboxKeys.forEach(checkKey => {
                    if (sourceFixtureData[checkKey] === true) {
                        fixtures[fixtureRef][checkKey] = true;
                    }
                });
            });
        });
        
        // Save changes
        projects.current[selectedProject].metadata = JSON.stringify(formData);
        setFormData({ ...formData });
        setValueInStorage(StorageKeys.project, JSON.stringify(formData));
        context.setCurrentState(projects.current[selectedProject]);
        setKey(k => k + 1);
        
        alert(`Copied ${checkboxKeys.length} checkbox marks to all fixtures in current project`);
    };

    const isEditing = getValueFromStorage(StorageKeys.busy) === "true";
    const canSave = projects.current[selectedProject]?.currentUser === getValueFromStorage(StorageKeys.userId);
    const isUnassigned = projects.current[selectedProject]?.currentUser === "none"
    const canEdit = isUnassigned || isEditing && canSave;
    const canAddFixture = (formData.areas?.keys?.length ?? 0) > 0 && canSave;

    const currentImageLayout = formData.areas?.values?.[selectedArea]?.fixtures.values?.[selectedFixture]?.["imageLayout"] || "A";

    return (
        <fieldset disabled={saving} style={{ border: "none", padding: 0 }}>
            <div style={{ backgroundColor: '#FFE0B2' }}>
                {/* Top Generic Inputs */}
                <div style={{ display: "grid", gridTemplateColumns: "30% 10% 20% 20% 20%", border: '1px solid #333', borderRadius: '0.5rem', padding: "0.4rem" }}>
                    <FormRow gridTemplateColumns={"auto 1fr"} alignLeft label="Project">
                        <div style={{ display: "flex", gap: "8px", width: "100%" }}>
                            <Dropdown
                                alignItems="end"
                                delete={canSave && deleteProject}
                                setValue={addProject}
                                onSelect={(name) => {
                                    const match = Object.entries(projects.current).find(([id, project]) => {
                                        const meta = JSON.parse(project.metadata);
                                        return meta.projectName === name;
                                    });

                                    if (!match) return;

                                    const [projectId, project] = match;

                                    setSelectedProject(projectId);
                                    onProjectSelected(projectId, JSON.parse(project.metadata));
                                }}
                                data={formData.projectName}
                                showAdd={getValueFromStorage(StorageKeys.busy) !== "true"}
                                values={projectNames.map(id => projects.current[id]?.metadata ? JSON.parse(projects.current[id].metadata).projectName : id)}
                                onEdit={canEdit ? onEditProject : null}
                                onSave={canSave === true ? onSaveToCloud : null}
                                handleChange={(e) => {
                                    const selectedDisplayName = e.target.value;
                                    const projectEntry = Object.entries(projects.current).find(
                                        ([id, project]) => {
                                            const metadata = JSON.parse(project.metadata);
                                            return metadata.projectName === selectedDisplayName;
                                        }
                                    );
                                    
                                    if (projectEntry) {
                                        const [projectId, project] = projectEntry;
                                        onProjectSelected(projectId, JSON.parse(project.metadata));
                                    }
                                }}
                            />
                            
                            {/* 🔥 NEW: Copy Checkboxes Button */}
                            {canEdit && (
                                <button
                                    onClick={() => setSourceProjectForCheckboxes(selectedProject)}
                                    style={{
                                        padding: "4px 8px",
                                        backgroundColor: sourceProjectForCheckboxes === selectedProject ? "#FF9800" : "#4CAF50",
                                        color: "white",
                                        border: "none",
                                        borderRadius: "4px",
                                        cursor: "pointer",
                                        fontSize: "10px",
                                        minWidth: "50px",
                                    }}
                                    title="Use this project's checkbox marks as template for new fixtures"
                                >
                                    {sourceProjectForCheckboxes === selectedProject ? "✅ Template" : "📋 Copy Thick box"}
                                </button>
                            )}
                        </div>
                    </FormRow>
                    <FormRow label="Date"><input disabled={canEdit === false} type="date" value={formData.projectDate} onChange={(e) => handleProjectChange('projectDate', e.target.value)} style={{ width: '100%' }} /></FormRow>
                    <FormRow label="Revision">
                        <select
                            disabled={canEdit === false}
                            value={formData.revision || ""}
                            onChange={(e) => handleProjectChange("revision", e.target.value)}
                            style={{ width: "100%" }}
                        >
                            <option value="">Select Revision</option>
                            <option value="0">0</option>
                            <option value="A">A</option>
                            <option value="B">B</option>
                            <option value="C">C</option>
                            <option value="D">D</option>
                            {formData.revision &&
                            formData.revision !== "0" &&
                            formData.revision !== "A" &&
                            formData.revision !== "B" &&
                            formData.revision !== "C" &&
                            formData.revision !== "D" &&
                            formData.revision !== "Custom" && (
                                <option value={formData.revision}>{formData.revision}</option>
                            )}
                            <option value="Custom">Custom</option>
                        </select>
                    </FormRow>

                    {formData.revision === "Custom" && (
                        <FormRow label="Custom Revision">
                            <input
                                type="text"
                                placeholder="Enter custom revision"
                                defaultValue=""
                                onBlur={(e) => {
                                    const v = e.target.value.trim();
                                    if (v) {
                                        handleProjectChange("revision", v);
                                    } else {
                                        handleProjectChange("revision", "");
                                    }
                                }}
                                onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
                                style={{ width: "100%" }}
                            />
                        </FormRow>
                    )}

                    <FormRow label="Location"><input disabled={canEdit === false} type="text" value={formData.location} onChange={(e) => handleProjectChange('location', e.target.value)} style={{ width: '100%' }} /></FormRow>
                    <FormRow label="DWG Ref"><input disabled={canEdit === false} type="text" value={formData.dwgRef} onChange={(e) => handleProjectChange('dwgRef', e.target.value)} style={{ width: '100%' }} /></FormRow>
                    <FormRow label="Area">
                        <div style={{ display: "flex", gap: "6px", width: "100%" }}>
                            <Dropdown
                                isDisabled={canEdit === false}
                                delete={canEdit && deleteArea}
                                setValue={(name) => addArea(name)}
                                onSelect={(name) => {
                                    setSelectedArea(name);
                                    setSelectedFixture(
                                    formData.areas.values[name]?.fixtures.keys[0] ?? ""
                                    );
                                }}
                                data={selectedArea}
                                showAdd={true}
                                values={formData.areas?.keys ?? []}
                            />
                            <button
                                style={{
                                    padding: "4px 6px",
                                    cursor: "pointer",
                                    border: "1px solid #aaa",
                                    borderRadius: "4px",
                                }}
                                onClick={() => {
                                    const newName = prompt("Enter new Area name:", selectedArea);
                                    if (newName && newName.trim() !== "" && newName !== selectedArea) {
                                    renameArea(selectedArea, newName.trim());
                                    }
                                }}
                            >
                                ✏️
                            </button>
                        </div>
                    </FormRow>
                    <FormRow label="Project Name" ><input type="text" value={formData.projectName} onChange={(e) => handleProjectChange('projectName', e.target.value)} style={{ width: '100%' }} /></FormRow>
                    <FormRow label="Stage">
                        <select
                            disabled={canEdit === false}
                            value={formData.stage || ""}
                            onChange={(e) => handleProjectChange("stage", e.target.value)}
                            style={{ width: "100%" }}
                        >
                            <option value="">Select Stage</option>
                            <option value="S1">S1</option>
                            <option value="S2">S2</option>
                            <option value="S3">S3</option>
                            <option value="S4">S4</option>
                            {formData.stage &&
                            formData.stage !== "S1" &&
                            formData.stage !== "S2" &&
                            formData.stage !== "S3" &&
                            formData.stage !== "S4" &&
                            formData.stage !== "Custom" && (
                                <option value={formData.stage}>{formData.stage}</option>
                            )}
                            <option value="Custom">Custom</option>
                        </select>
                    </FormRow>

                    {formData.stage === "Custom" && (
                        <FormRow label="Custom Stage">
                            <input
                                type="text"
                                placeholder="Enter custom stage"
                                defaultValue=""
                                onBlur={(e) => {
                                    const v = e.target.value.trim();
                                    if (v) {
                                        handleProjectChange("stage", v);
                                    } else {
                                        handleProjectChange("stage", "");
                                    }
                                }}
                                onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
                                style={{ width: "100%" }}
                            />
                        </FormRow>
                    )}
                </div>

                <div style={{ backgroundColor: '#FFE0B2', display: 'grid', gridTemplateColumns: '50% 50%' }}>
                    {/* Left Panel */}
                    <fieldset disabled={canEdit === false || selectedFixture.length === 0} style={{ border: 'none', padding: 0, margin: 0 }}>
                        <div style={{ border: '1px solid #333', borderRadius: '0.5rem', padding: "1rem" }}>
                            <FormRow label="Design Intent"><input value={formData.areas?.values?.[selectedArea]?.fixtures.values?.[selectedFixture]?.["Design Intent"] ?? ""} type="text" style={{ width: '100%' }} onChange={(e) => handleFieldChange('Design Intent', e.target.value)} /></FormRow>
                            <FormRow label="For"><input value={formData.areas?.values?.[selectedArea]?.fixtures.values?.[selectedFixture]?.["For"] ?? ""} type="text" style={{ width: '100%' }} onChange={(e) => handleFieldChange('For', e.target.value)} /></FormRow>

                            <div
                                contentEditable={canEdit}
                                suppressContentEditableWarning
                                onBlur={(e) =>
                                    handleFieldChange(
                                    "LIGHT FIXTURE DESIGN PARAMETERS TITLE",
                                    e.currentTarget.textContent?.trim()
                                    )
                                }
                                style={{
                                    fontSize: "0.85rem",
                                    marginBottom: "1rem",
                                    marginTop: "1rem",
                                    outline: "none",
                                    cursor: canEdit ? "text" : "not-allowed",
                                    opacity: canEdit ? 1 : 0.6,
                                    fontWeight: 600,
                                }}
                            >
                                {formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.[
                                "LIGHT FIXTURE DESIGN PARAMETERS TITLE"
                                ] || "LIGHT FIXTURE DESIGN PARAMETERS"}
                            </div>

                            <FormRow label={<strong>Mechanical</strong>}><div /></FormRow>
                            <FormRow label="Shape">
                                {(() => {
                                const shape =
                                    formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Shape"] ?? "";

                                const savedShapes = JSON.parse(localStorage.getItem("customShapes") || "[]");

                                const options = [
                                    ...new Set([
                                    ...Object.keys(Nomenclature.Shape),
                                    ...savedShapes,
                                    shape &&
                                    !Object.keys(Nomenclature.Shape).includes(shape) &&
                                    !savedShapes.includes(shape)
                                        ? shape
                                        : null,
                                    ].filter(Boolean)),
                                ];

                                const isCustom = shape === "Custom";

                                if (isCustom) {
                                    return (
                                    <>
                                        <input
                                        type="text"
                                        placeholder="Enter custom Shape"
                                        defaultValue=""
                                        onBlur={(e) => {
                                            const newValue = e.target.value.trim();
                                            if (newValue) {
                                            handleFieldChange("Shape", newValue);

                                            const existing = JSON.parse(localStorage.getItem("customShapes") || "[]");
                                            if (!existing.includes(newValue)) {
                                                localStorage.setItem("customShapes", JSON.stringify([...existing, newValue]));
                                            }
                                            } else {
                                            handleFieldChange("Shape", "");
                                            }
                                        }}
                                        onKeyDown={(e) => e.key === "Enter" && e.target.blur()}
                                        style={{
                                            flex: 1,
                                            padding: "4px 8px",
                                            border: "1px solid #ccc",
                                            borderRadius: "6px",
                                        }}
                                        autoFocus
                                        />

                                        <input
                                        type="checkbox"
                                        checked={
                                            formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Shape-check"] === true
                                        }
                                        onChange={(e) => handleFieldChange("Shape-check", e.target.checked)}
                                        title="parameters highlighted thus must be fulfilled while quoting equivalents"
                                        style={{ marginLeft: "8px" }}
                                        />
                                    </>
                                    );
                                }

                                return (
                                    <>
                                    <SmallDropdown
                                        onChange={(e) => handleFieldChange("Shape", e.target.value)}
                                        selectedValue={shape}
                                        values={[...options, "Custom"]}
                                    />

                                    <input
                                        type="checkbox"
                                        checked={
                                        formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Shape-check"] === true
                                        }
                                        onChange={(e) => handleFieldChange("Shape-check", e.target.checked)}
                                        title="parameters highlighted thus must be fulfilled while quoting equivalents"
                                        style={{ marginLeft: "8px" }}
                                    />
                                    </>
                                );
                                })()}
                            </FormRow>

                            <FormRow label="Dimensions | Recessing Depth" >
                                <input type="text" value={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Dimensions"] ?? ""} onChange={(e) => handleFieldChange('Dimensions', e.target.value)} style={{ width: '100%' }} />
                                <input type="text" value={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Recessing Depth"] ?? ""} onChange={(e) => handleFieldChange('Recessing Depth', e.target.value)} style={{ width: '100%' }} />
                                <input type="checkbox" checked={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Dimensions | Recessing Depth-check"] === true} onChange={(e) => handleFieldChange('Dimensions | Recessing Depth-check', e.target.checked)} title="parameters highlighted thus must be fulfilled while quoting equivalents" />
                            </FormRow>

                            <FormRow label="Mounting | Aiming">
                                <input
                                    type="text"
                                    value={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Mounting"] ?? ""}
                                    onChange={(e) => handleFieldChange("Mounting", e.target.value)}
                                    style={{ width: "100%", marginBottom: "4px" }}
                                />
                                <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
                                    {(() => {
                                    const aiming =
                                        formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Aiming"] ?? "";

                                    const savedAiming = JSON.parse(localStorage.getItem("customAiming") || "[]");

                                    const options = [
                                        ...new Set([
                                        ...Nomenclature.AimingLabels,
                                        ...savedAiming,
                                        aiming && !Nomenclature.AimingLabels.includes(aiming) ? aiming : null,
                                        ].filter(Boolean)),
                                    ];

                                    const isCustom = aiming === "Custom";

                                    if (isCustom) {
                                        return (
                                        <input
                                            type="text"
                                            placeholder="Enter custom Aiming"
                                            onBlur={(e) => {
                                            const newValue = e.target.value.trim();
                                            if (newValue) {
                                                handleFieldChange("Aiming", newValue);
                                                const existing = JSON.parse(localStorage.getItem("customAiming") || "[]");
                                                if (!existing.includes(newValue)) {
                                                localStorage.setItem("customAiming", JSON.stringify([...existing, newValue]));
                                                }
                                            } else {
                                                handleFieldChange("Aiming", "");
                                            }
                                            }}
                                            onKeyDown={(e) => e.key === "Enter" && e.target.blur()}
                                            style={{ padding: "4px", width: "100%", marginBottom: "4px" }}
                                            autoFocus
                                        />
                                        );
                                    }

                                    return (
                                        <select
                                        value={aiming}
                                        onChange={(e) => handleFieldChange("Aiming", e.target.value)}
                                        style={{ padding: "4px", width: "100%", marginBottom: "4px" }}
                                        >
                                        <option value="">Select...</option>
                                        {options.map((opt, i) => (
                                            <option key={i} value={opt}>
                                            {opt}
                                            </option>
                                        ))}
                                        <option value="Custom">Custom</option>
                                        </select>
                                    );
                                    })()}
                                </div>
                                <input
                                    type="checkbox"
                                    checked={
                                    formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.[
                                        "Mounting | Aiming-check"
                                    ] === true
                                    }
                                    onChange={(e) => handleFieldChange("Mounting | Aiming-check", e.target.checked)}
                                    title="parameters highlighted thus must be fulfilled while quoting equivalents"
                                />
                            </FormRow>

                            <FormRow label="Weight (kg)">
                                <input value={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Weight (kg)"] ?? ""} type="text" onChange={(e) => handleFieldChange('Weight (kg)', e.target.value)} style={{ width: '100%' }} />
                                <input type="checkbox" checked={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Weight (kg)-check"] === true} onChange={(e) => handleFieldChange('Weight (kg)-check', e.target.checked)} title="parameters highlighted thus must be fulfilled while quoting equivalents" />
                            </FormRow>
                            <FormRow label="Trim Color | Reflector Color">
                                <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
                                    {(() => {
                                    const trimColor =
                                        formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Trim Color"] ?? "";

                                    const colorOptions = [
                                        ...Object.keys(Nomenclature.Color),
                                        ...(trimColor && !Object.keys(Nomenclature.Color).includes(trimColor)
                                        ? [trimColor]
                                        : []),
                                    ];

                                    const isCustom = trimColor === "Custom";

                                    if (isCustom) {
                                        return (
                                        <input
                                            type="text"
                                            placeholder="Enter custom Trim Color"
                                            onBlur={(e) => {
                                            const newValue = e.target.value.trim();

                                            if (newValue) {
                                                handleFieldChange("Trim Color", newValue);

                                                const saved = JSON.parse(localStorage.getItem("customTrimColors") || "[]");
                                                if (!saved.includes(newValue)) {
                                                localStorage.setItem("customTrimColors", JSON.stringify([...saved, newValue]));
                                                }
                                            } else {
                                                handleFieldChange("Trim Color", "");
                                            }
                                            }}
                                            onKeyDown={(e) => {
                                            if (e.key === "Enter") e.target.blur();
                                            }}
                                            style={{ padding: "4px", width: "100%", marginBottom: "4px" }}
                                            autoFocus
                                        />
                                        );
                                    }

                                    const saved = JSON.parse(localStorage.getItem("customTrimColors") || "[]");
                                    const mergedOptions = [...new Set([...colorOptions, ...saved])];

                                    return (
                                        <select
                                        value={trimColor}
                                        onChange={(e) => handleFieldChange("Trim Color", e.target.value)}
                                        style={{ padding: "4px", width: "100%", marginBottom: "4px" }}
                                        >
                                        <option value="">Select...</option>
                                        {mergedOptions.map((color, i) => (
                                            <option key={i} value={color}>
                                            {color}
                                            </option>
                                        ))}
                                        <option value="Custom">Custom</option>
                                        </select>
                                    );
                                    })()}
                                </div>
                                <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
                                    {(() => {
                                    const reflectorColor =
                                        formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Reflector Color"] ?? "";

                                    const colorOptions = [
                                        ...Object.keys(Nomenclature.Color),
                                        ...(reflectorColor && !Object.keys(Nomenclature.Color).includes(reflectorColor)
                                        ? [reflectorColor]
                                        : []),
                                    ];

                                    const isCustom = reflectorColor === "Custom";

                                    if (isCustom) {
                                        return (
                                        <input
                                            type="text"
                                            placeholder="Enter custom Reflector Color"
                                            onBlur={(e) => {
                                            const newValue = e.target.value.trim();

                                            if (newValue) {
                                                handleFieldChange("Reflector Color", newValue);

                                                const saved = JSON.parse(localStorage.getItem("customReflectorColors") || "[]");
                                                if (!saved.includes(newValue)) {
                                                localStorage.setItem("customReflectorColors", JSON.stringify([...saved, newValue]));
                                                }
                                            } else {
                                                handleFieldChange("Reflector Color", "");
                                            }
                                            }}
                                            onKeyDown={(e) => {
                                            if (e.key === "Enter") e.target.blur();
                                            }}
                                            style={{ padding: "4px", width: "100%", marginBottom: "4px" }}
                                            autoFocus
                                        />
                                        );
                                    }

                                    const saved = JSON.parse(localStorage.getItem("customReflectorColors") || "[]");
                                    const mergedOptions = [...new Set([...colorOptions, ...saved])];

                                    return (
                                        <select
                                        value={reflectorColor}
                                        onChange={(e) => handleFieldChange("Reflector Color", e.target.value)}
                                        style={{ padding: "4px", width: "100%", marginBottom: "4px" }}
                                        >
                                        <option value="">Select...</option>
                                        {mergedOptions.map((color, i) => (
                                            <option key={i} value={color}>
                                            {color}
                                            </option>
                                        ))}
                                        <option value="Custom">Custom</option>
                                        </select>
                                    );
                                    })()}
                                </div>
                                <input
                                    type="checkbox"
                                    checked={
                                    formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.[
                                        "Trim Color | Reflector Color-check"
                                    ] === true
                                    }
                                    onChange={(e) =>
                                    handleFieldChange("Trim Color | Reflector Color-check", e.target.checked)
                                    }
                                    title="parameters highlighted thus must be fulfilled while quoting equivalents"
                                />
                            </FormRow>

                            <FormRow label="IP Rating | IK Rating">
                                <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
                                    {(() => {
                                    const ipRating =
                                        formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["IP Rating"] ?? "";

                                    const savedIp = JSON.parse(localStorage.getItem("customIpRatings") || "[]");

                                    const options = [
                                        ...new Set([
                                        ...Object.keys(Nomenclature.IpRating),
                                        ...savedIp,
                                        ipRating && !Object.keys(Nomenclature.IpRating).includes(ipRating) ? ipRating : null,
                                        ].filter(Boolean)),
                                    ];

                                    const isCustom = ipRating === "Custom";

                                    if (isCustom) {
                                        return (
                                        <input
                                            type="text"
                                            placeholder="Enter custom IP Rating"
                                            onBlur={(e) => {
                                            const newValue = e.target.value.trim();
                                            if (newValue) {
                                                handleFieldChange("IP Rating", newValue);
                                                const existing = JSON.parse(localStorage.getItem("customIpRatings") || "[]");
                                                if (!existing.includes(newValue)) {
                                                localStorage.setItem("customIpRatings", JSON.stringify([...existing, newValue]));
                                                }
                                            } else {
                                                handleFieldChange("IP Rating", "");
                                            }
                                            }}
                                            onKeyDown={(e) => e.key === "Enter" && e.target.blur()}
                                            style={{ padding: "4px", width: "100%", marginBottom: "4px" }}
                                            autoFocus
                                        />
                                        );
                                    }

                                    return (
                                        <select
                                        value={ipRating}
                                        onChange={(e) => handleFieldChange("IP Rating", e.target.value)}
                                        style={{ padding: "4px", width: "100%", marginBottom: "4px" }}
                                        >
                                        <option value="">Select...</option>
                                        {options.map((opt, i) => (
                                            <option key={i} value={opt}>
                                            {opt}
                                            </option>
                                        ))}
                                        <option value="Custom">Custom</option>
                                        </select>
                                    );
                                    })()}
                                </div>
                                <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
                                    {(() => {
                                    const ikRating =
                                        formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["IK Rating"] ?? "";

                                    const savedIk = JSON.parse(localStorage.getItem("customIkRatings") || "[]");

                                    const options = [
                                        ...new Set([
                                        ...Object.keys(Nomenclature.IkRating),
                                        ...savedIk,
                                        ikRating && !Object.keys(Nomenclature.IkRating).includes(ikRating) ? ikRating : null,
                                        ].filter(Boolean)),
                                    ];

                                    const isCustom = ikRating === "Custom";

                                    if (isCustom) {
                                        return (
                                        <input
                                            type="text"
                                            placeholder="Enter custom IK Rating"
                                            onBlur={(e) => {
                                            const newValue = e.target.value.trim();
                                            if (newValue) {
                                                handleFieldChange("IK Rating", newValue);
                                                const existing = JSON.parse(localStorage.getItem("customIkRatings") || "[]");
                                                if (!existing.includes(newValue)) {
                                                localStorage.setItem("customIkRatings", JSON.stringify([...existing, newValue]));
                                                }
                                            } else {
                                                handleFieldChange("IK Rating", "");
                                            }
                                            }}
                                            onKeyDown={(e) => e.key === "Enter" && e.target.blur()}
                                            style={{ padding: "4px", width: "100%", marginBottom: "4px" }}
                                            autoFocus
                                        />
                                        );
                                    }

                                    return (
                                        <select
                                        value={ikRating}
                                        onChange={(e) => handleFieldChange("IK Rating", e.target.value)}
                                        style={{ padding: "4px", width: "100%", marginBottom: "4px" }}
                                        >
                                        <option value="">Select...</option>
                                        {options.map((opt, i) => (
                                            <option key={i} value={opt}>
                                            {opt}
                                            </option>
                                        ))}
                                        <option value="Custom">Custom</option>
                                        </select>
                                    );
                                    })()}
                                </div>
                                <input
                                    type="checkbox"
                                    checked={
                                    formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.[
                                        "IP Rating | IK Rating-check"
                                    ] === true
                                    }
                                    onChange={(e) =>
                                    handleFieldChange("IP Rating | IK Rating-check", e.target.checked)
                                    }
                                    title="parameters highlighted thus must be fulfilled while quoting equivalents"
                                />
                            </FormRow>

                            <FormRow label={<strong>Electrical</strong>}><div /></FormRow>
                            <FormRow label="System Wattage">
                                <input value={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["System Wattage"] ?? ""} type="text" onChange={(e) => handleFieldChange('System Wattage', e.target.value)} style={{ width: '100%' }} />
                                <input type="checkbox" checked={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["System Wattage-check"] === true} onChange={(e) => handleFieldChange('System Wattage-check', e.target.checked)} title="parameters highlighted thus must be fulfilled while quoting equivalents" />
                            </FormRow>
                            <FormRow label="Driver Type | Driver Tech">
                                <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
                                    {(() => {
                                    const driverType =
                                        formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Driver Type"] ?? "";

                                    const savedDriverTypes = JSON.parse(localStorage.getItem("customDriverTypes") || "[]");

                                    const options = [
                                        ...new Set([
                                        ...Object.keys(Nomenclature.DriverType),
                                        ...savedDriverTypes,
                                        driverType && !Object.keys(Nomenclature.DriverType).includes(driverType)
                                            ? driverType
                                            : null,
                                        ].filter(Boolean)),
                                    ];

                                    const isCustom = driverType === "Custom";

                                    if (isCustom) {
                                        return (
                                        <input
                                            type="text"
                                            placeholder="Enter custom Driver Type"
                                            onBlur={(e) => {
                                            const newValue = e.target.value.trim();
                                            if (newValue) {
                                                handleFieldChange("Driver Type", newValue);
                                                const existing = JSON.parse(localStorage.getItem("customDriverTypes") || "[]");
                                                if (!existing.includes(newValue)) {
                                                localStorage.setItem(
                                                "customDriverTypes",
                                                JSON.stringify([...existing, newValue])
                                                );
                                                }
                                            } else {
                                                handleFieldChange("Driver Type", "");
                                            }
                                            }}
                                            onKeyDown={(e) => e.key === "Enter" && e.target.blur()}
                                            style={{ padding: "4px", width: "100%", marginBottom: "4px" }}
                                            autoFocus
                                        />
                                        );
                                    }

                                    return (
                                        <select
                                        value={driverType}
                                        onChange={(e) => handleFieldChange("Driver Type", e.target.value)}
                                        style={{ padding: "4px", width: "100%", marginBottom: "4px" }}
                                        >
                                        <option value="">Select...</option>
                                        {options.map((opt, i) => (
                                            <option key={i} value={opt}>
                                            {opt}
                                            </option>
                                        ))}
                                        <option value="Custom">Custom</option>
                                        </select>
                                    );
                                    })()}
                                </div>
                                <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
                                    {(() => {
                                    const driverTech =
                                        formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Driver Tech"] ?? "";

                                    const savedDriverTechs = JSON.parse(localStorage.getItem("customDriverTechs") || "[]");

                                    const options = [
                                        ...new Set([
                                        ...Object.keys(Nomenclature.DriverTech),
                                        ...savedDriverTechs,
                                        driverTech && !Object.keys(Nomenclature.DriverTech).includes(driverTech)
                                            ? driverTech
                                            : null,
                                        ].filter(Boolean)),
                                    ];

                                    const isCustom = driverTech === "Custom";

                                    if (isCustom) {
                                        return (
                                        <input
                                            type="text"
                                            placeholder="Enter custom Driver Tech"
                                            onBlur={(e) => {
                                            const newValue = e.target.value.trim();
                                            if (newValue) {
                                                handleFieldChange("Driver Tech", newValue);
                                                const existing = JSON.parse(localStorage.getItem("customDriverTechs") || "[]");
                                                if (!existing.includes(newValue)) {
                                                localStorage.setItem(
                                                "customDriverTechs",
                                                JSON.stringify([...existing, newValue])
                                                );
                                                }
                                            } else {
                                                handleFieldChange("Driver Tech", "");
                                            }
                                            }}
                                            onKeyDown={(e) => e.key === "Enter" && e.target.blur()}
                                            style={{ padding: "4px", width: "100%", marginBottom: "4px" }}
                                            autoFocus
                                        />
                                        );
                                    }

                                    return (
                                        <select
                                        value={driverTech}
                                        onChange={(e) => handleFieldChange("Driver Tech", e.target.value)}
                                        style={{ padding: "4px", width: "100%", marginBottom: "4px" }}
                                        >
                                        <option value="">Select...</option>
                                        {options.map((opt, i) => (
                                            <option key={i} value={opt}>
                                            {opt}
                                            </option>
                                        ))}
                                        <option value="Custom">Custom</option>
                                        </select>
                                    );
                                    })()}
                                </div>
                                <input
                                    type="checkbox"
                                    checked={
                                    formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.[
                                        "Driver Type | Driver Tech-check"
                                    ] === true
                                    }
                                    onChange={(e) =>
                                    handleFieldChange("Driver Type | Driver Tech-check", e.target.checked)
                                    }
                                    title="parameters highlighted thus must be fulfilled while quoting equivalents"
                                />
                            </FormRow>

                            <FormRow label="Dimming Type">
                                <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
                                    {(() => {
                                    const dimmingType =
                                        formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Dimming Type"] ?? "";

                                    const savedDimmingTypes = JSON.parse(localStorage.getItem("customDimmingTypes") || "[]");

                                    const options = [
                                        ...new Set([
                                        ...Object.keys(Nomenclature.DimmingType),
                                        ...savedDimmingTypes,
                                        dimmingType && !Object.keys(Nomenclature.DimmingType).includes(dimmingType)
                                            ? dimmingType
                                            : null,
                                        ].filter(Boolean)),
                                    ];

                                    const isCustom = dimmingType === "Custom";

                                    if (isCustom) {
                                        return (
                                        <input
                                            type="text"
                                            placeholder="Enter custom Dimming Type"
                                            onBlur={(e) => {
                                            const newValue = e.target.value.trim();
                                            if (newValue) {
                                                handleFieldChange("Dimming Type", newValue);

                                                const existing = JSON.parse(localStorage.getItem("customDimmingTypes") || "[]");
                                                if (!existing.includes(newValue)) {
                                                localStorage.setItem(
                                                "customDimmingTypes",
                                                JSON.stringify([...existing, newValue])
                                                );
                                                }
                                            } else {
                                                handleFieldChange("Dimming Type", "");
                                            }
                                            }}
                                            onKeyDown={(e) => e.key === "Enter" && e.target.blur()}
                                            style={{ padding: "4px", width: "100%", marginBottom: "4px" }}
                                            autoFocus
                                        />
                                        );
                                    }

                                    return (
                                        <select
                                        value={dimmingType}
                                        onChange={(e) => handleFieldChange("Dimming Type", e.target.value)}
                                        style={{ padding: "4px", width: "100%", marginBottom: "4px" }}
                                        >
                                        <option value="">Select...</option>
                                        {options.map((opt, i) => (
                                            <option key={i} value={opt}>
                                            {opt}
                                            </option>
                                        ))}
                                        <option value="Custom">Custom</option>
                                        </select>
                                    );
                                    })()}
                                </div>
                                <input
                                    type="checkbox"
                                    checked={
                                    formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Dimming Type-check"] ===
                                    true
                                    }
                                    onChange={(e) => handleFieldChange("Dimming Type-check", e.target.checked)}
                                    title="parameters highlighted thus must be fulfilled while quoting equivalents"
                                />
                            </FormRow>

                            <FormRow label="I/O Voltage Range">
                                <input value={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["I/O Voltage Range"] ?? ""} type="text" onChange={(e) => handleFieldChange('I/O Voltage Range', e.target.value)} style={{ width: '100%' }} />
                                <input type="checkbox" checked={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["I/O Voltage Range-check"] === true} onChange={(e) => handleFieldChange('I/O Voltage Range-check', e.target.checked)} title="parameters highlighted thus must be fulfilled while quoting equivalents" />
                            </FormRow>
                            <FormRow label="Electrical Class">
                                <SmallDropdown
                                    selectedValue={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Electrical Class"] ?? ""}
                                    onChange={(e) => handleFieldChange('Electrical Class', e.target.value)}
                                    values={Object.keys(Nomenclature.ElectricalClass)} />
                                <input type="checkbox" checked={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Electrical Class-check"] === true} onChange={(e) => handleFieldChange('Electrical Class-check', e.target.checked)} title="parameters highlighted thus must be fulfilled while quoting equivalents" />
                            </FormRow>
                            <FormRow label="T Ambient | T Maximum" >
                                <input type="number" value={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["T Ambient"] ?? ""} onChange={(e) => handleFieldChange('T Ambient', e.target.value)} style={{ width: '100%' }} />
                                <input type="number" value={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["T Maximum"] ?? ""} onChange={(e) => handleFieldChange('T Maximum', e.target.value)} style={{ width: '100%' }} />
                                <input type="checkbox" checked={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["T Ambient | T Maximum-check"] === true} onChange={(e) => handleFieldChange('T Ambient | T Maximum-check', e.target.checked)} title="parameters highlighted thus must be fulfilled while quoting equivalents" />
                            </FormRow>
                            <FormRow label="Max THD | System Power Factor" >
                                <input type="text" value={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Max THD"] ?? ""} onChange={(e) => handleFieldChange('Max THD', e.target.value)} style={{ width: '100%' }} />
                                <input type="text" value={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["System Power Factor"] ?? ""} onChange={(e) => handleFieldChange('System Power Factor', e.target.value)} style={{ width: '100%' }} />
                                <input type="checkbox" checked={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Max THD | System Power Factor-check"] === true} onChange={(e) => handleFieldChange('Max THD | System Power Factor-check', e.target.checked)} title="parameters highlighted thus must be fulfilled while quoting equivalents" />
                            </FormRow>

                            <FormRow label={<strong>Optical</strong>}><div /></FormRow>
                            <FormRow label="CCT | R9">
                                <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
                                    {(() => {
                                    const cct =
                                        formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["CCT"] ?? "";

                                    const savedCCTs = JSON.parse(localStorage.getItem("customCCTs") || "[]");

                                    const options = [
                                        ...new Set([
                                        ...Object.keys(Nomenclature.CCT),
                                        ...savedCCTs,
                                        cct && !Object.keys(Nomenclature.CCT).includes(cct) ? cct : null,
                                        ].filter(Boolean)),
                                    ];

                                    const isCustom = cct === "Custom";

                                    if (isCustom) {
                                        return (
                                        <input
                                            type="text"
                                            placeholder="Enter custom CCT"
                                            onBlur={(e) => {
                                            const newValue = e.target.value.trim();
                                            if (newValue) {
                                                handleFieldChange("CCT", newValue);
                                                const existing = JSON.parse(localStorage.getItem("customCCTs") || "[]");
                                                if (!existing.includes(newValue)) {
                                                localStorage.setItem("customCCTs", JSON.stringify([...existing, newValue]));
                                                }
                                            } else {
                                                handleFieldChange("CCT", "");
                                            }
                                            }}
                                            onKeyDown={(e) => e.key === "Enter" && e.target.blur()}
                                            style={{ padding: "4px", width: "100%", marginBottom: "4px" }}
                                            autoFocus
                                        />
                                        );
                                    }

                                    return (
                                        <select
                                        value={cct}
                                        onChange={(e) => handleFieldChange("CCT", e.target.value)}
                                        style={{ padding: "4px", width: "100%", marginBottom: "4px" }}
                                        >
                                        <option value="">Select...</option>
                                        {options.map((opt, i) => (
                                            <option key={i} value={opt}>
                                            {opt}
                                            </option>
                                        ))}
                                        <option value="Custom">Custom</option>
                                        </select>
                                    );
                                    })()}
                                </div>
                                <input
                                    type="text"
                                    value={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["R9"] ?? ""}
                                    onChange={(e) => handleFieldChange("R9", e.target.value)}
                                    style={{ width: "100%" }}
                                />
                                <input
                                    type="checkbox"
                                    checked={
                                    formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["CCT | R9-check"] ===
                                    true
                                    }
                                    onChange={(e) => handleFieldChange("CCT | R9-check", e.target.checked)}
                                    title="parameters highlighted thus must be fulfilled while quoting equivalents"
                                />
                            </FormRow>

                            <FormRow label="Optics | UGR">
                                <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
                                    {(() => {
                                    const optics =
                                        formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Optics"] ?? "";

                                    const savedOptics = JSON.parse(localStorage.getItem("customOptics") || "[]");

                                    const options = [
                                        ...new Set([
                                        ...Object.keys(Nomenclature.Optics),
                                        ...savedOptics,
                                        optics && !Object.keys(Nomenclature.Optics).includes(optics) ? optics : null,
                                        ].filter(Boolean)),
                                    ];

                                    const isCustom = optics === "Custom";

                                    if (isCustom) {
                                        return (
                                        <input
                                            type="text"
                                            placeholder="Enter custom Optics"
                                            onBlur={(e) => {
                                            const newValue = e.target.value.trim();
                                            if (newValue) {
                                                handleFieldChange("Optics", newValue);
                                                const existing = JSON.parse(localStorage.getItem("customOptics") || "[]");
                                                if (!existing.includes(newValue)) {
                                                localStorage.setItem("customOptics", JSON.stringify([...existing, newValue]));
                                                }
                                            } else {
                                                handleFieldChange("Optics", "");
                                            }
                                            }}
                                            onKeyDown={(e) => e.key === "Enter" && e.target.blur()}
                                            style={{ padding: "4px", width: "100%", marginBottom: "4px" }}
                                            autoFocus
                                        />
                                        );
                                    }

                                    return (
                                        <select
                                        value={optics}
                                        onChange={(e) => handleFieldChange("Optics", e.target.value)}
                                        style={{ padding: "4px", width: "100%", marginBottom: "4px" }}
                                        >
                                        <option value="">Select...</option>
                                        {options.map((opt, i) => (
                                            <option key={i} value={opt}>
                                            {opt}
                                            </option>
                                        ))}
                                        <option value="Custom">Custom</option>
                                        </select>
                                    );
                                    })()}
                                </div>
                                <input
                                    type="text"
                                    value={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["UGR"] ?? ""}
                                    onChange={(e) => handleFieldChange("UGR", e.target.value)}
                                    style={{ width: "100%" }}
                                />
                                <input
                                    type="checkbox"
                                    checked={
                                    formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Optics | UGR-check"] ===
                                    true
                                    }
                                    onChange={(e) => handleFieldChange("Optics | UGR-check", e.target.checked)}
                                    title="parameters highlighted thus must be fulfilled while quoting equivalents"
                                />
                            </FormRow>
                            <FormRow label="Min CRI">
                                <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
                                    {(() => {
                                    const minCri =
                                        formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Min CRI"] ?? "";

                                    const savedCri = JSON.parse(localStorage.getItem("customMinCri") || "[]");

                                    const options = [
                                        ...new Set([
                                        ...Object.keys(Nomenclature.MinCri),
                                        ...savedCri,
                                        minCri && !Object.keys(Nomenclature.MinCri).includes(minCri) ? minCri : null,
                                        ].filter(Boolean)),
                                    ];

                                    const isCustom = minCri === "Custom";

                                    if (isCustom) {
                                        return (
                                        <input
                                            type="text"
                                            placeholder="Enter custom Min CRI"
                                            onBlur={(e) => {
                                            const newValue = e.target.value.trim();
                                            if (newValue) {
                                                handleFieldChange("Min CRI", newValue);
                                                const existing = JSON.parse(localStorage.getItem("customMinCri") || "[]");
                                                if (!existing.includes(newValue)) {
                                                localStorage.setItem("customMinCri", JSON.stringify([...existing, newValue]));
                                                }
                                            } else {
                                                handleFieldChange("Min CRI", "");
                                            }
                                            }}
                                            onKeyDown={(e) => e.key === "Enter" && e.target.blur()}
                                            style={{ padding: "4px", width: "100%", marginBottom: "4px" }}
                                            autoFocus
                                        />
                                        );
                                    }

                                    return (
                                        <select
                                        value={minCri}
                                        onChange={(e) => handleFieldChange("Min CRI", e.target.value)}
                                        style={{ padding: "4px", width: "100%", marginBottom: "4px" }}
                                        >
                                        <option value="">Select...</option>
                                        {options.map((opt, i) => (
                                            <option key={i} value={opt}>
                                            {opt}
                                            </option>
                                        ))}
                                        <option value="Custom">Custom</option>
                                        </select>
                                    );
                                    })()}
                                </div>
                                <input
                                    type="checkbox"
                                    checked={
                                    formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Min CRI-check"] ===
                                    true
                                    }
                                    onChange={(e) => handleFieldChange("Min CRI-check", e.target.checked)}
                                    title="parameters highlighted thus must be fulfilled while quoting equivalents"
                                />
                            </FormRow>

                            <FormRow label="Life Expectancy" >
                                <input value={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Life Expectancy"] ?? ""} type="text" onChange={(e) => handleFieldChange('Life Expectancy', e.target.value)} style={{ width: '100%' }} />
                                <input type="checkbox" checked={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Life Expectancy-check"] === true} onChange={(e) => handleFieldChange('Life Expectancy-check', e.target.checked)} title="parameters highlighted thus must be fulfilled while quoting equivalents" />
                            </FormRow>
                            <FormRow label="System Lumen" >
                                <input value={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["System Lumen"] ?? ""} type="text" style={{ width: '100%' }} onChange={(e) => handleFieldChange('System Lumen', e.target.value)} />
                                <input type="checkbox" checked={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["System Lumen-check"] === true} onChange={(e) => handleFieldChange('System Lumen-check', e.target.checked)} title="parameters highlighted thus must be fulfilled while quoting equivalents" />
                            </FormRow>
                            <FormRow label="System Lumen/Watt" >
                                <input value={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["System Lumen/Watt"] ?? ""} type="text" style={{ width: '100%' }} onChange={(e) => handleFieldChange('System Lumen/Watt', e.target.value)} />
                                <input type="checkbox" checked={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["System Lumen/Watt-check"] === true} onChange={(e) => handleFieldChange('System Lumen/Watt-check', e.target.checked)} title="parameters highlighted thus must be fulfilled while quoting equivalents" />
                            </FormRow>
                            <FormRow label="MacAdam Eclipse" >
                                <input value={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["MacAdam Eclipse"] ?? ""} type="text" style={{ width: '100%' }} onChange={(e) => handleFieldChange('MacAdam Eclipse', e.target.value)} />
                                <input type="checkbox" checked={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["MacAdam Eclipse-check"] === true} onChange={(e) => handleFieldChange('MacAdam Eclipse-check', e.target.checked)} title="parameters highlighted thus must be fulfilled while quoting equivalents" />
                            </FormRow>

                            <FormRow label={<strong>Special Considerations /Customization</strong>}><div /></FormRow>
                            <FormRow label="" >
                                <textarea
                                    onChange={(e) => handleFieldChange('Special Considerations', e.target.value)}
                                    value={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Special Considerations"] ?? ""}
                                    placeholder="Enter any special notes..."
                                    style={{ width: '100%', height: '60px' }} />
                            </FormRow>

                            <div style={{ fontSize: '0.75rem', color: '#666', fontStyle: 'italic', paddingTop: '1rem' }}>
                                parameters highlighted thus must be fulfilled while quoting equivalents
                            </div>
                        </div>
                    </fieldset>

                    {/* Right Panel */}
                    <div style={{ display: 'flex', flexDirection: 'column', border: '1px solid #000', borderRadius: '0.5rem', padding: "1rem" }}>
                        {/* Header Info */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', }}>
                            <fieldset disabled={selectedFixture == null} style={{ width: '65%', border: '1px solid #ccc', borderRadius: '0.5rem' }}>
                                <FormRow label="Project" alignLeft gridTemplateColumns={'15% 85%'}><input disabled value={formData.projectName} input type="text" onChange={(e) => handleFieldChange('Project', e.target.value)} style={{ width: '100%' }} /></FormRow>
                                <FormRow label="Location" alignLeft gridTemplateColumns={'15% 85%'}><input disabled value={formData.location} type="text" onChange={(e) => handleFieldChange('Location', e.target.value)} style={{ width: '100%' }} /></FormRow>
                                <FormRow label="Area" alignLeft gridTemplateColumns={'15% 85%'}><input disabled value={selectedArea} type="text" onChange={(e) => handleFieldChange('Area', e.target.value)} style={{ width: '100%' }} /></FormRow>
                            </fieldset>
                            
                            {/* Current fixture dropdown area */}
                            <fieldset disabled={canAddFixture === false} style={{ padding: 0, border: "0", backgroundColor: "#9E9E9E", height: "100%", width: "35%", alignContent: "center" }}>
                                <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
                                    
                                    {/* Source project indicator */}
                                    {sourceProjectForCheckboxes && (
                                        <div style={{
                                            backgroundColor: '#e8f5e8',
                                            padding: '4px',
                                            fontSize: '11px',
                                            textAlign: 'center',
                                            borderBottom: '1px solid #ccc'
                                        }}>
                                            📋 Template: {projects.current[sourceProjectForCheckboxes]?.metadata ? 
                                                JSON.parse(projects.current[sourceProjectForCheckboxes].metadata).projectName : 
                                                sourceProjectForCheckboxes}
                                        </div>
                                    )}
                                    
                                    {/* SELECT ALL CHECKBOX */}
                                    <div style={{ display: 'flex', alignItems: 'center', padding: '4px 8px', backgroundColor: '#f0f0f0' }}>
                                        <input
                                            type="checkbox"
                                            checked={selectAll}
                                            onChange={handleSelectAll}
                                            style={{ marginRight: '8px' }}
                                        />
                                        <span style={{ fontSize: '12px', fontWeight: 'bold' }}>Select All Fixtures</span>
                                    </div>
                                    
                                    {/* Apply Checkboxes to All Button */}
                                    {sourceProjectForCheckboxes && (
                                        <button
                                            onClick={copyCheckboxesToAllFixtures}
                                            style={{
                                                padding: '4px',
                                                margin: '4px 8px',
                                                backgroundColor: '#2196F3',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '4px',
                                                cursor: 'pointer',
                                                fontSize: '11px',
                                            }}
                                            title="Apply checkbox marks from template to ALL fixtures in current project"
                                        >
                                            ✅ Apply Thick to All
                                        </button>
                                    )}
                                    
                                    <Dropdown
                                        key={selectedArea}
                                        delete={canEdit && deleteFixture}
                                        capital={true}
                                        setValue={canEdit && addFixture}
                                        data={selectedFixture}
                                        showAdd={true}
                                        onSelect={setSelectedFixture}
                                        values={fixtures}
                                        handleChange={(e) => {
                                            setSelectedFixture(e.target.value);
                                        }}
                                    />
                                    
                                    {/* FIXTURE CHECKBOX LIST */}
                                    <div style={{ 
                                        maxHeight: '150px', 
                                        overflowY: 'auto', 
                                        backgroundColor: 'white',
                                        borderTop: '1px solid #ccc'
                                    }}>
                                        {fixtures.map(fixture => (
                                            <div 
                                                key={fixture} 
                                                style={{ 
                                                    display: 'flex', 
                                                    alignItems: 'center', 
                                                    padding: '4px 8px',
                                                    backgroundColor: fixture === selectedFixture ? '#e3f2fd' : 'transparent',
                                                    justifyContent: 'space-between'
                                                }}
                                                onClick={() => setSelectedFixture(fixture)}
                                            >
                                                <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                                                    <input
                                                        type="checkbox"
                                                        checked={!!selectedFixtures[fixture]}
                                                        onChange={(e) => {
                                                            e.stopPropagation();
                                                            handleFixtureSelect(fixture);
                                                        }}
                                                        style={{ marginRight: '8px' }}
                                                    />
                                                    <span style={{ 
                                                        fontSize: '12px',
                                                        cursor: 'pointer',
                                                        flex: 1
                                                    }}>
                                                        {fixture}
                                                    </span>
                                                    
                                                    {selectedFixtures[fixture] && (
                                                        <span style={{ 
                                                            color: 'green', 
                                                            fontSize: '10px',
                                                            marginLeft: '8px'
                                                        }}>✓</span>
                                                    )}
                                                </div>
                                                
                                                {canEdit && (
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            const newName = prompt("Enter new fixture reference:", fixture);
                                                            if (newName && newName.trim() !== "" && newName !== fixture) {
                                                                renameFixture(fixture, newName.trim());
                                                            }
                                                        }}
                                                        style={{
                                                            padding: '2px 6px',
                                                            marginLeft: '8px',
                                                            fontSize: '10px',
                                                            cursor: 'pointer',
                                                            backgroundColor: '#4CAF50',
                                                            color: 'white',
                                                            border: 'none',
                                                            borderRadius: '3px',
                                                        }}
                                                        title="Rename Fixture"
                                                    >
                                                        ✏️
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                    
                                    {/* Selected count */}
                                    <div style={{ 
                                        padding: '4px 8px', 
                                        fontSize: '11px', 
                                        color: '#666',
                                        backgroundColor: '#f8f8f8',
                                        borderTop: '1px solid #ddd',
                                        display: 'flex',
                                        justifyContent: 'space-between'
                                    }}>
                                        <span>Selected: {Object.values(selectedFixtures).filter(v => v).length} of {fixtures.length}</span>
                                    </div>
                                </div>
                            </fieldset>
                        </div>

                        <div style={{ fontSize: '0.85rem', marginBottom: '1rem', marginTop: '1rem' }}>
                            {formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Fixture Name"]}
                        </div>
                        
                        {/* IMAGE LAYOUT SELECTOR */}
                        <div style={{ marginBottom: "0.5rem" }}>
                            <label style={{ fontWeight: "600", marginRight: "8px" }}>
                                Image Layout:
                            </label>
                            <select
                                value={formData.areas?.values?.[selectedArea]?.fixtures.values?.[selectedFixture]?.["imageLayout"] || "A"}
                                onChange={(e) => {
                                    const v = e.target.value;
                                    console.log("Setting imageLayout to:", v);
                                    handleFieldChange('imageLayout', v);
                                }}
                            >
                                <option value="A">A</option>
                                <option value="B">B</option>
                            </select>
                            
                            <div style={{ 
                                backgroundColor: '#f0f8ff', 
                                padding: '4px', 
                                marginTop: '4px', 
                                fontSize: '11px',
                                border: '1px solid #ccc',
                                borderRadius: '3px'
                            }}>
                                Image Layout: <strong>{formData.areas?.values?.[selectedArea]?.fixtures.values?.[selectedFixture]?.["imageLayout"] || "A"}</strong>
                            </div>
                        </div>

                        {/* Project Typified + Image */}
                        <fieldset style={{ border: '0px', height: "100%" }}>
                            <div style={{ display: 'flex', width: "100%", flexDirection: "column", height: "100%" }}>
                                <div style={{ width: "100%", display: "grid", gridTemplateColumns: "50% 50%", alignItems: "center", justifyContent: "center" }}>
                                    <div style={{ flex: 1, border: '1px solid #ccc', borderRadius: '0.5rem', alignContent: "center", padding: "1rem" }}>
                                        <FormRow label={<strong>Project Typified On</strong>}><div /></FormRow>
                                        <FormRow label="Manufacturer"  >
                                            <input value={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Manufacturer"] ?? ""} type="text" style={{ width: '100%' }} onChange={(e) => handleFieldChange('Manufacturer', e.target.value)} />
                                        </FormRow>
                                        <FormRow label="Catalogue No."  >
                                            <input value={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Catalogue No."] ?? ""} type="text" style={{ width: '100%' }} onChange={(e) => handleFieldChange('Catalogue No.', e.target.value)} />
                                        </FormRow>
                                        <FormRow label="Accessories">
                                            <input value={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Accessories"] ?? ""} type="text" style={{ width: '100%' }} onChange={(e) => handleFieldChange('Accessories', e.target.value)} />
                                        </FormRow>
                                        <FormRow label="Equivalent Makes" >
                                            <input value={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["Equivalent Makes"] ?? ""} type="text" style={{ width: '100%' }} onChange={(e) => handleFieldChange('Equivalent Makes', e.target.value)} />
                                        </FormRow>
                                    </div>
                                    
                                    {/* LAYOUT A */}
                                    {currentImageLayout === "A" && (
                                        <>
                                            <div style={{ flex: 1, height: "6rem", alignContent: "center", justifySelf: "center" }}>
                                                <ImageUploader
                                                    width="8rem"
                                                    disabled={false}
                                                    handleImage={handleImage}
                                                    label="image1"
                                                    onBinary={onBinary}
                                                    onDelete={deleteImage}
                                                    binaryData={images[selectedArea]?.[selectedFixture]?.["image1"]}
                                                    projectName={formData.projectName}
                                                    url={
                                                        formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["image1"]
                                                    }
                                                />
                                            </div>

                                            <div style={{ display: "flex", width: "100%", alignItems: "center", margin: "1rem" }}>
                                                <div style={{ height: "6rem", flex: 1, display: "flex", justifyContent: "center" }}>
                                                    <ImageUploader
                                                        width="6.5rem"
                                                        disabled={false}
                                                        handleImage={handleImage}
                                                        label="image2"
                                                        onBinary={onBinary}
                                                        onDelete={deleteImage}
                                                        binaryData={images[selectedArea]?.[selectedFixture]?.["image2"]}
                                                        projectName={formData.projectName}
                                                        url={
                                                            formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["image2"]
                                                        }
                                                    />
                                                </div>

                                                <div style={{ height: "6rem", flex: 1, display: "flex", justifyContent: "center" }}>
                                                    <ImageUploader
                                                        width="6.5rem"
                                                        disabled={false}
                                                        handleImage={handleImage}
                                                        label="image3"
                                                        onBinary={onBinary}
                                                        onDelete={deleteImage}
                                                        binaryData={images[selectedArea]?.[selectedFixture]?.["image3"]}
                                                        projectName={formData.projectName}
                                                        url={
                                                            formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["image3"]
                                                        }
                                                    />
                                                </div>

                                                <div style={{ height: "6rem", flex: 1, display: "flex", justifyContent: "center" }}>
                                                    <ImageUploader
                                                        width="6.5rem"
                                                        disabled={false}
                                                        handleImage={handleImage}
                                                        label="image4"
                                                        onBinary={onBinary}
                                                        onDelete={deleteImage}
                                                        binaryData={images[selectedArea]?.[selectedFixture]?.["image4"]}
                                                        projectName={formData.projectName}
                                                        url={
                                                            formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["image4"]
                                                        }
                                                    />
                                                </div>
                                                <div style={{ flex: 1, height: "6rem", alignContent: "center", justifySelf: "center" }}>
                                                    <ImageUploader
                                                        width="6.5rem"
                                                        disabled={false}
                                                        handleImage={handleImage}
                                                        label="image10"
                                                        onBinary={onBinary}
                                                        onDelete={deleteImage}
                                                        binaryData={images[selectedArea]?.[selectedFixture]?.["image10"]}
                                                        projectName={formData.projectName}
                                                        url={
                                                            formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["image10"]
                                                        }
                                                    />
                                                </div>
                                                <div style={{ flex: 1, height: "6rem", alignContent: "center", justifySelf: "center" }}>
                                                    <ImageUploader
                                                        width="6.5rem"
                                                        disabled={false}
                                                        handleImage={handleImage}
                                                        label="image14"
                                                        onBinary={onBinary}
                                                        onDelete={deleteImage}
                                                        binaryData={images[selectedArea]?.[selectedFixture]?.["image14"]}
                                                        projectName={formData.projectName}
                                                        url={
                                                            formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["image14"]
                                                        }
                                                    />
                                                </div>
                                                <div style={{ flex: 1, height: "6rem", alignContent: "center", justifySelf: "center" }}>
                                                    <ImageUploader
                                                        width="6.5rem"
                                                        disabled={false}
                                                        handleImage={handleImage}
                                                        label="image15"
                                                        onBinary={onBinary}
                                                        onDelete={deleteImage}
                                                        binaryData={images[selectedArea]?.[selectedFixture]?.["image15"]}
                                                        projectName={formData.projectName}
                                                        url={
                                                            formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["image15"]
                                                        }
                                                    />
                                                </div>
                                            </div>
                                        </>
                                    )}

                                </div>
                                
                                {/* LAYOUT B */}
                                {currentImageLayout === "B" && ( 
                                    <>
                                        <div style={{ display: "flex", width: "100%", alignItems: "center", margin: "1rem" }}>
                                            <div style={{ height: "6rem", flex: 1, display: "flex", justifyContent: "center" }}>
                                                <ImageUploader
                                                    width="7rem"
                                                    disabled={false}
                                                    handleImage={handleImage}
                                                    label="image7"
                                                    onBinary={onBinary}
                                                    onDelete={deleteImage}
                                                    binaryData={images[selectedArea]?.[selectedFixture]?.["image7"]}
                                                    projectName={formData.projectName}
                                                    url={
                                                        formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["image7"]
                                                    }
                                                />
                                            </div>

                                            <div style={{ height: "6rem", flex: 1, display: "flex", justifyContent: "center" }}>
                                                <ImageUploader
                                                    width="7rem"
                                                    disabled={false}
                                                    handleImage={handleImage}
                                                    label="image8"
                                                    onBinary={onBinary}
                                                    onDelete={deleteImage}
                                                    binaryData={images[selectedArea]?.[selectedFixture]?.["image8"]}
                                                    projectName={formData.projectName}
                                                    url={
                                                        formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["image8"]
                                                    }
                                                />
                                            </div>

                                            <div style={{ height: "6rem", flex: 1, display: "flex", justifyContent: "center" }}>
                                                <ImageUploader
                                                    width="7rem"
                                                    disabled={false}
                                                    handleImage={handleImage}
                                                    label="image9"
                                                    onBinary={onBinary}
                                                    onDelete={deleteImage}
                                                    binaryData={images[selectedArea]?.[selectedFixture]?.["image9"]}
                                                    projectName={formData.projectName}
                                                    url={
                                                        formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["image9"]
                                                    }
                                                />
                                            </div>
                                            <div style={{ width: "20%", display: "flex"}}>
                                                <ImageUploader
                                                    width="7rem"
                                                    height="6rem"
                                                    disabled={false}
                                                    handleImage={handleImage}
                                                    label="image11"
                                                    onBinary={onBinary}
                                                    onDelete={deleteImage}
                                                    binaryData={images[selectedArea]?.[selectedFixture]?.["image11"]}
                                                    projectName={formData.projectName}
                                                    url={
                                                        formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["image11"]
                                                    }
                                                />
                                            </div>
                                            <div style={{ width: "30%", display: "flex"}}>
                                                <ImageUploader
                                                    width="7rem"
                                                    height="6rem"
                                                    disabled={false}
                                                    handleImage={handleImage}
                                                    label="image12"
                                                    onBinary={onBinary}
                                                    onDelete={deleteImage}
                                                    binaryData={images[selectedArea]?.[selectedFixture]?.["image12"]}
                                                    projectName={formData.projectName}
                                                    url={
                                                        formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["image12"]
                                                    }
                                                />
                                            </div>
                                             <div style={{ width: "100%", display: "flex"}}>
                                                <ImageUploader
                                                    width="8rem"
                                                    height="6rem"
                                                    disabled={false}
                                                    handleImage={handleImage}
                                                    label="image13"
                                                    onBinary={onBinary}
                                                    onDelete={deleteImage}
                                                    binaryData={images[selectedArea]?.[selectedFixture]?.["image13"]}
                                                    projectName={formData.projectName}
                                                    url={
                                                        formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["image13"]
                                                    }
                                                />
                                            </div>
                                        </div>
                                    </>
                                )}

                                <div style={{ height: "2px", backgroundColor: "black", width: "100%" }} />
                                <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", margin: "1rem", height: "100%", flex: 1 }}>
                                    <div style={{ height: "100%", alignItems: "center", justifySelf: "center", width: "100%", display: 'flex', flexDirection: "column" }}>
                                        <div
                                            contentEditable={canEdit}
                                            suppressContentEditableWarning
                                            onBlur={(e) =>
                                                handleFieldChange(
                                                "Application Image Title",
                                                e.currentTarget.textContent?.trim()
                                                )
                                            }
                                            style={{
                                                fontSize: "0.85rem",
                                                fontWeight: 600,
                                                marginBottom: "6px",
                                                textAlign: "center",
                                                cursor: canEdit ? "text" : "not-allowed",
                                                opacity: canEdit ? 1 : 0.6,
                                            }}
                                        >
                                            {formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.[
                                            "Application Image Title"
                                            ] || "APPLICATION IMAGE"}
                                        </div>

                                        <div style={{ flex: 1, height: "100%", alignContent: "center" }}>
                                            <ImageUploader
                                                width="8rem"
                                                height="6rem"
                                                disabled={false}
                                                handleImage={handleImage}
                                                label="image5"
                                                onBinary={onBinary}
                                                onDelete={deleteImage}
                                                binaryData={images[selectedArea]?.[selectedFixture]?.["image5"]}
                                                projectName={formData.projectName}
                                                url={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["image5"]}
                                            />
                                        </div>
                                    </div>
                                    <div style={{ height: "100", width: "2px" }} />
                                    <div style={{ display: "flex", flexDirection: "column" }}>
                                        <div
                                            contentEditable={canEdit}
                                            suppressContentEditableWarning
                                            onBlur={(e) =>
                                                handleFieldChange(
                                                "MANUFACTURER MOUNTING INSTRUCTIONS",
                                                e.currentTarget.textContent?.trim()
                                                )
                                            }
                                            style={{
                                                fontSize: "0.85rem",
                                                fontWeight: 600,
                                                marginBottom: "6px",
                                                textAlign: "center",
                                                cursor: canEdit ? "text" : "not-allowed",
                                                opacity: canEdit ? 1 : 0.6,
                                            }}
                                        >
                                            {formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.[
                                            "MANUFACTURER MOUNTING INSTRUCTIONS"
                                            ] || "MANUFACTURER MOUNTING INSTRUCTIONS"}
                                        </div>

                                        <div style={{ display: "grid", gridTemplateColumns: "50% 50%", gridTemplateRows: "50% 50%", alignItems: "center", margin: "1rem", height: "100%", gap: "1rem" }}>
                                            <div style={{ height: "6rem", alignItems: "center", flex: 1, justifySelf: "center" }}>
                                                <ImageUploader
                                                    width="8rem"
                                                    disabled={false}
                                                    handleImage={handleImage}
                                                    label="image6"
                                                    onBinary={onBinary}
                                                    onDelete={deleteImage}
                                                    binaryData={images[selectedArea]?.[selectedFixture]?.["image6"]}
                                                    projectName={formData.projectName}
                                                    url={formData.areas?.values?.[selectedArea]?.fixtures.values[selectedFixture]?.["image6"]}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </fieldset>
                    </div>
                </div>
            </div>
        </fieldset>
    );
}