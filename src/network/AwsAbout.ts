// AwsAbout.ts

const API =
  "https://32t7lc1bph.execute-api.ap-south-1.amazonaws.com/about-leaders";


/* ===============================
   GET LEADERS
=============================== */
export const getAboutLeaders =
  async () => {

  const res =
    await fetch(API);

  if (!res.ok)
    throw new Error(
      "Failed to load leaders"
    );

  return await res.json();

};



/* ===============================
   POST LEADER
=============================== */
export const postAboutLeader =
  async (
    imageBase64: string,
    name: string,
    description: string,
    designation: string,
    linkedin: string
  ) => {

  const res =
    await fetch(API, {

      method: "POST",

      headers: {
        "Content-Type":
          "application/json"
      },

      body: JSON.stringify({

        imageBase64,
        name,
        description,
        designation,
        linkedin

      })

    });

  if (!res.ok)
    throw new Error(
      "Upload failed"
    );

  return await res.json();

};

/* ===============================
   UPDATE LEADER
=============================== */
export const updateAboutLeader =
  async (
    id: string,
    imageBase64: string,
    name: string,
    description: string,
    designation: string,
    linkedin: string
  ) => {

  const res =
    await fetch(
      `${API}/${id}`,
      {

        method: "PUT",

        headers: {
          "Content-Type":
            "application/json"
        },

        body: JSON.stringify({

          imageBase64,
          name,
          description,
          designation,
          linkedin

        })

      }
    );

  if (!res.ok)
    throw new Error(
      "Update failed"
    );

  return await res.json();

};

/* ===============================
   DELETE LEADER
=============================== */
export const deleteAboutLeader =
  async (id: string) => {

  const res =
    await fetch(
      `${API}/${id}`,
      {
        method: "DELETE"
      }
    );

  if (!res.ok)
    throw new Error(
      "Delete failed"
    );

  return await res.json();

};