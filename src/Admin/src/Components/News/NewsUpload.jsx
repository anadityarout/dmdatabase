// @ts-nocheck
import React, { useEffect, useState } from "react";

const API =
  "https://32t7lc1bph.execute-api.ap-south-1.amazonaws.com/newspage";

export default function NewsUpload() {
  const [showForm, setShowForm] = useState(false);
  const [news, setNews] = useState([]);

  const [form, setForm] = useState({
    title: "",
    date: "",
    category: "awards",
    description: "",
    image: ""
  });

  /* ================= FETCH NEWS FROM AWS ================= */
  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      setNews(data);
    } catch (err) {
      console.error("Error fetching news:", err);
    }
  };

  /* ================= IMAGE TO BASE64 ================= */
  const onImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () =>
      setForm({ ...form, image: reader.result });
    reader.readAsDataURL(file);
  };

  /* ================= SAVE NEWS (UPLOAD TO S3) ================= */
  const saveNews = async () => {
    if (!form.title || !form.date || !form.category || !form.image) {
      alert("Please fill all required fields");
      return;
    }

    try {
      await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          date: form.date,
          category: form.category,
          description: form.description,
          base64: form.image
        })
      });

      alert("News Uploaded Successfully!");

      setForm({
        title: "",
        date: "",
        category: "awards",
        description: "",
        image: ""
      });

      setShowForm(false);
      fetchNews();

    } catch (err) {
      console.error("Upload error:", err);
    }
  };

  /* ================= DELETE NEWS ================= */
  const deleteNews = async (id) => {
    if (!window.confirm("Delete this news?")) return;

    try {
      await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      fetchNews();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  return (
    <div style={{ padding: 20 }}>

      {!showForm && (
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 15 }}>
          <h2>News (AWS S3)</h2>
          <button style={styles.addBtn} onClick={() => setShowForm(true)}>
            Add
          </button>
        </div>
      )}

      {/* ================= TABLE ================= */}
      {!showForm && (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>#</th>
              <th style={styles.th}>Title</th>
              <th style={styles.th}>Image</th>
              <th style={styles.th}>Category</th>
              <th style={styles.th}>Date</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>

          <tbody>
            {news.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ padding: 20, textAlign: "center" }}>
                  No news found
                </td>
              </tr>
            ) : (
              news.map((item, i) => (
                <tr key={item.id}>
                  <td style={styles.td}>{i + 1}</td>
                  <td style={styles.td}>{item.title}</td>

                  <td style={styles.td}>
                    <img
                      src={item.imageUrl}
                      height="50"
                      style={{ borderRadius: 6 }}
                      alt=""
                    />
                  </td>

                  <td style={styles.td}>{item.category}</td>
                  <td style={styles.td}>{item.date}</td>

                  <td style={styles.td}>
                    <button
                      style={styles.delBtn}
                      onClick={() => deleteNews(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}

      {/* ================= FORM ================= */}
      {showForm && (
        <div style={styles.formContainer}>
          <h2>Add News</h2>

          <input
            style={styles.input}
            placeholder="News Title"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
          />

          <input
            type="date"
            style={styles.input}
            value={form.date}
            onChange={(e) =>
              setForm({ ...form, date: e.target.value })
            }
          />

          <select
            style={styles.input}
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
          >
            <option value="awards">Awards</option>
            <option value="press & publications">
              Press & Publications
            </option>
          </select>

          <textarea
            style={styles.textarea}
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />

          <input
            type="file"
            style={{ marginBottom: 15 }}
            onChange={onImageChange}
          />

          <button style={styles.saveBtn} onClick={saveNews}>
            Save News
          </button>

          <button
            style={{ ...styles.saveBtn, marginLeft: 10, background: "#999" }}
            onClick={() => setShowForm(false)}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  addBtn: {
    background: "#0d6efd",
    color: "#fff",
    padding: "8px 16px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    background: "#fff"
  },
  th: {
    padding: "12px",
    background: "#f8f9fa",
    textAlign: "left"
  },
  td: {
    padding: "12px",
    borderBottom: "1px solid #eee"
  },
  delBtn: {
    background: "#dc3545",
    color: "#fff",
    padding: "5px 12px",
    borderRadius: "5px",
    border: "none",
    cursor: "pointer"
  },
  formContainer: {
    maxWidth: "900px",
    margin: "auto",
    background: "#fff",
    padding: "25px",
    borderRadius: "10px"
  },
  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    marginBottom: "12px"
  },
  textarea: {
    width: "100%",
    height: "120px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    padding: "10px",
    marginBottom: "12px"
  },
  saveBtn: {
    padding: "10px 24px",
    background: "#111",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
};
