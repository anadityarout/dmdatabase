// AwsCategory.ts

const API =
  "https://32t7lc1bph.execute-api.ap-south-1.amazonaws.com/categories";


/* ===============================
   GET CATEGORIES
=============================== */
export const getCategories =
async () => {

  try {

    const res =
      await fetch(API);

    if (!res.ok)
      throw new Error(
        "Failed to load categories"
      );

    const data =
      await res.json();

    return data;

  }
  catch (err) {

    console.error(err);

    return [];

  }

};


/* ===============================
   POST CATEGORY
=============================== */
export const postCategory =
async (
  imageBase64: string,
  name: string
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

            base64:
              imageBase64,

            fileType:
              "image/jpeg"

          })

      });

    if (!res.ok)
      throw new Error(
        "Upload failed"
      );

    return await res.json();

  }
  catch (err) {

    console.error(err);

    throw err;

  }

};

/* ===============================
UPDATE CATEGORY
=============================== */
export const updateCategory =
async (
key: string,
imageBase64: string,
name: string
) => {

const res =
await fetch(


  `${API}?key=${encodeURIComponent(key)}`,

  {

    method: "PUT",

    headers: {
      "Content-Type":
        "application/json"
    },

    body:
      JSON.stringify({

        name,

        base64:
          imageBase64,

        fileType:
          "image/jpeg"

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
   DELETE CATEGORY
=============================== */
export const deleteCategory =
async (key: string) => {

  try {

    const res =
      await fetch(

        `${API}?key=${encodeURIComponent(key)}`,

        {
          method: "DELETE"
        }

      );

    if (!res.ok)
      throw new Error(
        "Delete failed"
      );

    return await res.json();

  }
  catch (err) {

    console.error(err);

    throw err;

  }

};
