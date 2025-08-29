import React from "react";

export default function GradientBackground() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background:
          "linear-gradient(135deg, rgba(70,0,150,1) 0%, rgba(0,180,255,1) 50%, rgba(0,255,200,1) 100%)",
        filter: "saturate(1.1)",
        opacity: 0.4,
        zIndex: -1,
      }}
    />
  );
}
