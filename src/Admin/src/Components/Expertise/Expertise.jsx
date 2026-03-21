// @ts-nocheck
import React, { useEffect, useState } from "react";

import {
  getExpertiseProjects,
  getUploadUrl,
  uploadFileToS3,
  saveExpertiseProject,
  deleteExpertiseProject
} from "../../../../network/AwsExpertise";
import { saveSeoPages, getSeoPages } from "../../../../network/AwsSeo";

export default function Expertise() {

  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
  name: "",
  image: "",
  secondaryImages: [],
  category: "",
  quality: "",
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
    setProjects(data);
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

  const handleSecondaryImages = async (e) => {

    const files = Array.from(e.target.files).slice(0, 5);

    const images = await Promise.all(
      files.map(compressImage)
    );

    setForm(prev => ({
      ...prev,
      secondaryImages: images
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

      for (let img of form.secondaryImages) {

        const sec = await getUploadUrl();

        const secFile = base64ToFile(
          img,
          "secondary.jpg"
        );

        await uploadFileToS3(
          sec.uploadUrl,
          secFile
        );

        secondaryUrls.push(sec.fileUrl);

      }

      /* SAVE PROJECT */

      await saveExpertiseProject({

        fileName: main.fileName,

        imageUrl: main.fileUrl,

        secondaryImages: secondaryUrls,

        name: form.name,

        category: form.category,

        quality: form.quality,

        description: form.description,

        address: form.address,

        metaTitle: form.metaTitle,

        metaKeywords: form.metaKeywords,

        metaDescription: form.metaDescription,   // ⭐ ADD

        status: form.status

      });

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

      setForm({
        name: "",
        image: "",
        secondaryImages: [],
        category: "",
        quality: "",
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

          <input
            type="file"
            multiple
            onChange={handleSecondaryImages}
          />

          <div style={styles.secondaryPreview}>
            {form.secondaryImages.map((img, i) => (
              <img
                key={i}
                src={img}
                style={styles.smallPreview}
              />
            ))}
          </div>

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
            Submit
          </button>

        </div>

      )}

      <table style={styles.table}>

        <thead>

          <tr>

            <th style={styles.th}>Image</th>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Category</th>
            <th style={styles.th}>Action</th>

          </tr>

        </thead>

        <tbody>

          {projects.map(p => (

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