// @ts-nocheck
import React, { useEffect, useState } from "react";
import axios from "axios";

const API =
  "https://32t7lc1bph.execute-api.ap-south-1.amazonaws.com/about-leaders";

export default function About() {
  const [leaders, setLeaders] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    image: "",
    name: "",
    description: "",
    designation: ""
  });

  /* ================= LOAD FROM AWS ================= */
  const loadLeaders = async () => {
    try {
      const res = await axios.get(API);
      setLeaders(res.data);
    } catch (err) {
      console.error("Failed to load leaders", err);
    }
  };

  useEffect(() => {
    loadLeaders();
  }, []);

  /* ================= IMAGE UPLOAD ================= */
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm({ ...form, image: reader.result });
    };
    reader.readAsDataURL(file);
  };

  /* ================= SUBMIT ================= */
  const submitLeader = async () => {
    if (!form.image || !form.name || !form.description || !form.designation) {
      alert("Fill all fields");
      return;
    }

    try {
      setLoading(true);

      await axios.post(API, {
        imageBase64: form.image,
        name: form.name,
        description: form.description,
        designation: form.designation
      });

      setForm({
        image: "",
        name: "",
        description: "",
        designation: ""
      });

      setShowForm(false);
      loadLeaders();
    } catch (err) {
      console.error("Submit failed", err);
      alert("Failed to save leader");
    } finally {
      setLoading(false);
    }
  };

  /* ================= DELETE ================= */
  const deleteLeader = async (id) => {
    if (!window.confirm("Do you want to delete this leader?")) return;

    try {
      await axios.delete(`${API}/${id}`);
      loadLeaders();
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: 16 }}>Home → About</h2>

      {!showForm && (
        <button style={styles.addBtn} onClick={() => setShowForm(true)}>
          + Add New Leader
        </button>
      )}

      {/* ================= FORM ================= */}
      {showForm && (
        <div style={styles.formCard}>
          <input type="file" accept="image/*" onChange={handleImage} />

          {form.image && (
            <img src={form.image} alt="preview" style={styles.preview} />
          )}

          <input
            placeholder="Leader Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <textarea
            placeholder="Description"
            rows={3}
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />

          <input
            placeholder="Designation"
            value={form.designation}
            onChange={(e) =>
              setForm({ ...form, designation: e.target.value })
            }
          />

          <div style={{ display: "flex", gap: 10 }}>
            <button
              style={styles.submitBtn}
              onClick={submitLeader}
              disabled={loading}
            >
              {loading ? "Saving..." : "Submit"}
            </button>
            <button
              style={styles.cancelBtn}
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* ================= TABLE ================= */}
      <div style={styles.card}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>#</th>
              <th style={styles.th}>Image</th>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Description</th>
              <th style={styles.th}>Designation</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>

          <tbody>
            {leaders.length === 0 ? (
              <tr>
                <td colSpan="6" style={styles.empty}>
                  No data found
                </td>
              </tr>
            ) : (
              leaders.map((item, i) => (
                <tr key={item.id}>
                  <td style={styles.td}>{i + 1}</td>
                  <td style={styles.td}>
                    <img
                      src={item.imageUrl}
                      alt=""
                      style={styles.thumb}
                    />
                  </td>
                  <td style={styles.td}>{item.name}</td>
                  <td style={styles.td}>{item.description}</td>
                  <td style={styles.td}>{item.designation}</td>
                  <td style={styles.td}>
                    <button
                      style={styles.deleteBtn}
                      onClick={() => deleteLeader(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */
const styles = {
  addBtn: {
    background: "#1976d2",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: 6,
    cursor: "pointer",
    marginBottom: 20
  },
  formCard: {
    background: "#fff",
    padding: 20,
    borderRadius: 8,
    marginBottom: 20,
    maxWidth: 500,
    display: "grid",
    gap: 10,
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
  },
  preview: {
    width: 120,
    borderRadius: 6
  },
  submitBtn: {
    background: "#2e7d32",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: 6,
    cursor: "pointer"
  },
  cancelBtn: {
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
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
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
    borderBottom: "1px solid #eee",
    verticalAlign: "top"
  },
  thumb: {
    width: 50,
    borderRadius: 6
  },
  activeBtn: {
    background: "#e8f5e9",
    color: "#2e7d32",
    border: "none",
    padding: "6px 14px",
    borderRadius: 20,
    cursor: "pointer"
  },
  hideBtn: {
    background: "#ffebee",
    color: "#c62828",
    border: "none",
    padding: "6px 14px",
    borderRadius: 20,
    cursor: "pointer"
  },
  deleteBtn: {
    background: "#e53935",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: 6,
    cursor: "pointer"
  },
  empty: {
    textAlign: "center",
    padding: 30,
    color: "#777"
  }
};
