// @ts-nocheck
import React from "react";
import WordView from "./components/WordView";
import PdfView from "./components/PdfView";

const ProposalApp: React.FC = () => {
  const [mode, setMode] = React.useState<"word" | "pdf">("word");

  return (
    <div style={{ width: "100%" }}>

      {/* ===============================
          STICKY TOGGLE BUTTON BAR
      =============================== */}
      <div
        style={{
          position: "sticky",
          top: 0,                // sticks below your main topbar scroll area
          zIndex: 1000,
          background: "#f3f3f3",
          padding: "15px 0",
          display: "flex",
          justifyContent: "center",
          gap: 20,
          borderBottom: "1px solid #ddd",
        }}
      >
        <button
          onClick={() => setMode("word")}
          style={{
            padding: "10px 20px",
            fontSize: 16,
            borderRadius: 6,
            border: "none",
            cursor: "pointer",
            backgroundColor: mode === "word" ? "#ff7a00" : "#ddd",
            color: mode === "word" ? "#fff" : "#000",
          }}
        >
          Word View
        </button>

        <button
          onClick={() => setMode("pdf")}
          style={{
            padding: "10px 20px",
            fontSize: 16,
            borderRadius: 6,
            border: "none",
            cursor: "pointer",
            backgroundColor: mode === "pdf" ? "#ff7a00" : "#ddd",
            color: mode === "pdf" ? "#fff" : "#000",
          }}
        >
          PDF View
        </button>
      </div>

      {/* ===============================
          CONTENT AREA (NO OVERLAP)
      =============================== */}
      <div
        style={{
          width: "100%",
          paddingTop: 50,   // pushes content below sticky bar
          textAlign: "left",
        }}
      >
        {mode === "word" ? <WordView /> : <PdfView />}
      </div>

    </div>
  );
};

export default ProposalApp;
