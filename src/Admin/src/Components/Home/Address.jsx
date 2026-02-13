// @ts-nocheck
import React, { useEffect, useState } from "react";

export default function Address() {
  const [addresses, setAddresses] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    address: "",
    city: "",
    phone: "",
    status: "Active"
  });

  /* LOAD */
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("homeAddresses")) || [];
    setAddresses(saved);
  }, []);

  /* SUBMIT */
  const submit = () => {
    if (!form.address || !form.city || !form.phone) {
      alert("Please fill all fields");
      return;
    }

    const updated = [...addresses, form];
    setAddresses(updated);
    localStorage.setItem("homeAddresses", JSON.stringify(updated));

    setForm({
      address: "",
      city: "",
      phone: "",
      status: "Active"
    });
    setShowForm(false);
  };

  /* DELETE */
  const remove = (index) => {
    if (!window.confirm("Delete this address?")) return;

    const updated = addresses.filter((_, i) => i !== index);
    setAddresses(updated);
    localStorage.setItem("homeAddresses", JSON.stringify(updated));
  };

  /* STATUS TOGGLE */
  const toggleStatus = (index) => {
    const updated = addresses.map((a, i) =>
      i === index
        ? { ...a, status: a.status === "Active" ? "Hide" : "Active" }
        : a
    );

    setAddresses(updated);
    localStorage.setItem("homeAddresses", JSON.stringify(updated));
  };

  return (
    <div>
      {/* HEADER */}
      <div style={styles.header}>
        <h2>Address</h2>

        {!showForm && (
          <button style={styles.addBtn} onClick={() => setShowForm(true)}>
            Add
          </button>
        )}
      </div>

      {/* FORM */}
      {showForm && (
        <div style={styles.form}>
          <textarea
            placeholder="Address"
            value={form.address}
            onChange={(e) =>
              setForm({ ...form, address: e.target.value })
            }
            rows={3}
          />

          <input
            placeholder="City"
            value={form.city}
            onChange={(e) =>
              setForm({ ...form, city: e.target.value })
            }
          />

          <input
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value })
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
            <col style={{ width: "160px" }} />
            <col style={{ width: "180px" }} />
            <col style={{ width: "140px" }} />
            <col style={{ width: "120px" }} />
          </colgroup>

          <thead>
            <tr>
              <th style={styles.th}>Sr.No</th>
              <th style={styles.th}>Address</th>
              <th style={styles.th}>City</th>
              <th style={styles.th}>Phone Number</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>

          <tbody>
            {addresses.length === 0 ? (
              <tr>
                <td colSpan="6" style={styles.empty}>
                  No addresses added
                </td>
              </tr>
            ) : (
              addresses.map((a, i) => (
                <tr key={i}>
                  <td style={styles.td}>{i + 1}</td>
                  <td style={styles.td}>{a.address}</td>
                  <td style={styles.td}>{a.city}</td>
                  <td style={styles.td}>{a.phone}</td>

                  <td style={styles.td}>
                    <button
                      style={
                        a.status === "Active"
                          ? styles.active
                          : styles.inactive
                      }
                      onClick={() => toggleStatus(i)}
                    >
                      {a.status}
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
    borderRadius: 20
  },

  inactive: {
    background: "#ffebee",
    color: "#c62828",
    border: "none",
    padding: "6px 12px",
    borderRadius: 20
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
