// @ts-nocheck
import React, { useEffect, useState } from "react";

export default function ClientQuote() {
  const [quotes, setQuotes] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    description: "",
    author: "",
    status: "Show"
  });

  /* LOAD */
  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("homeClientQuotes")) || [];
    setQuotes(saved);
  }, []);

  /* SUBMIT */
  const submit = () => {
    if (!form.description || !form.author) {
      alert("Please fill all fields");
      return;
    }

    const updated = [...quotes, form];
    setQuotes(updated);
    localStorage.setItem(
      "homeClientQuotes",
      JSON.stringify(updated)
    );

    setForm({
      description: "",
      author: "",
      status: "Show"
    });
    setShowForm(false);
  };

  /* DELETE */
  const remove = (index) => {
    if (!window.confirm("Delete this quote?")) return;

    const updated = quotes.filter((_, i) => i !== index);
    setQuotes(updated);
    localStorage.setItem(
      "homeClientQuotes",
      JSON.stringify(updated)
    );
  };

  /* STATUS TOGGLE (Show / Hide) */
  const toggleStatus = (index) => {
    const updated = quotes.map((q, i) =>
      i === index
        ? { ...q, status: q.status === "Show" ? "Hide" : "Show" }
        : q
    );

    setQuotes(updated);
    localStorage.setItem(
      "homeClientQuotes",
      JSON.stringify(updated)
    );
  };

  return (
    <div>
      {/* HEADER */}
      <div style={styles.header}>
        <h2>Client Quotes</h2>

        {!showForm && (
          <button style={styles.addBtn} onClick={() => setShowForm(true)}>
            Add New Client Quote
          </button>
        )}
      </div>

      {/* FORM */}
      {showForm && (
        <div style={styles.form}>
          <textarea
            placeholder="Quote / Description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            rows={3}
          />

          <input
            placeholder="Author"
            value={form.author}
            onChange={(e) =>
              setForm({ ...form, author: e.target.value })
            }
          />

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
            <col style={{ width: "220px" }} />
            <col style={{ width: "140px" }} />
            <col style={{ width: "120px" }} />
          </colgroup>

          <thead>
            <tr>
              <th style={styles.th}>Sr.No</th>
              <th style={styles.th}>Quote</th>
              <th style={styles.th}>Author</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>

          <tbody>
            {quotes.length === 0 ? (
              <tr>
                <td colSpan="5" style={styles.empty}>
                  No client quotes added
                </td>
              </tr>
            ) : (
              quotes.map((q, i) => (
                <tr key={i}>
                  <td style={styles.td}>{i + 1}</td>
                  <td style={styles.td}>{q.description}</td>
                  <td style={styles.td}>{q.author}</td>

                  <td style={styles.td}>
                    <button
                      style={
                        q.status === "Show"
                          ? styles.active
                          : styles.inactive
                      }
                      onClick={() => toggleStatus(i)}
                    >
                      {q.status}
                    </button>
                  </td>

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
    borderBottom: "1px solid #eee",
    verticalAlign: "top"
  },

  active: {
    background: "#e8f5e9",
    color: "#2e7d32",
    border: "none",
    padding: "6px 12px",
    borderRadius: 20,
    cursor: "pointer"
  },

  inactive: {
    background: "#ffebee",
    color: "#c62828",
    border: "none",
    padding: "6px 12px",
    borderRadius: 20,
    cursor: "pointer"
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
