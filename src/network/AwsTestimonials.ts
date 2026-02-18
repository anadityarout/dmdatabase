// AwsTestimonials.ts

const API =
"https://32t7lc1bph.execute-api.ap-south-1.amazonaws.com/testimonials";


/* ===============================
   GET TESTIMONIALS
=============================== */
export const getTestimonials =
async () => {

  try {

    const res =
      await fetch(API);

    if (!res.ok)
      throw new Error("Failed to load");

    return await res.json();

  }
  catch (err) {

    console.error(
      "GET testimonial error:",
      err
    );

    return [];

  }

};



/* ===============================
   POST TESTIMONIAL
=============================== */
export const postTestimonial =
async (

  author: string,

  text: string,

  base64: string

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

            author,

            text,

            base64

          })

      });

    if (!res.ok)
      throw new Error("Upload failed");

    return await res.json();

  }
  catch (err) {

    console.error(
      "POST testimonial error:",
      err
    );

    throw err;

  }

};



/* ===============================
   DELETE TESTIMONIAL
=============================== */
export const deleteTestimonial =
async (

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

    return await res.json();

  }
  catch (err) {

    console.error(
      "DELETE testimonial error:",
      err
    );

    throw err;

  }

};
