// AwsSeo.ts

const API =
"https://32t7lc1bph.execute-api.ap-south-1.amazonaws.com/seo";


/* ===============================
   GET SEO DATA
=============================== */

export const getSeoPages =
async () => {

  try {

    const res =
      await fetch(API);

    if (!res.ok)
      throw new Error(
        "Failed to fetch SEO"
      );

    return await res.json();

  }
  catch (err) {

    console.error(
      "GET SEO Error:",
      err
    );

    return [];

  }

};


/* ===============================
   SAVE SEO DATA
=============================== */

export const saveSeoPages =
async (data:any[]) => {

  try {

    const res =
      await fetch(API, {

        method: "POST",

        headers: {
          "Content-Type":
            "application/json"
        },

        body:
          JSON.stringify(data)

      });

    if (!res.ok)
      throw new Error(
        "Save SEO failed"
      );

    return await res.json();

  }
  catch (err) {

    console.error(
      "Save SEO Error:",
      err
    );

    throw err;

  }

};


/* ===============================
   DELETE SEO
=============================== */

export const deleteSeoPage =
async (index:number) => {

  try {

    const res =
      await fetch(API, {

        method: "DELETE",

        headers: {
          "Content-Type":
            "application/json"
        },

        body:
          JSON.stringify({
            index
          })

      });

    if (!res.ok)
      throw new Error(
        "Delete failed"
      );

    return await res.json();

  }
  catch (err) {

    console.error(
      "Delete SEO Error:",
      err
    );

    throw err;

  }

};