// @ts-nocheck
import React from "react";
import { useNavigate } from "react-router-dom";

function Topbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  return (
    <div
      style={{
        width: "100%",
        background: "#1a1a1a",
        color: "#fff",
        padding: "12px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 1000,
      }}
    >
      {/* LEFT SIDE EMPTY */}
      <div style={{ width: "33%" }}></div>

      {/* CENTER BUTTONS */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 100,
          width: "33%",
        }}
      >
        {/* WORD VIEW → Now directly opens WordView */}
        <button onClick={() => navigate("/word-view")} style={btn}>
          WORD VIEW
        </button>

        {/* PDF VIEW */}
        <button onClick={() => navigate("/pdf")} style={btn}>
          PDF VIEW
        </button>
      </div>

      {/* RIGHT SIDE — LOGOUT */}
      <div style={{ width: "33%", display: "flex", justifyContent: "flex-end" }}>
        <button
          onClick={handleLogout}
          style={{
            ...btn,
            background: "#ff4d4d",
            borderColor: "#ff4d4d",
          }}
        >
          LOGOUT
        </button>
      </div>
    </div>
  );
}

const btn = {
  padding: "10px 20px",
  borderRadius: 6,
  border: "1px solid #fff",
  background: "transparent",
  color: "#fff",
  cursor: "pointer",
  fontSize: 15,
};

export default Topbar;
