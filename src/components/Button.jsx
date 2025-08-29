import React from "react";

export default function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "10px 16px",
        borderRadius: 12,
        fontWeight: 600,
        cursor: "pointer",
        border: "none",
        background: "linear-gradient(90deg,#00FFA3,#00B3FF)",
        color: "#111",
        boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
      }}
    >
      {children}
    </button>
  );
}
