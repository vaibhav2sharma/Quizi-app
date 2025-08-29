import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function useConfetti() {
  const [bursts, setBursts] = useState([]);
  const idRef = useRef(0);

  const trigger = () => {
    const id = idRef.current++;
    setBursts((b) => [...b, id]);
    setTimeout(() => setBursts((b) => b.filter((x) => x !== id)), 1200);
  };

  return [bursts, trigger];
}

export default function Confetti({ bursts }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        zIndex: 9999,
      }}
    >
      <AnimatePresence>
        {bursts.map((id) => (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            style={{
              position: "absolute",
              left: `${10 + Math.random() * 80}%`,
              top: "20%",
              fontSize: 24,
            }}
          >
            🎉
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
