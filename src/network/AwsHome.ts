// @ts-nocheck

const API_BASE =
  "https://32t7lc1bph.execute-api.ap-south-1.amazonaws.com";


/* ============================
   GET SLIDES
============================ */

export const getHomeSlides =
  async () => {

  const res =
    await fetch(
      `${API_BASE}/home-slider`
    );

  return await res.json();

};



/* ============================
   UPLOAD SLIDE
============================ */

export const postHomeSlide =
  async (imageBase64) => {

  await fetch(
    `${API_BASE}/home-slider`,
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json"
      },

      body: JSON.stringify({
        imageBase64
      })

    }
  );

};



/* ============================
   DELETE SLIDE
============================ */

export const deleteHomeSlide =
  async (key) => {

  await fetch(
    `${API_BASE}/home-slider`,
    {
      method: "DELETE",

      headers: {
        "Content-Type":
          "application/json"
      },

      body: JSON.stringify({
        key
      })

    }
  );

};



/* ============================
   TOGGLE SHOW / HIDE
============================ */

export const toggleHomeSlide =
  async (key, status) => {

  await fetch(
    `${API_BASE}/home-slider`,
    {
      method: "PUT",

      headers: {
        "Content-Type":
          "application/json"
      },

      body: JSON.stringify({
        key,
        status
      })

    }
  );

};



/* ============================
   REPLACE IMAGE
============================ */

export const replaceHomeSlide =
  async (key, imageBase64) => {

  await fetch(
    `${API_BASE}/home-slider`,
    {
      method: "PUT",

      headers: {
        "Content-Type":
          "application/json"
      },

      body: JSON.stringify({
        key,
        imageBase64
      })

    }
  );

};
