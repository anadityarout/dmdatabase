// @ts-nocheck
import React from "react";

export default function SpecSheet() {
  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <div style={{ fontSize: "1.5rem", fontWeight: "bold" }}>spec Sheet</div>
      <div style={{ fontSize: "0.9rem", color: "#444" }}>August 20, 2025</div>
      <div style={{ height: "1px", backgroundColor: "#cc3b00", margin: "0.5rem 0 2rem" }}></div>

      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "1.2rem", marginBottom: "0.5rem" }}>
        <div>
          <span style={{ fontWeight: "bold" }}>Project:</span> Some project name
        </div>
        <div>dwg</div>
      </div>

      <div style={{ height: "1px", backgroundColor: "black", marginBottom: "0.5rem" }}></div>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div style={{ whiteSpace: "pre-wrap" }}>
          <span style={{ fontWeight: "bold" }}>Area:</span> new<br />area1<br />area2<br />area3
        </div>
        <div style={{ alignSelf: "flex-end" }}>some long name reference</div>
      </div>
    </div>
  );
}

