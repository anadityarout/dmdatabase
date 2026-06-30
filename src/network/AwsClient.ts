// AwsClient.ts

const API =
  "https://32t7lc1bph.execute-api.ap-south-1.amazonaws.com/client";


/* ===============================
   GET CLIENTS
=============================== */
export const getClients = async () => {

  try {

    const res =
      await fetch(API);

    if (!res.ok)
      throw new Error("Failed to fetch clients");

    return await res.json();

  }
  catch (err) {

    console.error("GET Clients Error:", err);

    return [];

  }

};



/* ===============================
   ADD CLIENT
=============================== */
export const addClient = async (

  client: {
    name: string,
    link: string,
    category: string,
    base64: string
  }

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

            name: client.name,
            link: client.link,
            category: client.category,
            base64: client.base64,
            fileType: "image/jpeg"

          })

      });

    if (!res.ok)
      throw new Error("Upload failed");

    return await res.json();

  }
  catch (err) {

    console.error("Add Client Error:", err);

    throw err;

  }

};


/* ===============================
   UPDATE CLIENT
=============================== */
export const updateClient = async (
  oldId: string,
  client: {
    name: string,
    link: string,
    category: string,
    base64: string
  }
) => {

  try {

    const res = await fetch(API, {

      method: "PUT",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({

        oldId,

        name: client.name,
        link: client.link,
        category: client.category,
        base64: client.base64

      })

    });

    if (!res.ok)
      throw new Error("Update failed");

    return await res.json();

  }
  catch (err) {

    console.error("Update Client Error:", err);

    throw err;

  }

};
/* ===============================
   DELETE CLIENT
=============================== */
/* ===============================
   DELETE CLIENT
=============================== */
export const deleteClient = async (
  id: string
) => {

  try {

    const res =
      await fetch(
        `${API}?id=${id}`,   // ❌ NO encodeURIComponent
        {
          method: "DELETE"
        }
      );

    if (!res.ok)
      throw new Error("Delete failed");

    return await res.json();

  }
  catch (err) {

    console.error("Delete Client Error:", err);
    throw err;

  }

};

