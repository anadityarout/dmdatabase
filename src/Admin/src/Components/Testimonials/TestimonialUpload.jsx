// @ts-nocheck
import React, { useState, useEffect } from "react";

const API =
  "https://32t7lc1bph.execute-api.ap-south-1.amazonaws.com/testimonials";

export default function TestimonialUpload() {
  const [showForm, setShowForm] = useState(false);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [text, setText] = useState("");
  const [author, setAuthor] = useState("");
  const [savedTestimonials, setSavedTestimonials] = useState([]);

  /* ================= LOAD FROM AWS ================= */
  useEffect(() => {
    loadTestimonials();
  }, []);

  const loadTestimonials = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      setSavedTestimonials(data);
    } catch (err) {
      console.error("Error loading testimonials:", err);
    }
  };

  /* ================= IMAGE HANDLER ================= */
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
      setImage(reader.result); // base64
    };
    reader.readAsDataURL(file);
  };

  /* ================= SAVE TO AWS ================= */
  const handleSave = async () => {
    if (!image || !text || !author) {
      alert("Please fill all fields");
      return;
    }

    try {
      await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author,
          text,
          base64: image
        })
      });

      await loadTestimonials();

      setShowForm(false);
      setImage(null);
      setPreview("");
      setText("");
      setAuthor("");

    } catch (err) {
      console.error("Error saving testimonial:", err);
    }
  };

  /* ================= DELETE FROM AWS ================= */
  const handleDelete = async (id) => {
    try {
      await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      await loadTestimonials();

    } catch (err) {
      console.error("Error deleting testimonial:", err);
    }
  };

  return (
    <div style={styles.container}>

      {/* HEADER */}
      <div style={styles.header}>
        <h2 style={{ margin: 0 }}>Testimonials</h2>
        <button
          style={styles.addBtn}
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Close" : "+ Add Testimonial"}
        </button>
      </div>

      {/* FORM */}
      {showForm && (
        <div style={styles.formCard}>

          <label style={styles.uploadBox}>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              hidden
            />
            {preview ? (
              <img src={preview} alt="Preview" style={styles.preview} />
            ) : (
              <span>Click to Upload Image</span>
            )}
          </label>

          <textarea
            placeholder="Enter testimonial description"
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={styles.input}
          />

          <input
            type="text"
            placeholder="Author name"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            style={styles.input}
          />

          <button onClick={handleSave} style={styles.saveBtn}>
            Save Testimonial
          </button>

        </div>
      )}

      {/* TABLE */}
      {savedTestimonials.length > 0 && (
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>#</th>
                <th style={styles.th}>Preview</th>
                <th style={styles.th}>Author</th>
                <th style={styles.th}>Description</th>
                <th style={styles.th}>Action</th>
              </tr>
            </thead>
            <tbody>
              {savedTestimonials.map((item, index) => (
                <tr key={item.id} style={styles.row}>
                  <td style={styles.td}>{index + 1}</td>
                  <td style={styles.td}>
                    <img
                      src={item.imageUrl}
                      alt=""
                      style={styles.tableImage}
                    />
                  </td>
                  <td style={styles.td}>{item.author}</td>
                  <td style={styles.td}>{item.text}</td>
                  <td style={styles.td}>
                    <button
                      onClick={() => handleDelete(item.id)}
                      style={styles.deleteBtn}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  container: {
    padding: "30px",
    background: "#f1f5f9",
    minHeight: "100vh"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px"
  },
  addBtn: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600"
  },
  formCard: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    marginBottom: "30px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    maxWidth: "500px"
  },
  uploadBox: {
    border: "2px dashed #cbd5e1",
    padding: "20px",
    textAlign: "center",
    borderRadius: "8px",
    cursor: "pointer",
    color: "#64748b"
  },
  preview: {
    width: "100%",
    borderRadius: "6px"
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #cbd5e1"
  },
  saveBtn: {
    background: "#3b82f6",
    color: "#fff",
    border: "none",
    padding: "10px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600"
  },
  tableWrapper: {
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    overflow: "hidden"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    tableLayout: "fixed"
  },
  th: {
    background: "#f8fafc",
    padding: "14px",
    textAlign: "left",
    fontWeight: "600",
    borderBottom: "1px solid #e2e8f0"
  },
  td: {
    padding: "14px",
    borderBottom: "1px solid #f1f5f9",
    verticalAlign: "middle"
  },
  tableImage: {
    width: "70px",
    height: "50px",
    objectFit: "cover",
    borderRadius: "6px"
  },
  row: {
    transition: "0.2s"
  },
  deleteBtn: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer"
  }
};
