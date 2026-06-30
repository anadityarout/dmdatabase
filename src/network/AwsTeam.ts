// AwsTeam.ts

const API =
"https://32t7lc1bph.execute-api.ap-south-1.amazonaws.com/team";


/* ===============================
   GET TEAM
=============================== */
export const getTeam =
async () => {

  try {

    const res =
      await fetch(API);

    if (!res.ok)
      throw new Error("Failed to load team");

    return await res.json();

  }
  catch (err) {

    console.error("GET team error:", err);

    return [];

  }

};

/* ===============================
   UPDATE TEAM MEMBER
=============================== */

export const updateTeam =
async (data: any) => {

  try {

    const res =
      await fetch(API, {

        method: "POST",

        headers: {
          "Content-Type":
            "application/json"
        },

        body:
          JSON.stringify({

            action:
              "updateTeam",

            ...data

          })

      });

    if (!res.ok)
      throw new Error(
        "Update failed"
      );

    return await res.json();

  }
  catch (err) {

    console.error(
      "UPDATE team error:",
      err
    );

    throw err;

  }

};

/* ===============================
   POST TEAM MEMBER
=============================== */
export const postTeam =
async (
  name: string,
  base64: string,
  link?: string        // 🔥 NEW OPTIONAL LINK
) => {

  try {

    const res =
      await fetch(API, {

        method: "POST",

        headers: {
          "Content-Type":
            "application/json"
        },

        body:
          JSON.stringify({

            name,
            base64,
            link: link || "",   // 🔥 send empty if no link
            fileType:
              "image/jpeg"

          })

      });

    if (!res.ok)
      throw new Error("Upload failed");

    return await res.json();

  }
  catch (err) {

    console.error("POST team error:", err);

    throw err;

  }

};



/* ===============================
   DELETE TEAM MEMBER
=============================== */
export const deleteTeam =
async (
  id: string
) => {

  try {

    const fileName =
      encodeURIComponent(
        id.split("/")[1]
      );

    const res =
      await fetch(

        `${API}/${fileName}`,

        {
          method: "DELETE"
        }

      );

    if (!res.ok)
      throw new Error("Delete failed");

    return await res.json();

  }
  catch (err) {

    console.error("DELETE team error:", err);

    throw err;

  }

};

/* ===============================
   SAVE TEAM ORDER
=============================== */
export const saveTeamOrder =
async (team: any[]) => {

  try {

    const order =
      team.map(item => item._id);

    const res =
      await fetch(API, {

        method: "PUT",

        headers: {
          "Content-Type":
            "application/json"
        },

        body:
          JSON.stringify(order)

      });

    if (!res.ok)
      throw new Error("Save order failed");

    return await res.json();

  }
  catch (err) {

    console.error(
      "SAVE ORDER error:",
      err
    );

    throw err;

  }

};