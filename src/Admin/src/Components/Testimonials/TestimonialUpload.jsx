// @ts-nocheck
import React, { useState, useEffect } from "react";

import {
  getTestimonials,
  postTestimonial,
  deleteTestimonial
} from "../../../../network/AwsTestimonials";


export default function TestimonialUpload() {

  const [showForm, setShowForm] =
    useState(false);

  const [image, setImage] =
    useState(null);

  const [preview, setPreview] =
    useState("");

  const [text, setText] =
    useState("");

  const [author, setAuthor] =
    useState("");

  const [savedTestimonials, setSavedTestimonials] =
    useState([]);

  const [loading, setLoading] =
    useState(false);



  /* ================= LOAD TESTIMONIALS ================= */

  const loadTestimonials =
  async () => {

    try {

      setLoading(true);

      const data =
        await getTestimonials();

      setSavedTestimonials(data);

    }
    catch {

      alert("Failed to load testimonials");

    }
    finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    loadTestimonials();

  }, []);



  /* ================= IMAGE HANDLER ================= */

  const handleImageUpload =
  (e) => {

    const file =
      e.target.files[0];

    if (!file)
      return;

    const reader =
      new FileReader();

    reader.onloadend =
      () => {

        setPreview(
          reader.result
        );

        setImage(
          reader.result
        );

      };

    reader.readAsDataURL(file);

  };



  /* ================= SAVE TESTIMONIAL ================= */

  const handleSave =
  async () => {

    if (
      !image ||
      !text ||
      !author
    ) {

      alert("Fill all fields");

      return;

    }

    try {

      setLoading(true);

      await postTestimonial(

        author,

        text,

        image

      );

      alert("Saved successfully");

      setShowForm(false);

      setImage(null);

      setPreview("");

      setText("");

      setAuthor("");

      loadTestimonials();

    }
    catch {

      alert("Upload failed");

    }
    finally {

      setLoading(false);

    }

  };



  /* ================= DELETE TESTIMONIAL ================= */

  const handleDelete =
  async (id) => {

    if (!window.confirm(
      "Delete this testimonial?"
    ))
      return;

    try {

      await deleteTestimonial(id);

      alert("Deleted successfully");

      setSavedTestimonials(
        prev =>
        prev.filter(
          item =>
          item.id !== id
        )
      );

    }
    catch {

      alert("Delete failed");

    }

  };



  /* ================= UI ================= */

  return (

    <div style={styles.container}>

      {/* HEADER */}

      <div style={styles.header}>

        <h2>Testimonials</h2>

        <button
          style={styles.addBtn}
          onClick={() =>
            setShowForm(!showForm)
          }
        >

          {showForm
            ? "Close"
            : "+ Add Testimonial"}

        </button>

      </div>



      {/* FORM */}

      {showForm && (

        <div style={styles.formCard}>

          <label style={styles.uploadBox}>

            <input
              type="file"
              accept="image/*"
              hidden
              onChange={
                handleImageUpload
              }
            />

            {preview
            ?
              <img
                src={preview}
                style={styles.preview}
              />
            :
              "Click to Upload Image"
            }

          </label>



          <textarea

            placeholder="Enter testimonial text"

            value={text}

            onChange={(e) =>
              setText(
                e.target.value
              )
            }

            style={styles.input}

          />



          <input

            type="text"

            placeholder="Author name"

            value={author}

            onChange={(e) =>
              setAuthor(
                e.target.value
              )
            }

            style={styles.input}

          />



          <button

            style={styles.saveBtn}

            onClick={
              handleSave
            }

          >

            {loading
              ? "Saving..."
              : "Save Testimonial"}

          </button>

        </div>

      )}



      {/* TABLE */}

      <div style={styles.tableWrapper}>

        <table style={styles.table}>

          <thead>

            <tr>

              <th style={styles.th}>#</th>

              <th style={styles.th}>Preview</th>

              <th style={styles.th}>Author</th>

              <th style={styles.th}>Text</th>

              <th style={styles.th}>Action</th>

            </tr>

          </thead>

          <tbody>

            {loading
            ?
              <tr>
                <td colSpan="5"
                  style={styles.empty}
                >
                  Loading...
                </td>
              </tr>
            :
            savedTestimonials.length === 0
            ?
              <tr>
                <td colSpan="5"
                  style={styles.empty}
                >
                  No testimonials
                </td>
              </tr>
            :
              savedTestimonials.map(
                (item, index) => (

                <tr key={item.id}>

                  <td style={styles.td}>
                    {index + 1}
                  </td>

                  <td style={styles.td}>

                    <img
                      src={item.imageUrl}
                      style={styles.tableImage}
                    />

                  </td>

                  <td style={styles.td}>
                    {item.author}
                  </td>

                  <td style={styles.td}>
                    {item.text}
                  </td>

                  <td style={styles.td}>

                    <button
                      style={styles.deleteBtn}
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

      </div>

    </div>

  );

}



/* ================= STYLES ================= */

const styles = {

container: {
padding: 30,
background: "#f1f5f9"
},

header: {
display: "flex",
justifyContent: "space-between",
marginBottom: 20
},

addBtn: {
background: "#2563eb",
color: "#fff",
padding: "10px 16px",
border: "none",
borderRadius: 6,
cursor: "pointer"
},

formCard: {
background: "#fff",
padding: 20,
borderRadius: 10,
marginBottom: 20,
display: "flex",
flexDirection: "column",
gap: 10,
maxWidth: 500
},

uploadBox: {
border: "2px dashed #ccc",
padding: 20,
textAlign: "center",
cursor: "pointer"
},

preview: {
width: "100%"
},

input: {
padding: 10
},

saveBtn: {
background: "#3b82f6",
color: "#fff",
padding: 10,
border: "none",
borderRadius: 6
},

tableWrapper: {
background: "#fff"
},

table: {
width: "100%"
},

th: {
background: "#f5f5f5",
padding: 12
},

td: {
padding: 12
},

tableImage: {
width: 70,
height: 50,
objectFit: "cover"
},

deleteBtn: {
background: "#ef4444",
color: "#fff",
border: "none",
padding: "6px 12px"
},

empty: {
textAlign: "center",
padding: 20
}

};
