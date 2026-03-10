// AwsNews.ts

const API =
  "https://32t7lc1bph.execute-api.ap-south-1.amazonaws.com/news";


/* ===============================
   GET NEWS
=============================== */
export const getNews =
async () => {

  try {

    const res =
      await fetch(API);

    if (!res.ok)
      throw new Error(
        "Failed to load news"
      );

    return await res.json();

  }
  catch (err) {

    console.error(
      "GET NEWS ERROR:",
      err
    );

    return [];

  }

};



/* ===============================
   POST NEWS
=============================== */
export const postNews =
async (
  description: string,
  link: string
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

            description,

            link,

            date:
              new Date()
              .toLocaleDateString(
                "en-GB",
                {
                  day: "2-digit",
                  month: "short",
                  year: "numeric"
                }
              ),

            status:
              "Active"

          })

      });

    if (!res.ok)
      throw new Error(
        "POST failed"
      );

    return await res.json();

  }
  catch (err) {

    console.error(
      "POST NEWS ERROR:",
      err
    );

    throw err;

  }

};



/* ===============================
   DELETE NEWS
=============================== */
export const deleteNewsById =
async (
  id: string
) => {

  try {

    const res =
      await fetch(
        `${API}/${id}`,
        {
          method: "DELETE"
        }
      );

    if (!res.ok)
      throw new Error(
        "DELETE failed"
      );

    return await res.json();

  }
  catch (err) {

    console.error(
      "DELETE NEWS ERROR:",
      err
    );

    throw err;

  }

};



/* ===============================
   UPDATE NEWS STATUS
=============================== */
export const updateNewsStatus =
async (
  id: string,
  status: string
) => {

  try {

    const res =
      await fetch(

        `${API}/${id}`,

        {

          method: "PUT",

          headers: {
            "Content-Type":
              "application/json"
          },

          body:
            JSON.stringify({
              status
            })

        }

      );

    if (!res.ok)
      throw new Error(
        "PUT failed"
      );

    return await res.json();

  }
  catch (err) {

    console.error(
      "UPDATE STATUS ERROR:",
      err
    );

    throw err;

  }

};