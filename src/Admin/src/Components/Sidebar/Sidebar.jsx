import React, { useState } from "react";

export default function Sidebar({ onSelect }) {
  const [open, setOpen] = useState(null);

  // ✅ GET USER ROLE
  const user = JSON.parse(localStorage.getItem("user"));
  const isSEO = user?.role === "SEO User";

  const toggle = (key) => {
    setOpen(open === key ? null : key);
  };

  return (
    <div style={styles.sidebar}>
      <h2 style={styles.title}>Admin Panel</h2>

      {/* ===== SEO USER ===== */}
      {isSEO ? (
        <div
          style={styles.menuItem}
          onClick={() => onSelect("seo")}
        >
          SEO
        </div>
      ) : (
        <>
          {/* HOME */}
          <MenuDropdown
            label="Home"
            isOpen={open === "home"}
            onClick={() => toggle("home")}
            items={[
              { label: "Home Slider", value: "home" },
              { label: "About", value: "home-about" },
              { label: "News Description", value: "home-news-desc" },
              { label: "News Image", value: "home-news-image" },
              { label: "Clients Quate", value: "home-clients-quate" },
              { label: "Address", value: "home-address" }
            ]}
            onSelect={onSelect}
          />

          {/* ABOUT */}
          <MenuDropdown
            label="About"
            isOpen={open === "about"}
            onClick={() => toggle("about")}
            items={[
              { label: "Team", value: "about-team" }
            ]}
            onSelect={onSelect}
          />

          {/* EXPERTISE */}
          <MenuDropdown
            label="Expertise"
            isOpen={open === "expertise"}
            onClick={() => toggle("expertise")}
            items={[
              { label: "Categories", value: "expertise-categories" },
              { label: "Expertise", value: "expertise-main" }
            ]}
            onSelect={onSelect}
          />

          {/* NEWS */}
          <MenuDropdown
            label="News"
            isOpen={open === "news"}
            onClick={() => toggle("news")}
            items={[
              { label: "Upload News", value: "news-upload" }
            ]}
            onSelect={onSelect}
          />

          {/* CLIENTS */}
          <MenuDropdown
            label="Clients"
            isOpen={open === "clients"}
            onClick={() => toggle("clients")}
            items={[
              { label: "Manage Clients", value: "clients-list" }
            ]}
            onSelect={onSelect}
          />

          {/* TESTIMONIALS */}
          <MenuDropdown
            label="Testimonials"
            isOpen={open === "testimonials"}
            onClick={() => toggle("testimonials")}
            items={[
              { label: "Upload Testimonial", value: "testimonial-upload" }
            ]}
            onSelect={onSelect}
          />

          {/* SITE SETTINGS */}
          <MenuItem label="Site Settings" />
        </>
      )}
    </div>
  );
}

/* ---------------- SUB COMPONENTS ---------------- */

function MenuItem({ label }) {
  return <div style={styles.menuItem}>{label}</div>;
}

function MenuDropdown({ label, isOpen, onClick, items, onSelect }) {
  return (
    <div>
      <div style={styles.menuItem} onClick={onClick}>
        {label}
        <span style={{ float: "right" }}>
          {isOpen ? "−" : "+"}
        </span>
      </div>

      {isOpen && (
        <div style={styles.dropdown}>
          {items.map((item) => (
            <div
              key={item.value}
              style={styles.dropdownItem}
              onClick={() => onSelect(item.value)}
            >
              {item.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const styles = {
  sidebar: {
    width: "240px",
    height: "100vh",
    backgroundColor: "#111",
    color: "#fff",
    padding: "20px",
    boxSizing: "border-box",
    overflowY: "auto"
  },
  title: {
    marginBottom: "30px",
    fontSize: "20px",
    fontWeight: "bold"
  },
  menuItem: {
    padding: "12px 14px",
    marginBottom: "6px",
    cursor: "pointer",
    borderRadius: "6px",
    fontSize: "15px"
  },
  dropdown: {
    paddingLeft: "18px",
    marginBottom: "10px"
  },
  dropdownItem: {
    padding: "8px 14px",
    fontSize: "14px",
    cursor: "pointer",
    color: "#ccc"
  }
};