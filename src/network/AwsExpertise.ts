// AwsExpertise.ts

const API =
"https://32t7lc1bph.execute-api.ap-south-1.amazonaws.com/expertise-projects";


/* ===============================
   GET PROJECTS
=============================== */
export const getExpertiseProjects =
async () => {

  try {

    const res =
      await fetch(API);

    if (!res.ok)
      throw new Error("Failed to fetch projects");

    return await res.json();

  }
  catch (err) {

    console.error(
      "GET Expertise Error:",
      err
    );

    return [];

  }

};



/* ===============================
   GET UPLOAD URL
=============================== */
export const getUploadUrl =
async () => {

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
              "getUploadUrl"

          })

      });

    if (!res.ok)
      throw new Error(
        "Upload URL failed"
      );

    return await res.json();

  }
  catch (err) {

    console.error(
      "Upload URL Error:",
      err
    );

    throw err;

  }

};



/* ===============================
   UPLOAD FILE TO S3
=============================== */
export const uploadFileToS3 =
async (
  uploadUrl: string,
  file: File
) => {

  try {

    const res =
      await fetch(
        uploadUrl,
        {

          method: "PUT",

          headers: {
            "Content-Type":
              file.type
          },

          body: file

        }
      );

    if (!res.ok)
      throw new Error(
        "Upload failed"
      );

  }
  catch (err) {

    console.error(
      "S3 Upload Error:",
      err
    );

    throw err;

  }

};



/* ===============================
   SAVE PROJECT
=============================== */
export const saveExpertiseProject =
async (
  project: {

    fileName: string,
    imageUrl: string,
    secondaryImages: string[],
    name: string,
    category: string,
    quality: string,
    description: string,
    address: string,

    metaTitle: string,
    metaKeywords: string,
    metaDescription: string,   // ⭐ ADD THIS LINE

    status: string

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

            action:
              "saveProject",

            ...project

          })

      });

    if (!res.ok)
      throw new Error(
        "Save failed"
      );

    return await res.json();

  }
  catch (err) {

    console.error(
      "Save Project Error:",
      err
    );

    throw err;

  }

};

/* ===============================
   UPDATE PROJECT
=============================== */

export const updateExpertiseProject =
async (project: any) => {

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
              "updateProject",

            ...project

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
      "Update Project Error:",
      err
    );

    throw err;

  }

};

/* ===============================
   DELETE PROJECT
=============================== */
export const deleteExpertiseProject =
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
          method:
            "DELETE"
        }
      );

    if (!res.ok)
      throw new Error(
        "Delete failed"
      );

    return await res.json();

  }
  catch (err) {

    console.error(
      "Delete Error:",
      err
    );

    throw err;

  }

};

/* ===============================
   SAVE PROJECT ORDER
=============================== */

export const saveProjectOrder =
async (projects: any[]) => {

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
              "saveProjectOrder",

            projects

          })

      });

    if (!res.ok)
      throw new Error(
        "Save order failed"
      );

    return await res.json();

  }
  catch (err) {

    console.error(
      "Save Order Error:",
      err
    );

    throw err;

  }

};
