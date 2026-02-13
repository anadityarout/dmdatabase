// @ts-nocheck
import React, { useEffect, useState } from "react";
import axios from "axios";

// 🔥 YOUR AWS API
const API =
  "https://32t7lc1bph.execute-api.ap-south-1.amazonaws.com/team";

export default function Team() {
  const [team, setTeam] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    image: ""
  });

  /* ===============================
     LOAD TEAM FROM S3
  =============================== */
  const loadTeam = async () => {
    try {
      const res = await axios.get(API);

      const formatted = res.data.map((item, index) => ({
        _id: item.id,
        name:
          item.name?.split("_")[1]?.replace(".jpg", "") ||
          "Leader",
        imageUrl: item.imageUrl,
        position: index + 1
      }));

      setTeam(formatted);
    } catch (err) {
      console.error("Load error:", err);
    }
  };

  useEffect(() => {
    loadTeam();
  }, []);

  /* ===============================
     HANDLE IMAGE SELECT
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
     UPLOAD TO S3
  =============================== */
  const submit = async () => {
    if (!form.name || !form.image) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post(API, {
        name: form.name,
        base64: form.image,
        fileType: "image/jpeg"
      });

      alert("Uploaded Successfully");

      setForm({ name: "", image: "" });
      setShowForm(false);

      loadTeam();
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  /* ===============================
     DELETE FROM S3
  =============================== */
  /* ===============================
   DELETE FROM S3
================================ */
const remove = async (id) => {
  if (!window.confirm("Delete this member?")) return;

  try {
    // 🔥 Extract only file name
    const fileName = id.split("/")[1]; // removes "team/"

    await axios.delete(`${API}/${fileName}`);

    loadTeam();
  } catch (err) {
    console.error(err);
    alert("Delete failed");
  }
};


  return (
    <div>
      <div style={styles.header}>
        <h2>About → Team</h2>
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
          <input
            placeholder="Leader Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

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
              <th style={styles.th}>Leader</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>

          <tbody>
            {team.length === 0 ? (
              <tr>
                <td colSpan="3" style={styles.empty}>
                  No data
                </td>
              </tr>
            ) : (
              team.map((t, i) => (
                <tr key={t._id}>
                  <td style={styles.td}>{i + 1}</td>

                  <td style={styles.td}>
                    <div style={styles.nameCell}>
                      <img
                        src={t.imageUrl}
                        style={styles.thumb}
                        alt={t.name}
                      />
                      <span>{t.name}</span>
                    </div>
                  </td>

                  <td style={styles.td}>
                    <button
                      style={styles.delete}
                      onClick={() => remove(t._id)}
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
    maxWidth: 600
  },

  preview: {
    width: 100,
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

  nameCell: {
    display: "flex",
    alignItems: "center",
    gap: 10
  },

  thumb: {
    width: 40,
    height: 40,
    borderRadius: 6,
    objectFit: "cover",
    border: "1px solid #ddd"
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
