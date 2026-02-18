// @ts-nocheck
import React, { useEffect, useState } from "react";

import {
  getNews,
  postNews,
  deleteNewsById,
  updateNewsStatus
} from "../../../../network/AwsNews";


export default function HomeNews() {

  const [news, setNews] =
    useState([]);

  const [showForm, setShowForm] =
    useState(false);

  const [description, setDescription] =
    useState("");

  const [loading, setLoading] =
    useState(false);



  /* ===============================
     LOAD NEWS
  =============================== */

  const loadNews =
    async () => {

    try {

      setLoading(true);

      const data =
        await getNews();

      setNews(data);

    }
    catch {

      alert(
        "Failed to load news"
      );

    }
    finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    loadNews();

  }, []);



  /* ===============================
     ADD NEWS
  =============================== */

  const submitNews =
    async () => {

    if (!description.trim())
    {

      alert(
        "Enter description"
      );

      return;

    }

    try {

      setLoading(true);

      await postNews(
        description
      );

      alert(
        "News added"
      );

      setDescription("");

      setShowForm(false);

      loadNews();

    }
    catch {

      alert(
        "Failed to add news"
      );

    }
    finally {

      setLoading(false);

    }

  };



  /* ===============================
     DELETE NEWS
  =============================== */

  const deleteNews =
    async (id) => {

    if (!window.confirm(
      "Delete this news?"
    ))
      return;

    try {

      await deleteNewsById(
        id
      );

      alert(
        "Deleted successfully"
      );

      loadNews();

    }
    catch {

      alert(
        "Delete failed"
      );

    }

  };



  /* ===============================
     TOGGLE STATUS
  =============================== */

  const toggleStatus =
    async (item) => {

    try {

      const newStatus =
        item.status === "Active"
          ? "Hide"
          : "Active";

      await updateNewsStatus(

        item._id,

        newStatus

      );

      loadNews();

    }
    catch {

      alert(
        "Status update failed"
      );

    }

  };



  /* ===============================
     UI
  =============================== */

  return (

    <div>

      {/* HEADER */}

      <div style={
        styles.header
      }>

        <h2>
          Home → News
        </h2>

        {!showForm && (

          <button
            style={
              styles.addBtn
            }
            onClick={() =>
              setShowForm(true)
            }
          >
            Add News
          </button>

        )}

      </div>



      {/* FORM */}

      {showForm && (

        <div style={
          styles.formCard
        }>

          <textarea

            placeholder=
              "Enter news description"

            rows={4}

            value={
              description
            }

            onChange={(e) =>
              setDescription(
                e.target.value
              )
            }

          />


          <div style={{
            display: "flex",
            gap: 10
          }}>

            <button
              style={
                styles.submitBtn
              }
              onClick={
                submitNews
              }
              disabled={
                loading
              }
            >
              Submit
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
                Sr.No
              </th>

              <th style={
                styles.th
              }>
                Description
              </th>

              <th style={
                styles.th
              }>
                Date
              </th>

              <th style={
                styles.th
              }>
                Status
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

                <td colSpan="5"
                  style={
                    styles.empty
                  }
                >
                  Loading...
                </td>

              </tr>

            )
            :
            news.length === 0
            ?
            (

              <tr>

                <td colSpan="5"
                  style={
                    styles.empty
                  }
                >
                  No news found
                </td>

              </tr>

            )
            :
            (

              news.map(
                (item, i) => (

                <tr key={
                  item._id
                }>

                  <td style={
                    styles.td
                  }>
                    {i + 1}
                  </td>

                  <td style={
                    styles.td
                  }>
                    {item.description}
                  </td>

                  <td style={
                    styles.td
                  }>
                    {item.date}
                  </td>

                  <td style={
                    styles.td
                  }>

                    <button

                      style={

                        item.status === "Active"
                          ? styles.activeBtn
                          : styles.hideBtn

                      }

                      onClick={() =>
                        toggleStatus(
                          item
                        )
                      }
                    >
                      {item.status}
                    </button>

                  </td>

                  <td style={
                    styles.td
                  }>

                    <button

                      style={
                        styles.deleteBtn
                      }

                      onClick={() =>
                        deleteNews(
                          item._id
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

header: {

display: "flex",

justifyContent:
"space-between",

marginBottom: 16

},

addBtn: {

background:
"#1976d2",

color:
"#fff",

border:
"none",

padding:
"8px 14px",

borderRadius: 6

},

formCard: {

background:
"#fff",

padding: 20,

borderRadius: 8,

marginBottom: 20,

display:
"grid",

gap: 10,

maxWidth: 600

},

submitBtn: {

background:
"green",

color:
"#fff",

padding: 10,

border:
"none"

},

cancelBtn: {

background:
"gray",

color:
"#fff",

padding: 10,

border:
"none"

},

card: {

background:
"#fff"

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

padding: 12

},

td: {

padding: 12

},

activeBtn: {

background:
"green",

color:
"#fff",

border:
"none",

padding: 6

},

hideBtn: {

background:
"gray",

color:
"#fff",

border:
"none",

padding: 6

},

deleteBtn: {

background:
"red",

color:
"#fff",

border:
"none",

padding: 6

},

empty: {

textAlign:
"center",

padding: 20

}

};
