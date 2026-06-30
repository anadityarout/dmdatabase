// @ts-nocheck
import React, { useEffect, useState } from "react";

 import {
  getCategories,
  postCategory,
  deleteCategory,
  updateCategory
} from "../../../../network/AwsCategory";


export default function Category() {

  const [categories, setCategories] =
    useState([]);

  const [showForm, setShowForm] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

    const [editingId, setEditingId] =
  useState(null);

  const categoryOptions = [

    "Retail + Entertainment",

    "Hospitality",

    "Culture + Heritage",

    "Healthcare + Wellness",

    "Workplace",

    "Master Planning",

    "Residential",

    "Installations + Exhibitions"

  ];


  const [form, setForm] =
    useState({

      name: "",

      image: ""

    });


  /* ===============================
     LOAD CATEGORIES
  =============================== */

  const loadCategories =
    async () => {

    try {

      setLoading(true);

      const data =
        await getCategories();

      const formatted =
        data.map((item, index) => ({

          _id:
            item.id,

          name:
            item.name
              ?.replace(".jpg", "")
              ?.split("_")[1]
              ?.replace(/-/g, " "),

          imageUrl:
            item.imageUrl,

          position:
            index + 1

        }));

      setCategories(
        formatted
      );

    }
    catch {

      alert(
        "Failed to load categories"
      );

    }
    finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    loadCategories();

  }, []);



  /* ===============================
     IMAGE SELECT
  =============================== */

  const handleImage =
    (e) => {

    const file =
      e.target.files[0];

    if (!file)
      return;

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
     SUBMIT CATEGORY
  =============================== */

  const submit =
    async () => {

    if (!form.name ||
        !form.image)
    {

      alert(
        "Fill all fields"
      );

      return;

    }

    try {

      setLoading(true);

      if (editingId) {

  await updateCategory(
    editingId,
    form.image,
    form.name
  );

  alert("Category updated");

} else {

  await postCategory(
    form.image,
    form.name
  );

  alert("Category uploaded");

}

      setForm({

        name: "",

        image: ""

      });

      setShowForm(false);

      loadCategories();

    }
    catch {

      alert(
        "Upload failed"
      );

    }
    finally {

      setLoading(false);

    }

  };



  /* ===============================
     DELETE CATEGORY
  =============================== */

  const remove =
    async (key) => {

    if (!window.confirm(
      "Delete this category?"
    ))
      return;

    try {

      await deleteCategory(
        key
      );

      alert(
        "Deleted successfully"
      );

      loadCategories();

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

      <div style={
        styles.header
      }>

        <h2>
          Categories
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
            Add Category
          </button>

        )}

      </div>



      {/* FORM */}

      {showForm && (

        <div style={
          styles.form
        }>

          <select
            value={
              form.name
            }
            onChange={(e) =>
              setForm({

                ...form,

                name:
                  e.target.value

              })
            }
          >

            <option value="">
              Select Category
            </option>

            {categoryOptions.map(
              (c) => (

              <option key={c}>
                {c}
              </option>

            ))}

          </select>


          <input
            type="file"
            accept="image/*"
            onChange={
              handleImage
            }
          />


          {form.image && (

            <img
              src={
                form.image
              }
              style={
                styles.preview
              }
            />

          )}


          <div style={{
            display:
              "flex",

            gap: 10

          }}>

            <button
              style={
                styles.submit
              }
              onClick={
                submit
              }
            >
              {
  editingId
    ? "Update"
    : "Submit"
}
            </button>


            <button
              style={
                styles.cancel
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
                #
              </th>

              <th style={
                styles.th
              }>
                Name
              </th>

              <th style={
                styles.th
              }>
                Image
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

                <td colSpan="4"
                  style={
                    styles.empty
                  }
                >
                  Loading...
                </td>

              </tr>

            )
            :
            categories.length === 0
            ?
            (

              <tr>

                <td colSpan="4"
                  style={
                    styles.empty
                  }
                >
                  No categories found
                </td>

              </tr>

            )
            :
            (

              categories.map(
                (c, i) => (

                <tr key={
                  c._id
                }>

                  <td style={
                    styles.td
                  }>
                    {i + 1}
                  </td>

                  <td style={
                    styles.td
                  }>
                    {c.name}
                  </td>

                  <td style={
                    styles.td
                  }>

                    <img
                      src={
                        c.imageUrl
                      }
                      style={
                        styles.thumb
                      }
                    />

                  </td>

                  <td style={
                    styles.td
                  }>

                    <button
  style={styles.edit}
  onClick={() => {

    setForm({

      name: c.name,

      image: c.imageUrl

    });

    setEditingId(c._id);

    setShowForm(true);

  }}
>
  Edit
</button>

<button
  style={styles.delete}
  onClick={() =>
    remove(c._id)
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

form: {

background:
"#fff",

padding: 20,

borderRadius: 8,

marginBottom: 20,

display: "grid",

gap: 10,

maxWidth: 500

},

preview: {

width: 120

},

submit: {

background:
"green",

color:
"#fff",

padding: 10,

border:
"none"

},

cancel: {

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

width: "100%",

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

thumb: {

width: 60

},

delete: {

background:
"red",

color:
"#fff",

padding: 6,

border:
"none"

},

empty: {

textAlign:
"center",

padding: 20

}

};
