// @ts-nocheck
import React, { useEffect, useState } from "react";

 import {
  getNews,
  addNews,
  deleteNews,
  updateNews
} from "../../../../network/AwsNewsUpload";
export default function NewsUpload() {

  const [showForm, setShowForm] = useState(false);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    date: "",
    category: "awards",
    description: "",
    published:"",
    link: "",
    image: ""
  });

  /* ================= FETCH NEWS ================= */

  const fetchNews = async () => {

    try {

      setLoading(true);

      const data = await getNews();

      setNews(data);

    }
    catch (err) {

      console.error("Fetch error:", err);

    }
    finally {

      setLoading(false);

    }

  };

  useEffect(() => {
    fetchNews();
  }, []);


  /* ================= IMAGE COMPRESS ================= */

  const onImageChange = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = (event) => {

      const img = new Image();

      img.onload = () => {

        const canvas = document.createElement("canvas");

        const MAX_WIDTH = 1200;
        const scale = MAX_WIDTH / img.width;

        canvas.width = MAX_WIDTH;
        canvas.height = img.height * scale;

        const ctx = canvas.getContext("2d");

        ctx.drawImage(
          img,
          0,
          0,
          canvas.width,
          canvas.height
        );

        const compressed =
          canvas.toDataURL(
            "image/jpeg",
            0.75
          );

        setForm({
          ...form,
          image: compressed
        });

      };

      img.src = event.target.result;

    };

    reader.readAsDataURL(file);

  };
 
const handleReplace = (item) => {

  setEditingId(item.id);

  setForm({
    title: item.title || "",
    date: item.date || "",
    category: item.category || "awards",
    description: item.description || "",
    published: item.published || "",
    link: item.link || "",
    image: item.imageUrl || ""
  });

  setShowForm(true);

};
  /* ================= SAVE NEWS ================= */

  const saveNews = async () => {

    if (!form.title ||
        !form.date ||
        !form.category ||
        !form.image) {

      alert("Please fill all required fields");
      return;

    }

    try {

      setLoading(true);

      if (editingId) {

  await updateNews(
    editingId,
    {
      title: form.title,
      date: form.date,
      category: form.category,
      description: form.description,
      published: form.published || "",
      link: form.link || "",
      base64: form.image
    }
  );

  alert("News Updated Successfully");

} else {

  await addNews({

    title: form.title,
    date: form.date,
    category: form.category,
    description: form.description,
    published: form.published || "",
    link: form.link || "",
    base64: form.image

  });

  alert("News Uploaded Successfully");
}

      setForm({
        title: "",
        date: "",
        category: "awards",
        description: "",
        published: "",
        link: "",
        image: ""
      });

      setShowForm(false);
      setEditingId(null);

      fetchNews();

    }
    catch (err) {

      console.error("Upload error:", err);

      alert("Upload failed");

    }
    finally {

      setLoading(false);

    }

  };


  /* ================= DELETE ================= */

  const handleDelete = async (id) => {

    if (!window.confirm("Delete this news?"))
      return;

    try {

      setLoading(true);

      await deleteNews(id);

      fetchNews();

    }
    catch (err) {

      console.error("Delete error:", err);

      alert("Delete failed");

    }
    finally {

      setLoading(false);

    }

  };


  /* ================= UI ================= */

  return (

    <div style={{ padding: 20 }}>

      {!showForm && (

        <div style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 15
        }}>

          <h2>News (AWS S3)</h2>

          <button
            style={styles.addBtn}
            onClick={() =>
              setShowForm(true)
            }
          >
            Add
          </button>

        </div>

      )}


      {loading && (
        <div style={{ marginBottom: 15 }}>
          Loading...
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

            {news.length === 0 ?

              <tr>
                <td colSpan="6"
                    style={{ padding:20,
                             textAlign:"center" }}>
                  No news found
                </td>
              </tr>

            :

              news.map((item,i)=>(

                <tr key={item.id}>

                  <td style={styles.td}>
                    {i+1}
                  </td>

                  <td style={styles.td}>
                    {item.title}
                  </td>

                  <td style={styles.td}>
                    <img
                      src={item.imageUrl}
                      height="60"
                      style={{ borderRadius:6 }}
                      alt=""
                    />
                  </td>

                  <td style={styles.td}>
                    {item.category}
                  </td>

                  <td style={styles.td}>
                    {item.date}
                  </td>

                 <td style={styles.td}>

  <button
    style={{
      background:"#0d6efd",
      color:"#fff",
      padding:"5px 12px",
      borderRadius:"5px",
      border:"none",
      cursor:"pointer",
      marginRight:"8px"
    }}
    onClick={() =>
      handleReplace(item)
    }
  >
    Edit
  </button>

  <button
    style={styles.delBtn}
    onClick={() =>
      handleDelete(item.id)
    }
  >
    Delete
  </button>

</td>

                </tr>

              ))

            }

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
            onChange={(e)=>
              setForm({
                ...form,
                title:e.target.value
              })
            }
          />

          <input
            type="date"
            style={styles.input}
            value={form.date}
            onChange={(e)=>
              setForm({
                ...form,
                date:e.target.value
              })
            }
          />

          <select
            style={styles.input}
            value={form.category}
            onChange={(e)=>
              setForm({
                ...form,
                category:e.target.value
              })
            }
          >
            <option value="awards">
              Awards
            </option>
            <option value="press & publications">
              Press & Publications
            </option>
          </select>

          <textarea
            style={styles.textarea}
            placeholder="Description"
            value={form.description}
            onChange={(e)=>
              setForm({
                ...form,
                description:e.target.value
              })
            }
          />
           <textarea
            style={styles.textarea}
            placeholder="Published"
            value={form.published}
            onChange={(e)=>
              setForm({
                ...form,
                published:e.target.value
              })
            }
          />

          <input
            style={styles.input}
            placeholder="Optional Link (https://...)"
            value={form.link}
            onChange={(e)=>
              setForm({
                ...form,
                link:e.target.value
              })
            }
          />

          <input
            type="file"
            onChange={onImageChange}
          />

          <button
  style={styles.saveBtn}
  onClick={saveNews}
>
  {editingId ? "Update News" : "Save News"}
</button>

          <button
            style={{
              ...styles.saveBtn,
              marginLeft:10,
              background:"#999"
            }}
            onClick={() =>
              setShowForm(false)
            }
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