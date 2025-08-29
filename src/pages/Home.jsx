import React, { useState } from "react";
import GlassCard from "../components/GlassCard";
import Button from "../components/Button";
import ProgressBar from "../components/ProgressBar";
import StatPill from "../components/StatPill";
import Confetti, { useConfetti } from "../components/Confetti";
import { generateDailyPuzzle } from "../utils/puzzles";

export default function Home() {
  const puzzle = generateDailyPuzzle(new Date());
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState(null);

  
  const [xp, setXp] = useState(50);
  const [level, setLevel] = useState(1);
  const [streak, setStreak] = useState(3);

  const [bursts, triggerConfetti] = useConfetti();

  const checkAnswer = () => {
    if (selected == puzzle.answer) {
      setResult("✅ Correct!");
      setXp((x) => x + 20);
      triggerConfetti();
    } else {
      setResult("❌ Wrong!");
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 600, margin: "0 auto" }}>
      <h1 style={{ textAlign: "center" }}>🧩 Puzzle Quest</h1>

      {/* Stats row */}
      <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
        <StatPill label="Level" value={level} />
        <StatPill label="XP" value={xp} />
        <StatPill label="Streak" value={streak} />
      </div>

      <GlassCard>
        <h2>{puzzle.question}</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 15 }}>
          {puzzle.options.map((o, i) => (
            <Button
              key={i}
              onClick={() => setSelected(o)}
              style={{
                border: selected === o ? "2px solid #000" : "2px solid transparent",
              }}
            >
              {o}
            </Button>
          ))}
        </div>
        <div style={{ marginTop: 20 }}>
          <Button onClick={checkAnswer}>Submit</Button>
        </div>
        {result && <p style={{ marginTop: 15, fontWeight: "bold" }}>{result}</p>}
        <div style={{ marginTop: 20 }}>
          <ProgressBar value={xp % 100} max={100} />
        </div>
      </GlassCard>

      <Confetti bursts={bursts} />
    </div>
  );
}
