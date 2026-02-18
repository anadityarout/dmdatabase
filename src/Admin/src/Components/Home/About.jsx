// @ts-nocheck
import React, { useEffect, useState } from "react";

import {
  getAboutLeaders,
  postAboutLeader,
  deleteAboutLeader
} from "../../../../network/AwsAbout";


export default function About() {

  const [leaders, setLeaders] =
    useState([]);

  const [showForm, setShowForm] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [form, setForm] =
    useState({

      image: "",
      name: "",
      description: "",
      designation: ""

    });


  /* ===============================
     LOAD LEADERS
  =============================== */

  const loadLeaders =
    async () => {

    try {

      setLoading(true);

      const data =
        await getAboutLeaders();

      setLeaders(data);

    }
    catch (err) {

      console.error(err);

      alert(
        "Failed to load leaders"
      );

    }
    finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    loadLeaders();

  }, []);



  /* ===============================
     IMAGE SELECT
  =============================== */

  const handleImage =
    (e) => {

    const file =
      e.target.files[0];

    if (!file) return;

    const reader =
      new FileReader();

    reader.onloadend =
      () => {

        setForm({

          ...form,

          image:
            reader.result

        });

      };

    reader.readAsDataURL(
      file
    );

  };



  /* ===============================
     SUBMIT LEADER
  =============================== */

  const submitLeader =
    async () => {

    if (
      !form.image ||
      !form.name ||
      !form.description ||
      !form.designation
    )
    {
      alert(
        "Fill all fields"
      );

      return;
    }

    try {

      setLoading(true);

      await postAboutLeader(

        form.image,
        form.name,
        form.description,
        form.designation

      );

      alert(
        "Leader saved"
      );

      setForm({

        image: "",
        name: "",
        description: "",
        designation: ""

      });

      setShowForm(false);

      loadLeaders();

    }
    catch {

      alert(
        "Save failed"
      );

    }
    finally {

      setLoading(false);

    }

  };



  /* ===============================
     DELETE LEADER
  =============================== */

  const deleteLeader =
    async (id) => {

    if (!window.confirm(
      "Delete this leader?"
    ))
      return;

    try {

      await deleteAboutLeader(id);

      alert(
        "Leader deleted"
      );

      loadLeaders();

    }
    catch {

      alert(
        "Delete failed"
      );

    }

  };



  /* ===============================
     UI
  =============================== */

  return (

    <div>

      <h2 style={{
        marginBottom: 16
      }}>
        Home → About Leaders
      </h2>



      {/* ADD BUTTON */}

      {!showForm && (

        <button
          style={styles.addBtn}
          onClick={() =>
            setShowForm(true)
          }
        >
          + Add Leader
        </button>

      )}



      {/* FORM */}

      {showForm && (

        <div style={
          styles.formCard
        }>

          <input
            type="file"
            accept="image/*"
            onChange={
              handleImage
            }
          />

          {form.image && (

            <img
              src={form.image}
              style={
                styles.preview
              }
            />

          )}

          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) =>
              setForm({

                ...form,

                name:
                  e.target.value

              })
            }
          />

          <textarea
            placeholder="Description"
            rows={3}
            value={
              form.description
            }
            onChange={(e) =>
              setForm({

                ...form,

                description:
                  e.target.value

              })
            }
          />

          <input
            placeholder="Designation"
            value={
              form.designation
            }
            onChange={(e) =>
              setForm({

                ...form,

                designation:
                  e.target.value

              })
            }
          />


          <div>

            <button
              style={
                styles.submitBtn
              }
              onClick={
                submitLeader
              }
              disabled={
                loading
              }
            >
              {loading
                ? "Saving..."
                : "Submit"}
            </button>


            <button
              style={
                styles.cancelBtn
              }
              onClick={() =>
                setShowForm(false)
              }
            >
              Cancel
            </button>

          </div>

        </div>

      )}



      {/* TABLE */}

      <div style={
        styles.card
      }>

        <table style={
          styles.table
        }>

          <thead>

            <tr>

              <th style={
                styles.th
              }>
                No
              </th>

              <th style={
                styles.th
              }>
                Image
              </th>

              <th style={
                styles.th
              }>
                Name
              </th>

              <th style={
                styles.th
              }>
                Description
              </th>

              <th style={
                styles.th
              }>
                Designation
              </th>

              <th style={
                styles.th
              }>
                Action
              </th>

            </tr>

          </thead>



          <tbody>

            {loading ? (

              <tr>
                <td colSpan="6"
                  style={
                    styles.empty
                  }
                >
                  Loading...
                </td>
              </tr>

            )
            :
            leaders.length === 0
            ?
            (

              <tr>
                <td colSpan="6"
                  style={
                    styles.empty
                  }
                >
                  No data found
                </td>
              </tr>

            )
            :
            (

              leaders.map(
                (item, i) => (

                <tr key={
                  item.id
                }>

                  <td style={
                    styles.td
                  }>
                    {i + 1}
                  </td>

                  <td style={
                    styles.td
                  }>

                    <img
                      src={
                        item.imageUrl
                      }
                      style={
                        styles.thumb
                      }
                    />

                  </td>

                  <td style={
                    styles.td
                  }>
                    {item.name}
                  </td>

                  <td style={
                    styles.td
                  }>
                    {item.description}
                  </td>

                  <td style={
                    styles.td
                  }>
                    {item.designation}
                  </td>

                  <td style={
                    styles.td
                  }>

                    <button
                      style={
                        styles.deleteBtn
                      }
                      onClick={() =>
                        deleteLeader(
                          item.id
                        )
                      }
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

  addBtn: {

    background:
      "#1976d2",

    color:
      "#fff",

    border:
      "none",

    padding:
      "10px 16px",

    borderRadius: 6,

    cursor:
      "pointer",

    marginBottom: 20

  },


  formCard: {

    background:
      "#fff",

    padding: 20,

    borderRadius: 8,

    marginBottom: 20,

    maxWidth: 500,

    display:
      "grid",

    gap: 10

  },


  preview: {

    width: 120,

    borderRadius: 6

  },


  submitBtn: {

    background:
      "green",

    color:
      "#fff",

    padding:
      10,

    border:
      "none",

    marginRight:
      10

  },


  cancelBtn: {

    background:
      "gray",

    color:
      "#fff",

    padding:
      10,

    border:
      "none"

  },


  card: {

    background:
      "#fff",

    padding: 10

  },


  table: {

    width:
      "100%",

    borderCollapse:
      "collapse"

  },


  th: {

    background:
      "#f5f5f5",

    padding:
      12

  },


  td: {

    padding:
      12

  },


  thumb: {

    width: 60

  },


  deleteBtn: {

    background:
      "red",

    color:
      "#fff",

    padding:
      6,

    border:
      "none"

  },


  empty: {

    textAlign:
      "center",

    padding:
      20

  }

};
