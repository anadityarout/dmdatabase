// AwsNewsImage.ts

const API =
"https://32t7lc1bph.execute-api.ap-south-1.amazonaws.com/news-images";


/* ===============================
   GET NEWS IMAGES
=============================== */
export const getNewsImages =
async () => {

  try {

    const res =
      await fetch(API);

    if (!res.ok)
      throw new Error();

    return await res.json();

  }
  catch (err) {

    console.error(err);

    return [];

  }

};



/* ===============================
   POST NEWS IMAGE
=============================== */
export const postNewsImage =
async (
  base64: string,
  title: string,
  description: string,
  link: string,
  date: string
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

            base64,

            title,

            description,

            link,

            date,

            status:
              "Active"

          })

      });

    if (!res.ok)
      throw new Error();

    return await res.json();

  }
  catch (err) {

    console.error(err);

    throw err;

  }

};

/* ===============================
   UPDATE NEWS IMAGE
=============================== */
export const updateNewsImage =
async (
  oldFileName: string,
  base64: string,
  title: string,
  description: string,
  link: string,
  date: string
) => {

  try {

    const res =
      await fetch(API, {

        method: "PUT",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({

          oldFileName,

          base64,

          title,

          description,

          link,

          date,

          status: "Active"

        })

      });

    if (!res.ok)
      throw new Error("Update failed");

    return await res.json();

  }
  catch (err) {

    console.error(err);

    throw err;

  }

};

/* ===============================
   DELETE NEWS IMAGE
=============================== */
/* ===============================
   DELETE NEWS IMAGE
=============================== */
export const deleteNewsImage =
async (
  fileName: string
) => {

  try {

    // Encode filename properly
    const encodedFileName =
      encodeURIComponent(fileName);

    const res =
      await fetch(

        `${API}/${encodedFileName}`,

        {
          method: "DELETE"
        }

      );

    if (!res.ok)
      throw new Error("Delete failed");

    return await res.json();

  }
  catch (err) {

    console.error(err);

    throw err;

  }

};

