import React, { useEffect, useState } from "react";

const API_BASE =
  "https://32t7lc1bph.execute-api.ap-south-1.amazonaws.com";

export default function HomeUpload() {
  const [slides, setSlides] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  /* ================================
     LOAD SLIDES FROM AWS (GET)
  ================================= */
  const loadSlides = async () => {
    try {
      const res = await fetch(`${API_BASE}/home-slider`);
      const data = await res.json();
      setSlides(data);
    } catch (err) {
      console.error("Load error:", err);
    }
  };

  useEffect(() => {
    loadSlides();
  }, []);

  /* ================================
     IMAGE CHANGE → BASE64
  ================================= */
  const handleImageChange = (e) => {
    const img = e.target.files[0];
    if (!img) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
      setFile(reader.result);
    };
    reader.readAsDataURL(img);
  };

  /* ================================
     ADD SLIDE (POST AWS)
  ================================= */
  const handleAddSlide = async () => {
    if (!file) {
      alert("Please upload an image");
      return;
    }

    try {
      await fetch(`${API_BASE}/home-slider`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: "Home Slide",
          description: "Main slider image",
          imageBase64: file
        })
      });

      resetForm();
      loadSlides();
    } catch (err) {
      console.error("Upload error:", err);
    }
  };

  const resetForm = () => {
    setFile(null);
    setPreview(null);
    setShowForm(false);
  };

  return (
    <div>
      <div style={styles.header}>
        <h2>Home Main Slider</h2>
        <button style={styles.addBtn} onClick={() => setShowForm(true)}>
          Add New Slide
        </button>
      </div>

      {showForm && (
        <div style={styles.card}>
          <h3>Add New Slide</h3>

          <div style={styles.field}>
            <label>Slider Image</label>
            <input type="file" accept="image/*" onChange={handleImageChange} />
            {preview && <img src={preview} alt="" style={styles.preview} />}
          </div>

          <div style={styles.actions}>
            <button style={styles.saveBtn} onClick={handleAddSlide}>
              Save
            </button>
            <button style={styles.cancelBtn} onClick={resetForm}>
              Cancel
            </button>
          </div>
        </div>
      )}

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.thTd}>S.No</th>
            <th style={styles.thTd}>Slider Image</th>
            <th style={styles.thTd}>Status</th>
            <th style={styles.thTd}>Created</th>
          </tr>
        </thead>

        <tbody>
          {slides.map((slide, index) => (
            <tr key={slide.id}>
              <td style={styles.thTd}>{index + 1}</td>

              <td style={styles.thTd}>
                <img
                  src={slide.imageUrl}
                  alt=""
                  style={styles.tableImage}
                />
              </td>

              <td style={styles.thTd}>{slide.status}</td>

              <td style={styles.thTd}>
                {new Date(slide.createdAt).toLocaleDateString()}
              </td>
            </tr>
          ))}

          {slides.length === 0 && (
            <tr>
              <td colSpan="4" style={{ ...styles.thTd, textAlign: "center" }}>
                No slides added
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 20
  },
  addBtn: {
    background: "#1976d2",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: 4,
    cursor: "pointer"
  },
  card: {
    background: "#fff",
    padding: 20,
    borderRadius: 6,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    marginBottom: 25,
    maxWidth: 500
  },
  field: { marginBottom: 15 },
  preview: { marginTop: 10, width: 200, borderRadius: 4 },
  actions: { display: "flex", gap: 10 },
  saveBtn: {
    background: "#2e7d32",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: 4,
    cursor: "pointer"
  },
  cancelBtn: {
    background: "#9e9e9e",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: 4,
    cursor: "pointer"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: 20
  },
  thTd: {
    border: "1px solid #ddd",
    padding: 10
  },
  tableImage: {
    width: 180,
    borderRadius: 4
  }
};
