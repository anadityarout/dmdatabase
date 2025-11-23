// @ts-nocheck
import React from "react";

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
  disabledPrev?: boolean;
  disabledNext?: boolean;
  align?: "center" | "flex-start" | "flex-end";
  style?: React.CSSProperties;
}

const PaginationControls = ({
  currentPage,
  totalPages,
  onPrev,
  onNext,
  disabledPrev,
  disabledNext,
  align = "center",
  style = {},
}: PaginationControlsProps) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: align,
        alignItems: "center",
        gap: "6px",
        ...style,
      }}
    >
      <button
        onClick={onPrev}
        disabled={disabledPrev}
        style={{
          padding: "4px 8px",
          borderRadius: "6px",
          border: "1px solid #cbd5f5",
          background: "#fff",
          cursor: disabledPrev ? "not-allowed" : "pointer",
        }}
      >
        {"<"}
      </button>
      <span style={{ fontSize: "12px", color: "#475569" }}>
        {currentPage} / {Math.max(totalPages, 1)}
      </span>
      <button
        onClick={onNext}
        disabled={disabledNext}
        style={{
          padding: "4px 8px",
          borderRadius: "6px",
          border: "1px solid #cbd5f5",
          background: "#fff",
          cursor: disabledNext ? "not-allowed" : "pointer",
        }}
      >
        {">"}
      </button>
    </div>
  );
};

export default PaginationControls;
