import React from "react";

export default function StatPill({ label, value }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "6px 12px",
        borderRadius: 999,
        fontWeight: 700,
        fontSize: 12,
        background: "rgba(0,0,0,0.7)",
        color: "#fff",
        letterSpacing: 0.5,
        gap: 6,
      }}
    >
      <span style={{ opacity: 0.8 }}>{label}</span>
      <span style={{ fontVariantNumeric: "tabular-nums" }}>{value}</span>
    </div>
  );
}
