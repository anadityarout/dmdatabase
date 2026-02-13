// @ts-nocheck
import React, { useEffect, useState } from "react";

const API_URL =
  "https://32t7lc1bph.execute-api.ap-south-1.amazonaws.com/news";

export default function HomeNews() {
  const [news, setNews] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [description, setDescription] = useState("");

  /* ================= LOAD NEWS FROM AWS ================= */
  const loadNews = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setNews(data);
    } catch (err) {
      console.error("Failed to load news", err);
    }
  };

  useEffect(() => {
    loadNews();
  }, []);

  /* ================= ADD NEWS ================= */
  const submitNews = async () => {
    if (!description.trim()) {
      alert("Please enter news description");
      return;
    }

    try {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description,
          date: new Date().toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
          }),
          status: "Active"
        })
      });

      setDescription("");
      setShowForm(false);
      loadNews(); // reload from AWS
    } catch (err) {
      console.error(err);
      alert("Failed to add news");
    }
  };

  /* ================= DELETE ================= */
  const deleteNews = async (id) => {
    if (!window.confirm("Delete this news?")) return;

    try {
      await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      loadNews(); // reload
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  /* ================= TOGGLE STATUS ================= */
  const toggleStatus = async (item) => {
    try {
      await fetch(`${API_URL}/${item._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: item.status === "Active" ? "Hide" : "Active"
        })
      });

      loadNews(); // reload
    } catch (err) {
      console.error(err);
      alert("Status update failed");
    }
  };

  return (
    <div>
      {/* HEADER */}
      <div style={styles.header}>
        <h2>Home → News</h2>

        {!showForm && (
          <button style={styles.addBtn} onClick={() => setShowForm(true)}>
            Add
          </button>
        )}
      </div>

      {/* FORM */}
      {showForm && (
        <div style={styles.formCard}>
          <textarea
            placeholder="Enter news description"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div style={{ display: "flex", gap: 10 }}>
            <button style={styles.submitBtn} onClick={submitNews}>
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

      {/* TABLE */}
      <div style={styles.card}>
        <table style={styles.table}>
          <colgroup>
            <col style={{ width: "70px" }} />
            <col />
            <col style={{ width: "140px" }} />
            <col style={{ width: "140px" }} />
            <col style={{ width: "100px" }} />
          </colgroup>

          <thead>
            <tr>
              <th style={styles.th}>Sr.N.</th>
              <th style={styles.th}>Description</th>
              <th style={styles.th}>Date</th>
              <th style={styles.th}>Status</th>
              <th style={{ ...styles.th, textAlign: "center" }}>
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {news.length === 0 ? (
              <tr>
                <td colSpan="5" style={styles.empty}>
                  No news added
                </td>
              </tr>
            ) : (
              news.map((item, i) => (
                <tr key={item._id}>
                  <td style={styles.td}>{i + 1}</td>

                  <td style={{ ...styles.td, lineHeight: 1.6 }}>
                    {item.description}
                  </td>

                  <td style={styles.td}>{item.date}</td>

                  <td style={styles.td}>
                    <button
                      style={
                        item.status === "Active"
                          ? styles.activeBtn
                          : styles.hideBtn
                      }
                      onClick={() => toggleStatus(item)}
                    >
                      {item.status}
                    </button>
                  </td>

                  <td style={{ ...styles.td, textAlign: "center" }}>
                    <button
                      style={styles.deleteBtn}
                      onClick={() => deleteNews(item._id)}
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
    textAlign: "left",
    fontSize: 14,
    fontWeight: 600,
    borderBottom: "1px solid #e0e0e0"
  },

  td: {
    padding: "16px",
    fontSize: 14,
    borderBottom: "1px solid #eee",
    verticalAlign: "top"
  },

  activeBtn: {
    background: "#e8f5e9",
    color: "#2e7d32",
    border: "none",
    padding: "6px 14px",
    borderRadius: 20,
    cursor: "pointer",
    fontSize: 13
  },

  hideBtn: {
    background: "#ffebee",
    color: "#c62828",
    border: "none",
    padding: "6px 14px",
    borderRadius: 20,
    cursor: "pointer",
    fontSize: 13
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
  }
};
