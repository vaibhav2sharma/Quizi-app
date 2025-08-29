import React from "react";

export default function ProgressBar({ value, max = 100 }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div
      style={{
        width: "100%",
        height: 12,
        borderRadius: 999,
        background: "rgba(0,0,0,0.08)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: "100%",
          background: "linear-gradient(90deg,#00FFA3,#00B3FF)",
          boxShadow: "0 0 16px rgba(0,255,180,0.6)",
          transition: "width 300ms ease",
        }}
      />
    </div>
  );
}
