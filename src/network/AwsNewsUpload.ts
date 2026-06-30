// AwsNewsUpload.ts

const API =
  "https://32t7lc1bph.execute-api.ap-south-1.amazonaws.com/newspage";


/* ===============================
   GET NEWS
=============================== */

export const getNews = async () => {

  try {

    const res = await fetch(API);

    if (!res.ok)
      throw new Error("Failed to fetch news");

    const data = await res.json();

    return data;

  }
  catch (err) {

    console.error("GET News Error:", err);

    return [];

  }

};



/* ===============================
   ADD NEWS
=============================== */

export const addNews = async (

  news: {
    title: string,
    date: string,
    category: string,
    description: string,
    published:string,
    link?: string,
    base64: string
  }

) => {

  try {

    const res = await fetch(API, {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({

        title: news.title,
        date: news.date,
        category: news.category,
        description: news.description,
        published: news.published || "",
        link: news.link || "",

        base64: news.base64

      })

    });

    if (!res.ok)
      throw new Error("Upload failed");

    const data = await res.json();

    return data;

  }
  catch (err) {

    console.error("Add News Error:", err);

    throw err;

  }

};

/* ===============================
   UPDATE NEWS
=============================== */

export const updateNews = async (

  oldId: string,

  news: {
    title: string,
    date: string,
    category: string,
    description: string,
    published: string,
    link?: string,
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

        title: news.title,
        date: news.date,
        category: news.category,
        description: news.description,
        published: news.published || "",
        link: news.link || "",
        base64: news.base64

      })

    });

    if (!res.ok)
      throw new Error("Update failed");

    const data = await res.json();

    return data;

  }
  catch (err) {

    console.error("Update News Error:", err);

    throw err;

  }

};

/* ===============================
   DELETE NEWS
=============================== */

export const deleteNews = async (
  id: string
) => {

  try {

    const encodedId =
      encodeURIComponent(id);

    const res =
      await fetch(
        `${API}/${encodedId}`,
        {
          method: "DELETE"
        }
      );

    if (!res.ok)
      throw new Error("Delete failed");

    const data = await res.json();

    return data;

  }
  catch (err) {

    console.error("Delete News Error:", err);

    throw err;

  }

};