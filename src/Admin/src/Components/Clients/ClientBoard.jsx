// @ts-nocheck
import React, { useEffect, useState } from "react";

 import {
  getClients,
  addClient,
  deleteClient,
  updateClient
} from "../../../../network/AwsClient";

export default function ClientBoard() {

  const [clients, setClients] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    link: "",
    category: "",
    logo: ""
  });

  const categories = [
    "brands & corporate",
    "govt. & nonprofit",
    "developers",
    "design partners"
  ];


  /* ================= LOAD CLIENTS ================= */

  const loadClients = async () => {

    try {

      const data =
        await getClients();

      const formatted =
        data.map(item => ({

          _id: item.id,
          name: item.name,
          link: item.link,
          category: item.category,
          imageUrl: item.imageUrl

        }));

      setClients(formatted);

    }
    catch (err) {

      console.error("Load error:", err);

    }

  };

  useEffect(() => {

    loadClients();

  }, []);



  /* ================= IMAGE SELECT ================= */

  const handleFileUpload = (e) => {

    const file =
      e.target.files[0];

    if (!file) return;

    const reader =
      new FileReader();

    reader.onloadend = () => {

      setForm({
        ...form,
        logo: reader.result
      });

    };

    reader.readAsDataURL(file);

  };

const handleReplace = (client) => {

  setEditingId(client._id);

  setForm({
    name: client.name,
    link: client.link,
    category: client.category,
    logo: client.imageUrl
  });

  setShowForm(true);
};

  /* ================= ADD CLIENT ================= */

  const handleSubmit = async () => {

    if (!form.name ||
        !form.link ||
        !form.category ||
        !form.logo) {

      alert("Please fill all fields");
      return;

    }

    try {

      if (editingId) {

  await updateClient(
    editingId,
    {
      name: form.name,
      link: form.link,
      category: form.category,
      base64: form.logo
    }
  );

  alert("Client replaced successfully");

} else {

  await addClient({

    name: form.name,
    link: form.link,
    category: form.category,
    base64: form.logo

  });

  alert("Client uploaded successfully");
}

      setForm({
        name: "",
        link: "",
        category: "",
        logo: ""
      });

      setShowForm(false);
      setEditingId(null);

      loadClients();

    }
    catch (err) {

      console.error(err);

      alert("Upload failed");

    }

  };



  /* ================= DELETE CLIENT ================= */

  const handleDelete = async (id) => {

    if (!window.confirm("Delete this client?"))
      return;

    try {

      await deleteClient(id);

      alert("Client deleted successfully");

      loadClients();

    }
    catch (err) {

      console.error("Delete error:", err);

      alert("Delete failed");

    }

  };



  /* ================= UI ================= */

  return (

    <div style={{ padding: "20px" }}>

      <h2>Client Board</h2>

      {!showForm && (

        <button
          onClick={() => {

            setShowForm(true);

            setForm({
              name: "",
              link: "",
              category: "",
              logo: ""
            });

          }}
          style={styles.addBtn}
        >
          + Add Client
        </button>

      )}


      {showForm && (

        <div style={styles.formBox}>

          <select
            value={form.category}
            onChange={(e)=>
              setForm({
                ...form,
                category:
                  e.target.value
              })
            }
          >

            <option value="">
              Select Category
            </option>

            {categories.map(cat=>(
              <option key={cat}>
                {cat}
              </option>
            ))}

          </select>


          <input
            type="text"
            placeholder="Client Name"
            value={form.name}
            onChange={(e)=>
              setForm({
                ...form,
                name:
                  e.target.value
              })
            }
          />


          <input
            type="text"
            placeholder="Website Link"
            value={form.link}
            onChange={(e)=>
              setForm({
                ...form,
                link:
                  e.target.value
              })
            }
          />


          <input
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
          />


          {form.logo && (

            <img
              src={form.logo}
              alt="Preview"
              style={{ width: "100px", marginTop: "10px" }}
            />

          )}


          <button
            onClick={handleSubmit}
            style={styles.saveBtn}
          >
            Save Client
          </button>

        </div>

      )}



      {/* ================= TABLE ================= */}

      <div style={{ marginTop: "30px" }}>

        <table style={styles.table}>

          <thead>
            <tr>
              <th style={styles.th}>SL No</th>
              <th style={styles.th}>Logo</th>
              <th style={styles.th}>Client Name</th>
              <th style={styles.th}>Category</th>
              <th style={styles.th}>Website</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>

          <tbody>

            {clients.length === 0 ?

              <tr>
                <td colSpan="6" style={styles.empty}>
                  No clients added yet
                </td>
              </tr>

            :

              clients.map((c, index) => (

                <tr key={c._id}>

                  <td style={styles.td}>
                    {index + 1}
                  </td>

                  <td style={styles.td}>
                    <img
                      src={c.imageUrl}
                      alt={c.name}
                      style={{ width: 60 }}
                    />
                  </td>

                  <td style={styles.td}>
                    {c.name}
                  </td>

                  <td style={styles.td}>
                    {c.category}
                  </td>

                  <td style={styles.td}>
                    <a
                      href={c.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#1976d2" }}
                    >
                      {c.link}
                    </a>
                  </td>

                  <td style={styles.td}>

  <button
    onClick={() => handleReplace(c)}
    style={{
      background: "#1976d2",
      color: "#fff",
      border: "none",
      padding: "6px 12px",
      borderRadius: "4px",
      cursor: "pointer",
      marginRight: "8px"
    }}
  >
    Replace
  </button>

  <button
    onClick={() =>
      handleDelete(c._id)
    }
    style={styles.deleteBtn}
  >
    Delete
  </button>

</td>

                </tr>

              ))

            }

          </tbody>

        </table>

      </div>

    </div>

  );

}



/* ================= STYLES ================= */

const styles = {

  addBtn: {
    background: "#111",
    color: "#fff",
    padding: "10px 18px",
    border: "none",
    cursor: "pointer",
    borderRadius: "4px"
  },

  formBox: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    maxWidth: "400px",
    marginBottom: "20px"
  },

  saveBtn: {
    background: "#2e7d32",
    color: "#fff",
    padding: "8px",
    border: "none",
    cursor: "pointer",
    borderRadius: "4px"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    background: "#fff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
  },

  th: {
    background: "#111",
    color: "#fff",
    padding: "12px",
    textAlign: "left"
  },

  td: {
    padding: "12px",
    borderBottom: "1px solid #eee"
  },

  deleteBtn: {
    background: "#e53935",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "4px",
    cursor: "pointer"
  },

  empty: {
    textAlign: "center",
    padding: "20px"
  }

};
