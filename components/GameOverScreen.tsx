"use client";

// ============================================================
// HORMUZ HAVOC 2026 — Win/Lose Screen
// Confetti on win, sad trombone on lose, high score entry
// ============================================================

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameStore } from "@/lib/gameStore";
import { soundManager } from "@/lib/soundManager";
import { ADMIRAL_TITLES } from "@/lib/gameData";

// ============================================================
// CONFETTI COMPONENT (CSS-based, no canvas-confetti needed)
// ============================================================
function ConfettiPiece({ delay, x }: { delay: number; x: number }) {
  const colors = ["#ffd700", "#ff6600", "#ef4444", "#22c55e", "#3b82f6", "#8b5cf6"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const size = 6 + Math.random() * 8;

  return (
    <motion.div
      className="fixed pointer-events-none z-50"
      style={{
        left: `${x}%`,
        top: "-20px",
        width: size,
        height: size,
        background: color,
        borderRadius: Math.random() > 0.5 ? "50%" : "0",
        boxShadow: `0 0 4px ${color}`,
      }}
      initial={{ y: -20, rotate: 0, opacity: 1 }}
      animate={{
        y: "110vh",
        rotate: 720 + Math.random() * 360,
        opacity: [1, 1, 0],
        x: [0, (Math.random() - 0.5) * 200],
      }}
      transition={{
        duration: 3 + Math.random() * 2,
        delay,
        ease: "easeIn",
      }}
    />
  );
}

function Confetti() {
  const pieces = Array.from({ length: 80 }, (_, i) => ({
    id: i,
    delay: Math.random() * 2,
    x: Math.random() * 100,
  }));

  return (
    <>
      {pieces.map((p) => (
        <ConfettiPiece key={p.id} delay={p.delay} x={p.x} />
      ))}
    </>
  );
}

// ============================================================
// HIGH SCORE ENTRY
// ============================================================
function HighScoreEntry({ onSave }: { onSave: (name: string) => void }) {
  const [name, setName] = useState("");
  const [saved, setSaved] = useState(false);
  const stats = useGameStore((s) => s.stats);
  const randomTitle = ADMIRAL_TITLES[Math.floor(Math.random() * ADMIRAL_TITLES.length)];

  const handleSave = () => {
    if (!name.trim()) return;
    onSave(`${randomTitle} ${name.trim()}`);
    setSaved(true);
  };

  if (saved) {
    return (
      <div
        className="text-center p-3 rounded-lg"
        style={{ background: "rgba(34, 197, 94, 0.1)", border: "1px solid rgba(34, 197, 94, 0.3)" }}
      >
        <div style={{ color: "#4ade80", fontFamily: "Courier New", fontSize: "13px" }}>
          ✅ SCORE SAVED! You are now {randomTitle} {name}.
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-2 mt-3">
      <input
        type="text"
        placeholder="Enter your name, Admiral..."
        value={name}
        onChange={(e) => setName(e.target.value.slice(0, 20))}
        onKeyDown={(e) => e.key === "Enter" && handleSave()}
        className="flex-1 px-3 py-2 rounded-lg text-sm"
        style={{
          background: "rgba(0, 0, 0, 0.4)",
          border: "1px solid rgba(0, 255, 65, 0.4)",
          color: "#00ff41",
          fontFamily: "Courier New",
          outline: "none",
        }}
        maxLength={20}
        autoFocus
      />
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        onClick={handleSave}
        className="px-4 py-2 rounded-lg text-sm font-bold"
        style={{
          background: "rgba(34, 197, 94, 0.2)",
          border: "1px solid rgba(34, 197, 94, 0.5)",
          color: "#4ade80",
          fontFamily: "Courier New",
          cursor: "pointer",
        }}
      >
        SAVE
      </motion.button>
    </div>
  );
}

// ============================================================
// HIGH SCORE TABLE
// ============================================================
function HighScoreTable() {
  const highScores = useGameStore((s) => s.highScores);

  if (highScores.length === 0) {
    return (
      <div
        className="text-center py-4"
        style={{ color: "#475569", fontFamily: "Courier New", fontSize: "12px" }}
      >
        No scores yet. Be the first Admiral to survive Trump!
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg" style={{ border: "1px solid rgba(0, 255, 65, 0.2)" }}>
      {/* Header */}
      <div
        className="grid grid-cols-4 gap-2 px-3 py-1.5 text-xs font-bold"
        style={{
          background: "rgba(0, 255, 65, 0.1)",
          color: "#00ff41",
          fontFamily: "Courier New",
        }}
      >
        <span>#</span>
        <span>ADMIRAL</span>
        <span>OIL%</span>
        <span>PHASES</span>
      </div>

      {highScores.slice(0, 8).map((score, i) => (
        <div
          key={i}
          className="high-score-row grid grid-cols-4 gap-2 px-3 py-1 text-xs"
          style={{ fontFamily: "Courier New" }}
        >
          <span style={{ color: i === 0 ? "#ffd700" : i === 1 ? "#94a3b8" : i === 2 ? "#cd7f32" : "#475569" }}>
            {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `${i + 1}.`}
          </span>
          <span style={{ color: "#e2e8f0" }} className="truncate">{score.name}</span>
          <span style={{ color: "#22c55e" }}>{score.oilFlow}%</span>
          <span style={{ color: "#60a5fa" }}>{score.phase}</span>
        </div>
      ))}
    </div>
  );
}

// ============================================================
// GAME OVER SCREEN COMPONENT
// ============================================================
export default function GameOverScreen() {
  const status = useGameStore((s) => s.status);
  const stats = useGameStore((s) => s.stats);
  const resetGame = useGameStore((s) => s.resetGame);
  const saveHighScore = useGameStore((s) => s.saveHighScore);
  const [showHighScores, setShowHighScores] = useState(false);
  const soundPlayed = useRef(false);

  const isWin = status === "won";

  // Play win/lose sound
  useEffect(() => {
    if ((status === "won" || status === "lost") && !soundPlayed.current) {
      soundPlayed.current = true;
      soundManager.init();
      soundManager.play(isWin ? "win" : "lose");
    }
    if (status === "playing") {
      soundPlayed.current = false;
    }
  }, [status, isWin]);

  if (status !== "won" && status !== "lost") return null;

  return (
    <>
      {/* Confetti on win */}
      {isWin && <Confetti />}

      {/* Overlay */}
      <motion.div
        className="fixed inset-0 z-40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{ background: "rgba(0, 0, 0, 0.85)" }}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="w-full max-w-lg rounded-2xl overflow-hidden"
          style={{
            background: isWin
              ? "linear-gradient(135deg, #0a2a0a, #0d3a0d)"
              : "linear-gradient(135deg, #2a0a0a, #3a0d0d)",
            border: `2px solid ${isWin ? "#22c55e" : "#ef4444"}`,
            boxShadow: `0 0 40px ${isWin ? "rgba(34, 197, 94, 0.4)" : "rgba(239, 68, 68, 0.4)"}`,
          }}
        >
          {/* Header */}
          <div
            className="p-6 text-center"
            style={{
              background: isWin
                ? "linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(34, 197, 94, 0.05))"
                : "linear-gradient(135deg, rgba(239, 68, 68, 0.2), rgba(239, 68, 68, 0.05))",
              borderBottom: `1px solid ${isWin ? "rgba(34, 197, 94, 0.3)" : "rgba(239, 68, 68, 0.3)"}`,
            }}
          >
            <div className="text-5xl mb-3">{isWin ? "🏆" : "💀"}</div>
            <div
              className="text-2xl font-black mb-1"
              style={{
                color: isWin ? "#4ade80" : "#f87171",
                fontFamily: "Arial Black, sans-serif",
                textShadow: `0 0 20px ${isWin ? "#22c55e" : "#ef4444"}`,
              }}
            >
              {isWin ? "MISSION ACCOMPLISHED!" : "MISSION FAILED"}
            </div>
            <div
              className="text-sm"
              style={{ color: "#94a3b8", fontFamily: "Courier New" }}
            >
              {isWin
                ? "The Strait of Hormuz is OPEN! Oil flows freely!"
                : stats.economy <= 0
                  ? "The global economy has collapsed. Gas is $47/gallon."
                  : "The fleet is destroyed. The ocean is 40% warship."}
            </div>
          </div>

          {/* Stats summary */}
          <div className="p-4">
            <div
              className="grid grid-cols-3 gap-3 mb-4"
            >
              {[
                { label: "OIL FLOW", value: `${stats.oilFlow}%`, color: "#22c55e", icon: "⛽" },
                { label: "ECONOMY", value: `${stats.economy}%`, color: "#f59e0b", icon: "💹" },
                { label: "FLEET", value: `${stats.fleet}%`, color: "#3b82f6", icon: "⚓" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-2 rounded-lg"
                  style={{
                    background: "rgba(0,0,0,0.3)",
                    border: `1px solid ${stat.color}33`,
                  }}
                >
                  <div className="text-lg">{stat.icon}</div>
                  <div
                    className="text-lg font-bold tabular-nums"
                    style={{ color: stat.color, fontFamily: "Courier New" }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: "#475569", fontFamily: "Courier New" }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Phase count */}
            <div
              className="text-center mb-4 p-2 rounded-lg"
              style={{ background: "rgba(0,0,0,0.2)", border: "1px solid rgba(255,255,255,0.05)" }}
            >
              <span style={{ color: "#64748b", fontFamily: "Courier New", fontSize: "12px" }}>
                SURVIVED {stats.phase} PHASES OF TRUMP TWEETS
              </span>
            </div>

            {/* High score entry */}
            {isWin && (
              <HighScoreEntry onSave={saveHighScore} />
            )}

            {/* High scores toggle */}
            <button
              className="w-full mt-3 py-2 text-xs rounded-lg"
              style={{
                background: "rgba(0,0,0,0.2)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#64748b",
                fontFamily: "Courier New",
                cursor: "pointer",
              }}
              onClick={() => setShowHighScores(!showHighScores)}
            >
              {showHighScores ? "▲ HIDE" : "▼ SHOW"} TOP ADMIRALS WHO SURVIVED TRUMP
            </button>

            <AnimatePresence>
              {showHighScores && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden mt-2"
                >
                  <HighScoreTable />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Action buttons */}
            <div className="flex gap-3 mt-4">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex-1 py-3 rounded-lg font-black text-sm tracking-wider"
                style={{
                  background: isWin
                    ? "linear-gradient(135deg, #065f46, #059669)"
                    : "linear-gradient(135deg, #7f1d1d, #dc2626)",
                  color: "white",
                  border: `1px solid ${isWin ? "#10b981" : "#ef4444"}`,
                  fontFamily: "Arial Black, sans-serif",
                  cursor: "pointer",
                }}
                onClick={resetGame}
              >
                🔄 PLAY AGAIN
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex-1 py-3 rounded-lg font-black text-sm tracking-wider"
                style={{
                  background: "linear-gradient(135deg, #1e3a5f, #2563eb)",
                  color: "white",
                  border: "1px solid #3b82f6",
                  fontFamily: "Arial Black, sans-serif",
                  cursor: "pointer",
                }}
                onClick={() => setShowHighScores(true)}
              >
                🏅 LEADERBOARD
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
}
