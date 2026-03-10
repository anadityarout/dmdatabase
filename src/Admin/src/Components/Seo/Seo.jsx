// @ts-nocheck
import React, { useEffect, useState } from "react";

import {
  getSeoPages,
  saveSeoPages,
  deleteSeoPage
} from "../../../../network/AwsSeo";

import {
  getExpertiseProjects
} from "../../../../network/AwsExpertise";

export default function SEO() {

  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const [form, setForm] = useState({
    title: "",
    link: "",
    pageName: "",
    pageTitle: "",
    pageURL: "",
    status: "No",
    metaTitle: "",
    metaKeywords: "",
    metaDescription: ""
  });

  const linkOptions = [
    "/home",
    "/about",
    "/expertise",
    "/news",
    "/clients",
    "/contact"
  ];

  const pageNames = [
    "Home",
    "About",
    "Expertise",
    "News",
    "Clients",
    "Contact"
  ];

  /* ================= LOAD SEO ================= */

  useEffect(() => {

    const loadSeo = async () => {

      const manualSeoRaw = await getSeoPages();

const manualSeo =
  manualSeoRaw.filter(
    m =>
      m.metaTitle &&
      m.metaTitle.trim() !== ""
  );

      const expertiseProjects = await getExpertiseProjects();

      /* ONLY PROJECTS WITH META DATA */

      const expertiseSeo =
  expertiseProjects
    .filter(
      p =>
        p.metaTitle &&
        p.metaTitle.trim() !== ""
    )
          .map(p => ({
            title:
              p.metaTitle || p.name,
            link:
              "/expertise",
            pageName:
              p.name,
            status:
              "Yes",
            fromExpertise:
              true
          }));

      /* REMOVE PROJECT DUPLICATES */

const manualFiltered =
  manualSeo.filter(
    m =>
      !expertiseSeo.some(
        e =>
          e.pageName === m.pageName
      )
  );

setItems([
  ...manualFiltered,
  ...expertiseSeo
]);

    };

    loadSeo();

  }, []);

  /* ================= SLUG ================= */

  const generateSlug = (value) =>
    "/" +
    value
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");

  /* ================= SUBMIT ================= */

  const submit = async () => {

    if (!form.title || !form.link || !form.pageName) {

      alert("Fill required fields");

      return;

    }

    const newItem = {

      ...form,

      created:
        new Date()
          .toLocaleDateString()

    };

    let updated =
      [...items];

    if (editIndex !== null) {

      updated[editIndex] =
        newItem;

    } else {

      updated.push(
        newItem
      );

    }

    setItems(updated);

    await saveSeoPages(
      updated
    );

    resetForm();

  };

  /* ================= RESET ================= */

  const resetForm = () => {

    setForm({
      title: "",
      link: "",
      pageName: "",
      pageTitle: "",
      pageURL: "",
      status: "No",
      metaTitle: "",
      metaKeywords: "",
      metaDescription: ""
    });

    setEditIndex(null);

    setShowForm(false);

  };

  /* ================= DELETE ================= */

  const remove =
    async (index) => {

      if (!window.confirm(
        "Delete this SEO entry?"
      )) return;

      await deleteSeoPage(
        index
      );

      const updated =
        items.filter(
          (_, i) =>
            i !== index
        );

      setItems(updated);

    };

  /* ================= EDIT ================= */

  const editItem =
    (index) => {

      setForm(
        items[index]
      );

      setEditIndex(
        index
      );

      setShowForm(true);

    };

  return (

    <div>

      {/* HEADER */}

      <div style={styles.header}>

        <h2>
          SEO Panel
        </h2>

        {!showForm && (

          <button
            style={styles.addBtn}
            onClick={() =>
              setShowForm(true)
            }
          >

            Add New

          </button>

        )}

      </div>

      {/* FORM */}

      {showForm && (

        <div style={styles.form}>

          <input
            placeholder="SEO Title"
            value={form.title}
            onChange={(e) =>
              setForm({
                ...form,
                title:
                  e.target.value,
                pageURL:
                  generateSlug(
                    e.target.value
                  )
              })
            }
          />

          <select
            value={form.link}
            onChange={(e) =>
              setForm({
                ...form,
                link:
                  e.target.value
              })
            }
          >

            <option value="">
              Link to Page
            </option>

            {linkOptions.map(
              (l) => (
                <option
                  key={l}
                >
                  {l}
                </option>
              )
            )}

          </select>

          <select
            value={
              form.pageName
            }
            onChange={(e) =>
              setForm({
                ...form,
                pageName:
                  e.target.value
              })
            }
          >

            <option value="">
              Page Name
            </option>

            {pageNames.map(
              (p) => (
                <option
                  key={p}
                >
                  {p}
                </option>
              )
            )}

          </select>

          <input
            placeholder="Page Title"
            value={
              form.pageTitle
            }
            onChange={(e) =>
              setForm({
                ...form,
                pageTitle:
                  e.target.value
              })
            }
          />

          <input
            placeholder="Page URL"
            value={
              form.pageURL
            }
            readOnly
          />

          <select
            value={
              form.status
            }
            onChange={(e) =>
              setForm({
                ...form,
                status:
                  e.target.value
              })
            }
          >

            <option>
              No
            </option>

            <option>
              Yes
            </option>

          </select>

          <textarea
            placeholder="Meta Title"
            value={
              form.metaTitle
            }
            onChange={(e) =>
              setForm({
                ...form,
                metaTitle:
                  e.target.value
              })
            }
          />

          <textarea
            placeholder="Meta Keywords"
            value={
              form.metaKeywords
            }
            onChange={(e) =>
              setForm({
                ...form,
                metaKeywords:
                  e.target.value
              })
            }
          />

          <textarea
            placeholder="Meta Description"
            value={
              form.metaDescription
            }
            onChange={(e) =>
              setForm({
                ...form,
                metaDescription:
                  e.target.value
              })
            }
          />

          <div
            style={{
              display:
                "flex",
              gap:10
            }}
          >

            <button
              style={
                styles.submit
              }
              onClick={
                submit
              }
            >

              {editIndex !== null
                ? "Update"
                : "Submit"}

            </button>

            <button
              style={
                styles.cancel
              }
              onClick={
                resetForm
              }
            >

              Cancel

            </button>

          </div>

        </div>

      )}

      {/* TABLE */}

      <div
        style={
          styles.card
        }
      >

        <table
          style={
            styles.table
          }
        >

          <thead>

            <tr>

              <th style={styles.th}>S.No</th>
              <th style={styles.th}>SEO Title</th>
              <th style={styles.th}>Link</th>
              <th style={styles.th}>Page Name</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Action</th>

            </tr>

          </thead>

          <tbody>

            {items.length === 0 ? (

              <tr>

                <td
                  colSpan="6"
                  style={styles.empty}
                >

                  No SEO pages added

                </td>

              </tr>

            ) : (

              items.map(
                (item,i)=>(
                  <tr key={i}>

                    <td style={styles.td}>
                      {i+1}
                    </td>

                    <td style={styles.td}>
                      {item.title}
                    </td>

                    <td style={styles.td}>
                      {item.link}
                    </td>

                    <td style={styles.td}>
                      {item.pageName}
                    </td>

                    <td style={styles.td}>
                      {item.status}
                    </td>

                    <td style={styles.td}>

                      {!item.fromExpertise && (
                        <>
                          <button
                            style={styles.edit}
                            onClick={()=>editItem(i)}
                          >
                            Edit
                          </button>

                          <button
                            style={styles.delete}
                            onClick={()=>remove(i)}
                          >
                            Delete
                          </button>
                        </>
                      )}

                    </td>

                  </tr>
                )
              )

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}

/* ================= STYLES ================= */

const styles = {
header:{display:"flex",justifyContent:"space-between",marginBottom:16},
addBtn:{background:"#1976d2",color:"#fff",border:"none",padding:"8px 14px",borderRadius:6},
form:{background:"#fff",padding:20,borderRadius:8,display:"grid",gap:10,maxWidth:700},
submit:{background:"#2e7d32",color:"#fff",border:"none",padding:"8px 14px"},
cancel:{background:"#9e9e9e",color:"#fff",border:"none",padding:"8px 14px"},
card:{background:"#fff",marginTop:20},
table:{width:"100%",borderCollapse:"collapse"},
th:{background:"#4c8fbf",color:"#fff",padding:12},
td:{padding:12,borderBottom:"1px solid #eee"},
edit:{background:"#fb8c00",color:"#fff",border:"none",padding:"6px 10px",marginRight:6},
delete:{background:"#e53935",color:"#fff",border:"none",padding:"6px 10px"},
empty:{textAlign:"center",padding:20}
};