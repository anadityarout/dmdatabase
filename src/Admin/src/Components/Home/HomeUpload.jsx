import React, { useEffect, useState } from "react";

import {
  getHomeSlides,
  postHomeSlide,
  deleteHomeSlide,
  toggleHomeSlide,
  replaceHomeSlide
} from "../../../../network/AwsHome";

export default function HomeUpload() {

  const [slides, setSlides] = useState([]);

  const [showForm, setShowForm] = useState(false);

  const [file, setFile] = useState(null);

  const [preview, setPreview] = useState(null);

  const [replacePreview, setReplacePreview] = useState(null);

  const [replaceKey, setReplaceKey] = useState(null);

  const [replaceFile, setReplaceFile] = useState(null);



  /* LOAD SLIDES */

  const loadSlides = async () => {

    try {

      const data =
        await getHomeSlides();

      setSlides(data);

    }
    catch (err) {

      console.error(err);

    }

  };

  useEffect(() => {

    loadSlides();

  }, []);



  /* SELECT IMAGE */

  const handleImageChange = (e) => {

    const img =
      e.target.files[0];

    if (!img) return;

    const reader =
      new FileReader();

    reader.onloadend = () => {

      setPreview(reader.result);

      setFile(reader.result);

    };

    reader.readAsDataURL(img);

  };



  /* UPLOAD */

  const handleAddSlide = async () => {

    if (!file) {

      alert("Upload image");

      return;

    }

    await postHomeSlide(file);

    alert("Slide uploaded");

    resetForm();

    loadSlides();

  };



  /* DELETE */

  const handleDeleteSlide = async (key) => {

    if (!window.confirm("Delete image?"))
      return;

    await deleteHomeSlide(key);

    alert("Deleted");

    loadSlides();

  };



  /* TOGGLE */

  const handleToggleSlide =
    async (key, status) => {

    const newStatus =
      status === "show"
        ? "hide"
        : "show";

    await toggleHomeSlide(
      key,
      newStatus
    );

    loadSlides();

  };



  /* OPEN REPLACE */

  const handleReplaceSlide = (key) => {

    const input =
      document.createElement("input");

    input.type = "file";

    input.accept = "image/*";

    input.onchange = (e) => {

      const file =
        e.target.files[0];

      const reader =
        new FileReader();

      reader.onloadend = () => {

        setReplacePreview(
          reader.result
        );

        setReplaceFile(
          reader.result
        );

        setReplaceKey(key);

      };

      reader.readAsDataURL(file);

    };

    input.click();

  };



  /* CONFIRM REPLACE */

  const confirmReplace = async () => {

    await replaceHomeSlide(
      replaceKey,
      replaceFile
    );

    alert("Image replaced");

    setReplacePreview(null);

    loadSlides();

  };



  /* RESET */

  const resetForm = () => {

    setFile(null);

    setPreview(null);

    setShowForm(false);

  };



  return (

    <div>

      <div style={styles.header}>

        <h2>
          Home Main Slider
        </h2>

        <button
          style={styles.addBtn}
          onClick={() =>
            setShowForm(true)
          }
        >
          Add Slide
        </button>

      </div>



      {/* ADD FORM */}

      {showForm && (

        <div style={styles.card}>

          <input
            type="file"
            onChange={
              handleImageChange
            }
          />

          {preview && (

            <img
              src={preview}
              style={
                styles.preview
              }
            />

          )}

          <br />

          <button
            style={styles.saveBtn}
            onClick={
              handleAddSlide
            }
          >
            Upload
          </button>

          <button
            style={
              styles.cancelBtn
            }
            onClick={
              resetForm
            }
          >
            Cancel
          </button>

        </div>

      )}



      {/* REPLACE PREVIEW MODAL */}

      {replacePreview && (

        <div style={styles.modal}>

          <div style={styles.modalBox}>

            <h3>
              Preview Replace Image
            </h3>

            <img
              src={replacePreview}
              style={{
                width: 300
              }}
            />

            <br /><br />

            <button
              style={
                styles.saveBtn
              }
              onClick={
                confirmReplace
              }
            >
              Confirm Replace
            </button>

            <button
              style={
                styles.cancelBtn
              }
              onClick={() =>
                setReplacePreview(null)
              }
            >
              Cancel
            </button>

          </div>

        </div>

      )}



      {/* TABLE */}

      <table style={styles.table}>

        <thead>

          <tr>

            <th style={styles.thTd}>
              No
            </th>

            <th style={styles.thTd}>
              Image
            </th>

            <th style={styles.thTd}>
              Status
            </th>

            <th style={styles.thTd}>
              Created
            </th>

            <th style={styles.thTd}>
              Action
            </th>

          </tr>

        </thead>



        <tbody>

          {slides.map(
            (slide, index) => (

            <tr key={slide.id}>

              <td style={styles.thTd}>
                {index + 1}
              </td>

              <td style={styles.thTd}>

                <img
                  src={
                    slide.imageUrl +
                    "?t=" +
                    Date.now()
                  }
                  style={
                    styles.tableImage
                  }
                />

              </td>



              <td style={styles.thTd}>

                <button
                  style={
                    slide.status === "show"
                      ? styles.showBtn
                      : styles.hideBtn
                  }
                  onClick={() =>
                    handleToggleSlide(
                      slide.id,
                      slide.status
                    )
                  }
                >
                  {slide.status}
                </button>

              </td>



              <td style={styles.thTd}>

                {new Date(
                  slide.createdAt
                ).toLocaleDateString()}

              </td>



              <td style={styles.thTd}>

                <button
                  style={
                    styles.replaceBtn
                  }
                  onClick={() =>
                    handleReplaceSlide(
                      slide.id
                    )
                  }
                >
                  Replace
                </button>

                <button
                  style={
                    styles.deleteBtn
                  }
                  onClick={() =>
                    handleDeleteSlide(
                      slide.id
                    )
                  }
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}



/* STYLES */

const styles = {

  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 20
  },

  addBtn: {
    background: "#1976d2",
    color: "#fff",
    border: "none",
    padding: 10,
    cursor: "pointer"
  },

  card: {
    padding: 20,
    background: "#fff",
    marginBottom: 20
  },

  preview: {
    width: 200,
    marginTop: 10
  },

  saveBtn: {
    background: "green",
    color: "#fff",
    padding: 10,
    border: "none"
  },

  cancelBtn: {
    background: "gray",
    color: "#fff",
    padding: 10,
    border: "none",
    marginLeft: 10
  },

  table: {
    width: "100%",
    borderCollapse: "collapse"
  },

  thTd: {
    border: "1px solid #ddd",
    padding: 10
  },

  tableImage: {
    width: 180
  },

  deleteBtn: {
    background: "red",
    color: "#fff",
    padding: 6,
    border: "none",
    marginLeft: 5
  },

  replaceBtn: {
    background: "#1976d2",
    color: "#fff",
    padding: 6,
    border: "none"
  },

  showBtn: {
    background: "green",
    color: "#fff",
    border: "none",
    padding: 6
  },

  hideBtn: {
    background: "gray",
    color: "#fff",
    border: "none",
    padding: 6
  },

  modal: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  modalBox: {
    background: "#fff",
    padding: 20
  }

};
