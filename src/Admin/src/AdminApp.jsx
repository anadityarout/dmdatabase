// App.jsx
import React, { useState, useEffect } from "react";
import Sidebar from "./Components/Sidebar/Sidebar";
import Auth from "./Components/Auth/LoginSignup";

import HomeUpload from "./Components/Home/HomeUpload";
import About from "./Components/Home/About";
import News from "./Components/Home/News";
import NewsImage from "./Components/Home/NewsImage";
import Team from "./Components/About/Team";
import Expertise from "./Components/Expertise/Expertise";
import Seo from "./Components/Seo/Seo";
import Category from "./Components/Expertise/Catagory";
import Address from "./Components/Home/Address";
import ClientQuote from "./Components/Home/ClientQuate";
import NewsUpload from "./Components/News/NewsUpload";
import ClientBoard from "./Components/Clients/ClientBoard";
import TestimonialUpload from "./Components/Testimonials/TestimonialUpload";

/* ---------- ROLE ICONS ---------- */
const ROLE_ICONS = {
  "Super Admin": "👑",
  "Manager": "🧑‍💼",
  "Data Entry": "📝",
  "SEO User": "📈"
};

export default function App() {
  const [loggedIn, setLoggedIn] = useState(
    localStorage.getItem("adminLoggedIn") === "true"
  );

  const [activePage, setActivePage] = useState("");

  // ✅ logged user
  const user = JSON.parse(localStorage.getItem("user"));
  const isSEO = user?.role === "SEO User";

  // ⭐ AUTO OPEN SEO PAGE FOR SEO USER
  useEffect(() => {
    if (isSEO) {
      setActivePage("seo");
    }
  }, [isSEO]);

  if (!loggedIn) {
    return <Auth onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* SIDEBAR */}
      <Sidebar onSelect={setActivePage} />

      {/* RIGHT AREA */}
      <div style={{ flex: 1, background: "#f5f5f5" }}>
        {/* TOP BAR */}
        <div style={styles.topBar}>
          <div style={styles.roleBox}>
            <span style={{ fontSize: "18px" }}>
              {ROLE_ICONS[user?.role]}
            </span>
            <span style={{ marginLeft: "8px", fontWeight: "600" }}>
              {user?.role}
            </span>
          </div>

          {/* LOGOUT */}
          <button
            style={styles.logoutBtn}
            onClick={() => {
              localStorage.removeItem("adminLoggedIn");
              localStorage.removeItem("user");
              setLoggedIn(false);
              setActivePage("");
            }}
          >
            Logout
          </button>
        </div>

        {/* PAGE CONTENT */}
        <div style={styles.content}>
          {/* ❌ BLOCK ALL PAGES FOR SEO USER */}
          {!isSEO && (
            <>
              {activePage === "home" && <HomeUpload />}
              {activePage === "home-about" && <About />}
              {activePage === "home-news-desc" && <News />}
              {activePage === "home-news-image" && <NewsImage />}
              {activePage === "home-address" && <Address />}
              {activePage === "home-clients-quate" && <ClientQuote />}
              {activePage === "about-team" && <Team />}
              {activePage === "expertise-main" && <Expertise />}
              {activePage === "expertise-categories" && <Category />}
              {activePage === "news-upload" && <NewsUpload />}
              {activePage === "clients-list" && <ClientBoard />}
              {activePage === "testimonial-upload" && <TestimonialUpload />}
            </>
          )}

          {/* ✅ SEO ALWAYS ALLOWED */}
          {activePage === "seo" && <Seo />}

          {!activePage && (
            <h3>Select a section from the sidebar</h3>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const styles = {
  topBar: {
    height: "60px",
    background: "#fff",
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    padding: "0 20px",
    borderBottom: "1px solid #ddd",
    gap: "20px"
  },
  roleBox: {
    display: "flex",
    alignItems: "center",
    background: "#f1f5f9",
    padding: "6px 12px",
    borderRadius: "20px"
  },
  logoutBtn: {
    background: "#e53935",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    cursor: "pointer",
    borderRadius: "4px",
    fontWeight: "500"
  },
  content: {
    padding: "20px"
  }
};