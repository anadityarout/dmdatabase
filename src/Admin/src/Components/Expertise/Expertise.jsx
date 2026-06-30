 // @ts-nocheck
import React, { useEffect, useState } from "react";

import {
  getExpertiseProjects,
  getUploadUrl,
  uploadFileToS3,
  saveExpertiseProject,
  deleteExpertiseProject,
  saveProjectOrder,
    updateExpertiseProject,
} from "../../../../network/AwsExpertise";
import { saveSeoPages, getSeoPages } from "../../../../network/AwsSeo";

export default function Expertise() {

  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
  name: "",
  image: "",
  secondaryImages: [
  {
    image: "",
    title: "",
    description: ""
  }
],
  category: "",
  quality: "",
  tagLine: "",
  description: "",
  address: "",
  metaTitle: "",
  metaKeywords: "",
  metaDescription: "",   // ⭐ ADD THIS
  status: "Active"
});

  const categories = [
    "Hospitality",
    "Retail + Entertainment",
    "Culture + Heritage",
    "Healthcare + Wellness",
    "Workplace",
    "Master Planning",
    "Residential",
    "Installations + Exhibitions"
  ];

  const qualities = ["Best", "Good"];

  /* ================= LOAD PROJECTS ================= */

  const loadProjects = async () => {
  const data = await getExpertiseProjects();

  setProjects(
    data.sort(
      (a, b) =>
        (a.order ?? 9999) -
        (b.order ?? 9999)
    )
  );
};

  useEffect(() => {
    loadProjects();
  }, []);

  /* ================= IMAGE COMPRESS ================= */

  const compressImage = (file) => {
    return new Promise(resolve => {

      const reader = new FileReader();

      reader.onload = (e) => {

        const img = new Image();

        img.onload = () => {

          const canvas = document.createElement("canvas");

          const MAX_WIDTH = 800;
          const scale = MAX_WIDTH / img.width;

          canvas.width = MAX_WIDTH;
          canvas.height = img.height * scale;

          const ctx = canvas.getContext("2d");

          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

          resolve(canvas.toDataURL("image/jpeg", 0.7));

        };

        img.src = e.target.result;

      };

      reader.readAsDataURL(file);

    });
  };

  /* ================= MAIN IMAGE ================= */

  const handleImage = async (e) => {

    const file = e.target.files[0];
    if (!file) return;

    const compressed = await compressImage(file);

    setForm(prev => ({
      ...prev,
      image: compressed
    }));

  };

  /* ================= SECONDARY IMAGES ================= */

  const handleSliderImage = async (e, index) => {

  const file = e.target.files[0];

  if (!file) return;

  const compressed =
    await compressImage(file);

  const updated =
    [...form.secondaryImages];

  updated[index].image =
    compressed;

  setForm(prev => ({
    ...prev,
    secondaryImages: updated
  }));

};


const updateSliderField = (
  index,
  field,
  value
) => {

  const updated =
    [...form.secondaryImages];

  updated[index][field] =
    value;

  setForm(prev => ({
    ...prev,
    secondaryImages: updated
  }));

};

 const addSlider = () => {

  setForm(prev => ({

    ...prev,

    secondaryImages: [

      ...prev.secondaryImages,

      {
        image: "",
        title: "",
        description: ""
      }

    ]

  }));

};


  /* ================= BASE64 TO FILE ================= */

  const base64ToFile = (base64, name) => {

    const arr = base64.split(",");
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);

    let n = bstr.length;
    const u8arr = new Uint8Array(n);

    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }

    return new File([u8arr], name, { type: mime });

  };
  const editProject = (project) => {

  setEditingId(project.id);

  setForm({
    name: project.name || "",
    image: project.imageUrl || "",

    secondaryImages:
      project.secondaryImages?.map(item => ({
        image: item.image || "",
        title: item.title || "",
        description: item.description || ""
      })) || [],

    category: project.category || "",
    quality: project.quality || "",
    tagLine: project.tagLine || "",
    description: project.description || "",
    address: project.address || "",

    metaTitle: project.metaTitle || "",
    metaKeywords: project.metaKeywords || "",
    metaDescription: project.metaDescription || "",

    status: project.status || "Active"
  });

  setShowForm(true);
};

  /* ================= SUBMIT ================= */

  const submit = async () => {

    try {

      if (!form.name || !form.image || !form.category || !form.quality) {

        alert("Fill all required fields");
        return;

      }

      /* MAIN IMAGE */

      const main = await getUploadUrl();

      const mainFile = base64ToFile(
        form.image,
        "main.jpg"
      );

      await uploadFileToS3(
        main.uploadUrl,
        mainFile
      );

      

      /* SECONDARY IMAGES */

let secondaryUrls = [];

for (let item of form.secondaryImages) {

  if (!item.image) continue;

  const sec = await getUploadUrl();

  const secFile = base64ToFile(
    item.image,
    "secondary.jpg"
  );

  await uploadFileToS3(
    sec.uploadUrl,
    secFile
  );

  secondaryUrls.push({

    image: sec.fileUrl,

    title: item.title,

    description: item.description

  });

}

      /* SAVE PROJECT */

      /* SAVE OR UPDATE PROJECT */

const payload = {

  id: editingId,

  fileName: main.fileName,

  imageUrl: main.fileUrl,

  secondaryImages: secondaryUrls,

  name: form.name,

  category: form.category,

  quality: form.quality,

  tagLine: form.tagLine,

  description: form.description,

  address: form.address,

  metaTitle: form.metaTitle,

  metaKeywords: form.metaKeywords,

  metaDescription: form.metaDescription,

  status: form.status

};

if (editingId) {

  await updateExpertiseProject(payload);

} else {

  await saveExpertiseProject(payload);

}

      /* SAVE SEO DATA TO S3 */

  const newSeoItem = {

title: form.metaTitle || form.name,
link: "/expertise",
pageName: form.name,
pageTitle: form.name,
pageURL: "/expertise",
status: "Yes",
metaTitle: form.metaTitle,
metaKeywords: form.metaKeywords,
metaDescription: form.metaDescription,
created: new Date().toLocaleDateString()

};

/* GET CURRENT SEO DATA */

const seoList = await getSeoPages();

/* CHECK IF PROJECT EXISTS */

const existingIndex = seoList.findIndex(
item => item.pageName === form.name
);

if (existingIndex !== -1) {

  /* UPDATE EXISTING */

  seoList[existingIndex] = newSeoItem;

} else {

  /* ADD NEW */

  seoList.push(newSeoItem);

}

/* SAVE UPDATED LIST */

await saveSeoPages(seoList); 

      alert("Uploaded Successfully");

      setShowForm(false);
      setEditingId(null);

      setForm({
        name: "",
        image: "",
        secondaryImages: [
  {
    image: "",
    title: "",
    description: ""
  }
],
        category: "",
        quality: "",
        tagLine: "",
        description: "",
        address: "",
        metaTitle: "",
        metaKeywords: "",
        metaDescription: "",   // ⭐ ADD
        status: "Active"
      });

      loadProjects();

    } catch (err) {

      console.error(err);

      alert("Upload Failed");

    }

  };

  /* ================= DELETE ================= */

  const remove = async (id) => {

    if (!window.confirm("Delete Project?")) return;

    await deleteExpertiseProject(id);

    loadProjects();

  };

  /* ================= UI ================= */

  const moveUp = async (index) => {

  if (index === 0) return;

  const updated = [...projects];

  [updated[index - 1], updated[index]] =
  [updated[index], updated[index - 1]];

  setProjects(updated);

  const orderedProjects =
  updated.map((p, i) => ({
    ...p,
    order: i
  }));

setProjects(orderedProjects);

await saveProjectOrder(
  orderedProjects
);
};

  const moveDown = async (index) => {

  if (index === projects.length - 1) return;

  const updated = [...projects];

  [updated[index], updated[index + 1]] =
  [updated[index + 1], updated[index]];

  setProjects(updated);

  const orderedProjects =
  updated.map((p, i) => ({
    ...p,
    order: i
  }));

setProjects(orderedProjects);

await saveProjectOrder(
  orderedProjects
);
};

  return (

    <div style={styles.container}>

      <div style={styles.header}>

        <h2>Expertise Projects</h2>

        <button
          style={styles.addBtn}
          onClick={() => setShowForm(!showForm)}
        >
          Add Project
        </button>

      </div>

      {showForm && (

        <div style={styles.formCard}>

          <input
            style={styles.input}
            placeholder="Project Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input type="file" onChange={handleImage} />

          {form.image && (
            <img
              src={form.image}
              style={styles.preview}
            />
          )}

          <h3 style={{marginTop:20}}>
  Slider Images
</h3>

{form.secondaryImages.map((item, index) => (

  <div
    key={index}
    style={{
       border:"1px solid #ddd",
  padding:15,
  borderRadius:8,
  marginBottom:15,
    }}
  >

    <label
      style={{
        fontWeight:600
      }}
    >
      Image Uploader {index + 2}
    </label>

    <input
      type="file"
      onChange={(e)=>
        handleSliderImage(e,index)
      }
      style={{
        marginTop:10
      }}
    />

    {item.image && (

      <img
        src={item.image}
        style={{
          width:120,
          borderRadius:6,
          display:"block",
          marginTop:10
        }}
      />

    )}

    <input
      style={{
        ...styles.input,
        marginTop:10
      }}
      placeholder="Slider Name"
      value={item.title}
      onChange={(e)=>
        updateSliderField(
          index,
          "title",
          e.target.value
        )
      }
    />
<br></br>
    <textarea
          style={{
        ...styles.input,
        marginTop:10,
        minHeight:80
      }}
      placeholder="Slider Description"
      value={item.description}
      onChange={(e)=>
        updateSliderField(
          index,
          "description",
          e.target.value
        )
      }
    />


  </div>

))}

<button
  type="button"
  style={styles.addBtn}
  onClick={addSlider}
>
  Add More Slider
</button>

          <select
            style={styles.input}
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
          >

            <option value="">Select Category</option>

            {categories.map(c => (
              <option key={c}>{c}</option>
            ))}

          </select>

          <select
            style={styles.input}
            value={form.quality}
            onChange={(e) =>
              setForm({ ...form, quality: e.target.value })
            }
          >

            <option value="">Select Quality</option>

            {qualities.map(q => (
              <option key={q}>{q}</option>
            ))}

          </select>
             
             <input
  style={styles.input}
  placeholder="Project Tag Line"
  value={form.tagLine}
  onChange={(e) =>
    setForm({
      ...form,
      tagLine: e.target.value
    })
  }
/>
          <textarea
            style={{ ...styles.input, minHeight: 120 }}
            placeholder="Project Description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />

          <input
            style={styles.input}
            placeholder="Project Address"
            value={form.address}
            onChange={(e) =>
              setForm({ ...form, address: e.target.value })
            }
          />

          <input
            style={styles.input}
            placeholder="Meta Title"
            value={form.metaTitle}
            onChange={(e) =>
              setForm({ ...form, metaTitle: e.target.value })
            }
          />

          <textarea
            style={{ ...styles.input, minHeight: 80 }}
            placeholder="Meta Keywords"
            value={form.metaKeywords}
            onChange={(e) =>
              setForm({ ...form, metaKeywords: e.target.value })
            }
          />

          <textarea
  style={{ ...styles.input, minHeight: 80 }}
  placeholder="Meta Description"
  value={form.metaDescription}
  onChange={(e) =>
    setForm({ ...form, metaDescription: e.target.value })
  }
/>

          <button
  style={styles.submitBtn}
  onClick={submit}
>
  {editingId ? "Update Project" : "Submit"}
</button>

        </div>

      )}

      <table style={styles.table}>

        <thead>

          <tr>

            <th style={styles.th}>Image</th>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Category</th>
            <th style={styles.th}>Order</th>
            <th style={styles.th}>Action</th>

          </tr>

        </thead>

        <tbody>

          {projects.map((p,index) => (

            <tr key={p.id}>

              <td style={styles.td}>
                <img
                  src={p.imageUrl}
                  style={styles.thumb}
                />
              </td>

              <td style={styles.td}>
                {p.name}
              </td>

              <td style={styles.td}>
  {p.category}
</td>

<td style={styles.td}>

  <button
    onClick={() => moveUp(index)}
    style={{
      marginRight: 5,
      padding: "4px 8px"
    }}
  >
    ↑
  </button>

  <button
    onClick={() => moveDown(index)}
    style={{
      padding: "4px 8px"
    }}
  >
    ↓
  </button>

</td>

 <td style={styles.td}>

  <button
    style={{
      background: "#1976d2",
      color: "#fff",
      border: "none",
      padding: "6px 12px",
      borderRadius: 6,
      marginRight: 8,
      cursor: "pointer"
    }}
    onClick={() => editProject(p)}
  >
    Edit
  </button>

  <button
    style={styles.deleteBtn}
    onClick={() => remove(p.id)}
  >
    Delete
  </button>

</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

/* ================= CSS ================= */

const styles = {

container:{
padding:30,
background:"#f1f5f9",
minHeight:"100vh"
},

header:{
display:"flex",
justifyContent:"space-between",
marginBottom:20
},

addBtn:{
background:"#1976d2",
color:"#fff",
border:"none",
padding:"10px 18px",
borderRadius:6,
cursor:"pointer"
},

formCard:{
background:"#fff",
padding:20,
borderRadius:8,
marginBottom:20,
display:"grid",
gap:12,
maxWidth:500
},

input:{
padding:10,
borderRadius:6,
border:"1px solid #ccc"
},

preview:{
width:150,
borderRadius:6
},

secondaryPreview:{
display:"flex",
gap:10
},

smallPreview:{
width:60,
borderRadius:6
},

submitBtn:{
background:"green",
color:"#fff",
border:"none",
padding:10,
borderRadius:6,
cursor:"pointer"
},

table:{
width:"100%",
background:"#fff",
borderRadius:8
},

th:{
padding:14,
background:"#f5f5f5"
},

td:{
padding:14
},

thumb:{
width:70,
borderRadius:6
},

deleteBtn:{
background:"red",
color:"#fff",
border:"none",
padding:"6px 12px",
borderRadius:6,
cursor:"pointer"
}

};