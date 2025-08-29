import React from "react";

export default function GlassCard({ children, style }) {
  return (
    <div
      style={{
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        background: "rgba(255,255,255,0.7)",
        border: "1px solid rgba(255,255,255,0.6)",
        borderRadius: 20,
        padding: 20,
        margin: "10px 0",
        boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
