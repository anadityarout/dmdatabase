// @ts-nocheck
import React, { useEffect, useState } from "react";

const API_URL =
  "https://32t7lc1bph.execute-api.ap-south-1.amazonaws.com/news-images";

export default function HomeNewsImage() {
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [previewImage, setPreviewImage] = useState(null);

  const [form, setForm] = useState({
    image: "",
    title: "",
    description: "",
    date: ""
  });

  /* ================= LOAD FROM AWS ================= */
  const loadItems = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setItems(data);
    } catch (err) {
      console.error("Failed to load news images", err);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  /* ================= IMAGE TO BASE64 ================= */
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm(prev => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  /* ================= SUBMIT TO AWS ================= */
  const submitItem = async () => {
    if (!form.image || !form.title || !form.description || !form.date) {
      alert("Please fill all fields");
      return;
    }

    try {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          base64: form.image,
          title: form.title,
          description: form.description,
          date: form.date,
          status: "Active"
        })
      });

      alert("Uploaded successfully");

      setForm({ image: "", title: "", description: "", date: "" });
      setShowForm(false);
      loadItems();

    } catch (err) {
      console.error("Upload error:", err);
    }
  };

  /* ================= DELETE ================= */
  const deleteItem = async (id) => {
    if (!window.confirm("Delete this item?")) return;

    try {
      await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      loadItems();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  /* ================= FILTER ================= */
  const filteredItems = items.filter(
    (item) =>
      item.title?.toLowerCase().includes(search.toLowerCase()) ||
      item.description?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div style={styles.header}>
        <h2>Home → News Images</h2>

        <div style={{ display: "flex", gap: 10 }}>
          <input
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.search}
          />

          {!showForm && (
            <button style={styles.addBtn} onClick={() => setShowForm(true)}>
              Add
            </button>
          )}
        </div>
      </div>

      {showForm && (
        <div style={styles.formCard}>
          <input type="file" onChange={handleImage} />

          {form.image && (
            <img src={form.image} alt="" style={styles.preview} />
          )}

          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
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
            type="date"
            value={form.date}
            onChange={(e) =>
              setForm({ ...form, date: e.target.value })
            }
          />

          <div style={{ display: "flex", gap: 10 }}>
            <button style={styles.submitBtn} onClick={submitItem}>
              Submit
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

      <div style={styles.card}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Sr.N.</th>
              <th style={styles.th}>Image</th>
              <th style={styles.th}>Title</th>
              <th style={styles.th}>Description</th>
              <th style={styles.th}>Date</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredItems.length === 0 ? (
              <tr>
                <td colSpan="6" style={styles.empty}>
                  No data found
                </td>
              </tr>
            ) : (
              filteredItems.map((item, i) => (
                <tr key={item.id}>
                  <td style={styles.td}>{i + 1}</td>

                  <td style={styles.td}>
                    <img
                      src={item.imageUrl}
                      alt=""
                      style={styles.thumb}
                      onClick={() => setPreviewImage(item.imageUrl)}
                    />
                  </td>

                  <td style={styles.td}>{item.title}</td>
                  <td style={styles.td}>{item.description}</td>
                  <td style={styles.td}>{item.date}</td>

                  <td style={styles.td}>
                    <button
                      style={styles.deleteBtn}
                      onClick={() => deleteItem(item.id)}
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

      {previewImage && (
        <div style={styles.modal} onClick={() => setPreviewImage(null)}>
          <img src={previewImage} style={styles.modalImg} />
        </div>
      )}
    </div>
  );
}

/* ---------------- STYLES (UNCHANGED) ---------------- */

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 16
  },
  search: {
    padding: "8px 10px",
    borderRadius: 6,
    border: "1px solid #ccc"
  },
  addBtn: {
    background: "#1976d2",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: 6,
    cursor: "pointer"
  },
  formCard: {
    background: "#fff",
    padding: 20,
    borderRadius: 8,
    marginBottom: 20,
    maxWidth: 600,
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
    borderCollapse: "collapse",
    tableLayout: "fixed"
  },
  th: {
    background: "#f5f7fa",
    padding: "14px 16px",
    fontSize: 14,
    fontWeight: 600,
    borderBottom: "1px solid #e0e0e0"
  },
  td: {
    padding: "16px",
    fontSize: 14,
    borderBottom: "1px solid #eee"
  },
  thumb: {
    width: 45,
    height: 45,
    objectFit: "cover",
    borderRadius: 6,
    border: "1px solid #ddd",
    cursor: "pointer"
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
    padding: 32,
    color: "#777"
  },
  modal: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.7)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999
  },
  modalImg: {
    maxWidth: "80%",
    maxHeight: "80%",
    borderRadius: 8
  }
};
