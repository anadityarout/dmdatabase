// @ts-nocheck
import React, { useEffect, useState } from "react";

import {
  getNewsImages,
  postNewsImage,
  deleteNewsImage,
  updateNewsImage
} from "../../../../network/AwsNewsImage";


export default function HomeNewsImage() {

  const [items, setItems] =
    useState([]);

  const [showForm, setShowForm] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const [previewImage, setPreviewImage] =
    useState(null);

  const [loading, setLoading] =
    useState(false);
    const [editingItem, setEditingItem] = useState(null);


  const [form, setForm] =
    useState({

      image: "",

      title: "",

      description: "",

      link: "",

      date: ""

    });



  /* ===============================
     LOAD ITEMS
  =============================== */

  const loadItems =
    async () => {

    try {

      setLoading(true);

      const data =
        await getNewsImages();

      setItems(data);

    }
    catch {

      alert(
        "Failed to load"
      );

    }
    finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    loadItems();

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
     SUBMIT ITEM
  =============================== */

  const submitItem =
    async () => {

    if (
      !form.image ||
      !form.title ||
      !form.description ||
      !form.date
    ) {

      alert(
        "Fill all fields"
      );

      return;

    }

    try {

      setLoading(true);

      if (editingItem) {

  await updateNewsImage(

    editingItem.id,

    form.image,

    form.title,

    form.description,

    form.link,

    form.date

  );

  alert("Updated Successfully");

} else {

  await postNewsImage(

    form.image,

    form.title,

    form.description,

    form.link,

    form.date

  );

  alert("Uploaded Successfully");

}

      setForm({

        image: "",

        title: "",

        description: "",

        link: "",

        date: ""

      });

      setShowForm(false);

      loadItems();
      setEditingItem(null);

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

  const replaceItem = (item) => {

  setEditingItem(item);

  setForm({

    image: item.imageUrl,

    title: item.title,

    description: item.description,

    link: item.link,

    date: item.date

  });

  setShowForm(true);

};

  /* ===============================
     DELETE ITEM
  =============================== */

  const deleteItem =
  async (id) => {

  if (!window.confirm(
    "Delete this item?"
  ))
    return;

  try {

    await deleteNewsImage(id);

    alert("Deleted successfully");

    // REMOVE from screen immediately
    setItems(prev =>
      prev.filter(item =>
        item.id !== id
      )
    );

  }
  catch {

    alert("Delete failed");

  }

};




  /* ===============================
     SEARCH FILTER
  =============================== */

  const filteredItems =
    items.filter(
      (item) =>

        item.title
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          )

        ||

        item.description
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          )

    );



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
          Home → News Images
        </h2>


        <div style={{
          display: "flex",
          gap: 10
        }}>

          <input

            placeholder="Search"

            value={
              search
            }

            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }

            style={
              styles.search
            }

          />


          {!showForm && (

            <button

              style={
                styles.addBtn
              }

              onClick={() =>
                setShowForm(true)
              }

            >
              Add
            </button>

          )}

        </div>

      </div>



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
              src={
                form.image
              }
              style={
                styles.preview
              }
            />

          )}


          <input

            placeholder="Title"

            value={
              form.title
            }

            onChange={(e) =>
              setForm({

                ...form,

                title:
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
  placeholder="Article Link"
  value={form.link}
  onChange={(e) =>
    setForm({
      ...form,
      link: e.target.value
    })
  }
/>


          <input

            type="date"

            value={
              form.date
            }

            onChange={(e) =>
              setForm({

                ...form,

                date:
                  e.target.value

              })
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
                submitItem
              }

            >
              {editingItem ? "Update" : "Submit"}
            </button>


            <button

              style={
                styles.cancelBtn
              }

              onClick={() => {

  setShowForm(false);

  setEditingItem(null);

  setForm({

    image: "",

    title: "",

    description: "",

    link: "",

    date: ""

  });

}}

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

              <th style={styles.th}>
                Sr.No
              </th>

              <th style={styles.th}>
                Image
              </th>

              <th style={styles.th}>
                Title
              </th>

              <th style={styles.th}>
                Description
              </th>

              <th style={styles.th}>
                Date
              </th>

              <th style={styles.th}>
                Action
              </th>

            </tr>

          </thead>


          <tbody>

            {loading
            ?
            (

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
            filteredItems.length === 0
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

              filteredItems.map(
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

                      onClick={() =>
                        setPreviewImage(
                          item.imageUrl
                        )
                      }

                    />

                  </td>


                  <td style={
                    styles.td
                  }>
                    {item.title}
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

                    <div style={{ display: "flex", gap: 10 }}>

  <button
    style={styles.editBtn}
    onClick={() => replaceItem(item)}
  >
    Edit
  </button>

  <button
    style={styles.deleteBtn}
    onClick={() => deleteItem(item.id)}
  >
    Delete
  </button>

</div>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>



      {/* IMAGE MODAL */}

      {previewImage && (

        <div

          style={
            styles.modal
          }

          onClick={() =>
            setPreviewImage(null)
          }

        >

          <img

            src={
              previewImage
            }

            style={
              styles.modalImg
            }

          />

        </div>

      )}

    </div>

  );

}



/* ===============================
   STYLES
=============================== */

const styles = {

/* same styles you already had */

header: {

display: "flex",

justifyContent:
"space-between",

marginBottom: 16

},

search: {

padding: 8,

borderRadius: 6,

border:
"1px solid #ccc"

},

addBtn: {

background:
"#1976d2",

color:
"#fff",

border:
"none",

padding: "8px 14px",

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

gap: 10

},

preview: {

width: 120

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
"100%"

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

width: 45,

cursor:
"pointer"

},

deleteBtn: {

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

},

modal: {

position:
"fixed",

inset: 0,

background:
"rgba(0,0,0,0.7)",

display:
"flex",

justifyContent:
"center",

alignItems:
"center"

},

modalImg: {

maxWidth:
"80%"

}

};
