// @ts-nocheck
import React, { useEffect, useState } from "react";
import axios from "axios";

const API =
  "https://32t7lc1bph.execute-api.ap-south-1.amazonaws.com/expertise-projects";

export default function Expertise() {
  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    image: "",
    secondaryImages: [],
    category: "",
    quality: "",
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

  /* ================= LOAD FROM AWS ================= */
  const loadProjects = async () => {
    try {
      const res = await axios.get(API);
      setProjects(res.data);
    } catch (err) {
      console.error("Load error:", err);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  /* ================= PRIMARY IMAGE ================= */
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm(prev => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  /* ================= SECONDARY IMAGES ================= */
  const handleSecondaryImages = async (e) => {
    const files = Array.from(e.target.files).slice(0, 5);

    const images = await Promise.all(
      files.map(
        file =>
          new Promise(resolve => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.readAsDataURL(file);
          })
      )
    );

    setForm(prev => ({
      ...prev,
      secondaryImages: images
    }));
  };

  /* ================= SUBMIT ================= */
  const submit = async () => {
    if (!form.name || !form.image || !form.category || !form.quality) {
      alert("Please fill all required fields");
      return;
    }

    try {
      await axios.post(API, {
        name: form.name,
        imageBase64: form.image,
        secondaryImages: form.secondaryImages,
        category: form.category,
        quality: form.quality,
        status: form.status
      });

      setForm({
        name: "",
        image: "",
        secondaryImages: [],
        category: "",
        quality: "",
        status: "Active"
      });

      setShowForm(false);
      loadProjects();
    } catch (err) {
      console.error("Submit error:", err);
      alert("Upload failed");
    }
  };

  /* ================= DELETE ================= */
  const remove = async (id) => {
    if (!id) {
      alert("ID not found. Check backend response.");
      return;
    }

    if (!window.confirm("Delete this project?")) return;

    try {
      await axios.delete(`${API}/${encodeURIComponent(id)}`);
      alert("Deleted Successfully");
      loadProjects();
    } catch (err) {
      console.error("Delete error:", err);
      alert("Delete Failed");
    }
  };

  return (
    <div>
      {/* HEADER */}
      <div style={styles.header}>
        <h2>Expertise Projects</h2>
        {!showForm && (
          <button style={styles.addBtn} onClick={() => setShowForm(true)}>
            Add New Project
          </button>
        )}
      </div>

      {/* FORM */}
      {showForm && (
        <div style={styles.form}>
          <input
            placeholder="Portfolio Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input type="file" onChange={handleImage} />
          {form.image && <img src={form.image} style={styles.preview} alt="" />}

          <input type="file" multiple onChange={handleSecondaryImages} />
          <div style={styles.multiPreview}>
            {form.secondaryImages.map((img, i) => (
              <img key={i} src={img} style={styles.preview} alt="" />
            ))}
          </div>

          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option value="">Select Category</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>

          <select
            value={form.quality}
            onChange={(e) => setForm({ ...form, quality: e.target.value })}
          >
            <option value="">Image Quality</option>
            {qualities.map((q) => (
              <option key={q}>{q}</option>
            ))}
          </select>

          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option>Active</option>
            <option>Hide</option>
          </select>

          <div style={{ display: "flex", gap: 10 }}>
            <button style={styles.submit} onClick={submit}>
              Submit
            </button>
            <button style={styles.cancel} onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* TABLE */}
      <div style={styles.card}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Sr</th>
              <th style={styles.th}>Image</th>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Category</th>
              <th style={styles.th}>Quality</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>

          <tbody>
            {projects.length === 0 ? (
              <tr>
                <td colSpan="7" style={styles.empty}>
                  No projects added
                </td>
              </tr>
            ) : (
              projects.map((p, i) => {
                const projectId = p.id || p.projectId || p._id;

                return (
                  <tr key={projectId}>
                    <td style={styles.td}>{i + 1}</td>
                    <td style={styles.td}>
                      <img src={p.imageBase64} style={styles.thumb} alt="" />
                    </td>
                    <td style={styles.td}>{p.name}</td>
                    <td style={styles.td}>{p.category}</td>
                    <td style={styles.td}>{p.quality}</td>
                    <td style={styles.td}>{p.status}</td>
                    <td style={styles.td}>
                      <button
                        style={styles.delete}
                        onClick={() => remove(projectId)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 16
  },
  addBtn: {
    background: "#1976d2",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: 6,
    cursor: "pointer"
  },
  form: {
    background: "#fff",
    padding: 20,
    borderRadius: 8,
    marginBottom: 20,
    display: "grid",
    gap: 10,
    maxWidth: 600
  },
  preview: {
    width: 120,
    borderRadius: 6
  },
  multiPreview: {
    display: "flex",
    gap: 10,
    flexWrap: "wrap"
  },
  submit: {
    background: "#2e7d32",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: 6,
    cursor: "pointer"
  },
  cancel: {
    background: "#9e9e9e",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: 6,
    cursor: "pointer"
  },
  card: {
    background: "#fff",
    borderRadius: 8,
    overflow: "hidden"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse"
  },
  th: {
    background: "#f5f7fa",
    padding: 14,
    borderBottom: "1px solid #e0e0e0",
    textAlign: "left"
  },
  td: {
    padding: 14,
    borderBottom: "1px solid #eee"
  },
  thumb: {
    width: 50,
    borderRadius: 6
  },
  delete: {
    background: "#e53935",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: 6,
    cursor: "pointer"
  },
  empty: {
    textAlign: "center",
    padding: 30,
    color: "#777"
  }
};
