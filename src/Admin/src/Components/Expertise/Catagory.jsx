// @ts-nocheck
import React, { useEffect, useState } from "react";
import axios from "axios";

const API =
  "https://32t7lc1bph.execute-api.ap-south-1.amazonaws.com/categories";

export default function Category() {
  const [categories, setCategories] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const categoryOptions = [
    "Retail + Entertainment",
    "Hospitality",
    "Culture + Heritage",
    "Healthcare + Wellness",
    "Workplace",
    "Master Planning",
    "Residential",
    "Installations + Exhibitions"
  ];

  const [form, setForm] = useState({
    name: "",
    image: ""
  });

  /* ===============================
     LOAD CATEGORIES
  =============================== */
  const loadCategories = async () => {
    try {
      const res = await axios.get(API);

      const formatted = res.data.map((item, index) => ({
        _id: item.id, // full S3 key (categories/xxx.jpg)
        name:
          item.name?.split("_")[1]?.replace(".jpg", "") ||
          "Category",
        imageUrl: item.imageUrl,
        position: index + 1
      }));

      setCategories(formatted);
    } catch (err) {
      console.error("Load error:", err);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  /* ===============================
     HANDLE IMAGE
  =============================== */
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm({ ...form, image: reader.result });
    };
    reader.readAsDataURL(file);
  };

  /* ===============================
     SUBMIT
  =============================== */
  const submit = async () => {
    if (!form.name || !form.image) {
      alert("Fill all fields");
      return;
    }

    try {
      await axios.post(API, {
        name: form.name,
        base64: form.image,
        fileType: "image/jpeg"
      });

      alert("Uploaded Successfully");

      setShowForm(false);
      setForm({ name: "", image: "" });

      loadCategories();
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  /* ===============================
     DELETE CATEGORY
  =============================== */
  const remove = async (key) => {
    if (!window.confirm("Delete this category?")) return;

    try {
      await axios.delete(API, {
        params: { key } // send full S3 key
      });

      alert("Deleted Successfully");

      loadCategories();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  return (
    <div>
      <div style={styles.header}>
        <h2>Categories</h2>
        {!showForm && (
          <button
            style={styles.addBtn}
            onClick={() => setShowForm(true)}
          >
            Add
          </button>
        )}
      </div>

      {showForm && (
        <div style={styles.form}>
          <select
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          >
            <option value="">Select Category</option>
            {categoryOptions.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>

          <input type="file" onChange={handleImage} />

          {form.image && (
            <img src={form.image} style={styles.preview} />
          )}

          <div style={{ display: "flex", gap: 10 }}>
            <button style={styles.submit} onClick={submit}>
              Submit
            </button>
            <button
              style={styles.cancel}
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div style={styles.card}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>#</th>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Image</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>

          <tbody>
            {categories.map((c, i) => (
              <tr key={c._id}>
                <td style={styles.td}>{i + 1}</td>
                <td style={styles.td}>{c.name}</td>
                <td style={styles.td}>
                  <img
                    src={c.imageUrl}
                    style={styles.thumb}
                    alt={c.name}
                  />
                </td>
                <td style={styles.td}>
                  <button
                    style={styles.delete}
                    onClick={() => remove(c._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ===============================
   STYLES
=============================== */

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
    maxWidth: 500
  },
  preview: {
    width: 120,
    borderRadius: 6
  },
  submit: {
    background: "#2e7d32",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: 6
  },
  cancel: {
    background: "#9e9e9e",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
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
    padding: "14px",
    textAlign: "left",
    fontSize: 14,
    fontWeight: 600,
    borderBottom: "1px solid #e0e0e0"
  },
  td: {
    padding: "14px",
    fontSize: 14,
    borderBottom: "1px solid #eee"
  },
  thumb: {
    width: 60,
    height: 60,
    objectFit: "cover",
    borderRadius: 6,
    border: "1px solid #ddd"
  }
};
