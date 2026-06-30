// @ts-nocheck
import React,
{
  useEffect,
  useState
}
from "react";

import
{
  getTeam,
  postTeam,
  deleteTeam,
  saveTeamOrder
}
from "../../../../network/AwsTeam";


export default function Team()
{

  const [team, setTeam] =
    useState([]);

  const [showForm, setShowForm] =
    useState(false);
    const [editingId, setEditingId] =
  useState(null);

  const [form, setForm] =
    useState({
      name: "",
      image: "",
      link: ""   // 🔥 NEW
    });


  /* ================= LOAD TEAM ================= */

  const loadTeam =
  async () =>
  {

    try
    {

      const data =
        await getTeam();

      const formatted =
        data.map(
          (item, index) =>
          ({

            _id:
              item.id,

            name:
              item.id
              ?.split("_")[1]
              ?.replace(".jpg","")
              ?.replace(/-/g," ")
              || "Leader",

            imageUrl:
              item.imageUrl,

            position:
              index + 1

          })
        );

      setTeam(
        formatted
      );

    }
    catch
    {

      alert(
        "Failed to load team"
      );

    }

  };


  useEffect(() =>
  {

    loadTeam();

  }, []);



  /* ================= IMAGE SELECT ================= */

  const handleImage =
  (e) =>
  {

    const file =
      e.target.files[0];

    if (!file)
      return;

    const reader =
      new FileReader();

    reader.onloadend =
    () =>
    {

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

const editMember = (member) => {

  setEditingId(member._id);

  setForm({
    name: member.name || "",
    image: member.imageUrl || "",
    link: member.link || ""
  });

  setShowForm(true);

};

  /* ================= UPLOAD ================= */

  const submit =
  async () =>
  {

    // 🔥 LINK IS OPTIONAL
    if (
      !form.name ||
      !form.image
    )
    {

      alert(
        "Please enter name and image"
      );

      return;

    }

    try
    {

      if (editingId) {

  await deleteTeam(editingId);

}

await postTeam(

  form.name,
  form.image,
  form.link || ""

);

      alert(
        "Uploaded successfully"
      );

      setForm({

        name: "",
        image: "",
        link: ""

      });

      setShowForm(false);
      setEditingId(null);

      loadTeam();

    }
    catch
    {

      alert(
        "Upload failed"
      );

    }

  };



  /* ================= DELETE ================= */

  const remove =
  async (id) =>
  {

    if (!window.confirm(
      "Delete this member?"
    ))
      return;

    try
    {

      await deleteTeam(id);

      setTeam(prev =>
        prev.filter(
          item =>
          item._id !== id
        )
      );

      alert(
        "Deleted successfully"
      );

    }
    catch
    {

      alert(
        "Delete failed"
      );

    }

  };


const moveUp = async (index) => {

  if (index === 0)
    return;

  const updated = [...team];

  [updated[index - 1], updated[index]] =
  [updated[index], updated[index - 1]];

  setTeam(updated);

  try {

    await saveTeamOrder(updated);

  }
  catch {

    alert("Failed to save order");

  }

};

 const moveDown = async (index) => {

  if (index === team.length - 1)
    return;

  const updated = [...team];

  [updated[index], updated[index + 1]] =
  [updated[index + 1], updated[index]];

  setTeam(updated);

  try {

    await saveTeamOrder(updated);

  }
  catch {

    alert("Failed to save order");

  }

};
  /* ================= UI ================= */

  return (

    <div>

      <div style={styles.header}>

        <h2>
          About → Team
        </h2>

        {!showForm &&
        (
          <button
            style={styles.addBtn}
            onClick={() =>
              setShowForm(true)
            }
          >
            Add
          </button>
        )}

      </div>



      {showForm &&
      (

        <div style={styles.form}>

          {/* NAME */}
          <input
            placeholder="Leader Name"
            value={form.name}
            onChange={(e) =>
              setForm({

                ...form,

                name:
                  e.target.value

              })
            }
          />

          {/* 🔥 LINK INPUT */}
          <input
            placeholder="Leader Link (optional)"
            value={form.link}
            onChange={(e) =>
              setForm({

                ...form,

                link:
                  e.target.value

              })
            }
          />

          {/* IMAGE */}
          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
          />

          {form.image &&
          (
            <img
              src={form.image}
              style={styles.preview}
            />
          )}

          <div style={{
            display:"flex",
            gap:10
          }}>

            <button
  style={styles.submit}
  onClick={submit}
>
  {editingId
    ? "Update Member"
    : "Submit"}
</button>

            <button
              style={styles.cancel}
              onClick={() =>
                setShowForm(false)
              }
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

              <th style={styles.th}>
                #
              </th>

              <th style={styles.th}>
                Leader
              </th>

              <th style={styles.th}>
                Action
              </th>

            </tr>

          </thead>


          <tbody>

            {team.length === 0 ?

            (

              <tr>

                <td colSpan="3"
                  style={styles.empty}
                >
                  No data
                </td>

              </tr>

            )

            :

            (

              team.map((t,i)=>

              (

                <tr key={t._id}>

                  <td style={styles.td}>
                    {i+1}
                  </td>

                  <td style={styles.td}>

                    <div style={styles.nameCell}>

                      <img
                        src={t.imageUrl}
                        style={styles.thumb}
                      />

                      <span>
                        {t.name}
                      </span>

                    </div>

                  </td>

                  <td style={styles.td}>

  <button
    onClick={() => moveUp(i)}
    style={{
      marginRight: 5,
      padding: "4px 8px"
    }}
  >
    ↑
  </button>

  <button
    onClick={() => moveDown(i)}
    style={{
      marginRight: 10,
      padding: "4px 8px"
    }}
  >
    ↓
  </button>

  <button
  style={{
    background:"#1976d2",
    color:"#fff",
    padding:6,
    marginRight:8
  }}
  onClick={() => editMember(t)}
>
  Edit
</button>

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



/* ================= STYLES ================= */

const styles =
{
  header:{
    display:"flex",
    justifyContent:"space-between",
    marginBottom:16
  },
  addBtn:{
    background:"#1976d2",
    color:"#fff",
    border:"none",
    padding:"8px 14px"
  },
  form:{
    background:"#fff",
    padding:20,
    marginBottom:20,
    display:"flex",
    flexDirection:"column",
    gap:10
  },
  preview:{
    width:100
  },
  submit:{
    background:"green",
    color:"#fff",
    padding:8
  },
  cancel:{
    background:"gray",
    color:"#fff",
    padding:8
  },
  card:{
    background:"#fff"
  },
  table:{
    width:"100%"
  },
  th:{
    padding:14
  },
  td:{
    padding:14
  },
  nameCell:{
    display:"flex",
    gap:10,
    alignItems:"center"
  },
  thumb:{
    width:40,
    height:40,
    objectFit:"cover"
  },
  delete:{
    background:"red",
    color:"#fff",
    padding:6
  },
  empty:{
    textAlign:"center"
  }
};