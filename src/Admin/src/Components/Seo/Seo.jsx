// @ts-nocheck
import React, { useEffect, useState } from "react";

export default function SEO() {
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    title: "",
    link: "",
    pageName: ""
  });

  const linkOptions = [
    "/home",
    "/about",
    "/expertise",
    "/news",
    "/clients",
    "/contact"
  ];

  const pageNames = [
    "Home",
    "About",
    "Expertise",
    "News",
    "Clients",
    "Contact"
  ];

  /* LOAD */
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("seoPages")) || [];
    setItems(saved);
  }, []);

  /* SUBMIT */
  const submit = () => {
    if (!form.title || !form.link || !form.pageName) {
      alert("Fill all fields");
      return;
    }

    const newItem = {
      ...form,
      created: new Date().toLocaleDateString()
    };

    const updated = [...items, newItem];
    setItems(updated);
    localStorage.setItem("seoPages", JSON.stringify(updated));

    setForm({ title: "", link: "", pageName: "" });
    setShowForm(false);
  };

  /* DELETE */
  const remove = (index) => {
    if (!window.confirm("Delete this SEO entry?")) return;

    const updated = items.filter((_, i) => i !== index);
    setItems(updated);
    localStorage.setItem("seoPages", JSON.stringify(updated));
  };

  return (
    <div>
      {/* HEADER */}
      <div style={styles.header}>
        <h2>SEO <span style={{ fontSize: 14, color: "#777" }}>Add / Edit Page / Delete</span></h2>

        {!showForm && (
          <button style={styles.addBtn} onClick={() => setShowForm(true)}>
            Add New
          </button>
        )}
      </div>

      {/* FORM */}
      {showForm && (
        <div style={styles.form}>
          <input
            placeholder="SEO Title"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
          />

          <select
            value={form.link}
            onChange={(e) =>
              setForm({ ...form, link: e.target.value })
            }
          >
            <option value="">Link to Page</option>
            {linkOptions.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>

          <select
            value={form.pageName}
            onChange={(e) =>
              setForm({ ...form, pageName: e.target.value })
            }
          >
            <option value="">Page Name</option>
            {pageNames.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>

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

      {/* TABLE */}
      <div style={styles.card}>
        <table style={styles.table}>
          <colgroup>
            <col style={{ width: "70px" }} />
            <col />
            <col style={{ width: "200px" }} />
            <col style={{ width: "160px" }} />
            <col style={{ width: "140px" }} />
            <col style={{ width: "120px" }} />
          </colgroup>

          <thead>
            <tr>
              <th style={styles.th}>S.No</th>
              <th style={styles.th}>Title</th>
              <th style={styles.th}>Link to page</th>
              <th style={styles.th}>Page Name</th>
              <th style={styles.th}>Created</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>

          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan="6" style={styles.empty}>
                  No SEO pages added
                </td>
              </tr>
            ) : (
              items.map((item, i) => (
                <tr key={i}>
                  <td style={styles.td}>{i + 1}</td>
                  <td style={styles.td}>{item.title}</td>
                  <td style={{ ...styles.td, color: "#1976d2" }}>
                    {item.link}
                  </td>
                  <td style={styles.td}>{item.pageName}</td>
                  <td style={styles.td}>{item.created}</td>

                  <td style={styles.td}>
                    <button
                      style={styles.delete}
                      onClick={() => remove(i)}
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

/* ---------------- STYLES ---------------- */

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

  card: {
    background: "#fff",
    borderRadius: 8,
    overflow: "hidden"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    tableLayout: "fixed"
  },

  th: {
    background: "#4c8fbf",
    color: "#fff",
    padding: "12px",
    fontSize: 14,
    textAlign: "left"
  },

  td: {
    padding: "14px",
    fontSize: 14,
    borderBottom: "1px solid #eee",
    wordBreak: "break-word"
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
