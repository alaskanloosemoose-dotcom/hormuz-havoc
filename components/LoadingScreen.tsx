"use client";

// ============================================================
// HORMUZ HAVOC 2026 — Loading Screen
// Sarcastic historical facts + animated radar
// ============================================================

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useGameStore } from "@/lib/gameStore";
import { LOADING_FACTS } from "@/lib/gameData";

export default function LoadingScreen() {
  const resetGame = useGameStore((s) => s.resetGame);
  // Fix hydration: pick random fact client-side only, never on server
  const [loadingFact, setLoadingFact] = useState<string>("");

  useEffect(() => {
    setLoadingFact(LOADING_FACTS[Math.floor(Math.random() * LOADING_FACTS.length)]);
  }, []);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setReady(true);
          return 100;
        }
        return p + Math.random() * 15;
      });
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="loading-screen fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{ background: "radial-gradient(ellipse at center, #0d2040 0%, #0a1628 100%)" }}
    >
      {/* Animated radar */}
      <div className="relative mb-8">
        <div
          className="w-32 h-32 rounded-full"
          style={{
            border: "2px solid rgba(0, 255, 65, 0.3)",
            boxShadow: "0 0 30px rgba(0, 255, 65, 0.2)",
          }}
        >
          {/* Radar rings */}
          {[0.33, 0.66, 1].map((scale, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                border: "1px solid rgba(0, 255, 65, 0.2)",
                width: `${scale * 100}%`,
                height: `${scale * 100}%`,
                top: `${(1 - scale) * 50}%`,
                left: `${(1 - scale) * 50}%`,
              }}
            />
          ))}

          {/* Radar sweep */}
          <motion.div
            className="absolute inset-0 rounded-full overflow-hidden"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <div
              className="absolute top-1/2 left-1/2 w-1/2 h-0.5 origin-left"
              style={{
                background: "linear-gradient(90deg, rgba(0,255,65,0.8), transparent)",
                transformOrigin: "left center",
              }}
            />
          </motion.div>

          {/* Center dot */}
          <div
            className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full -translate-x-1/2 -translate-y-1/2"
            style={{ background: "#00ff41", boxShadow: "0 0 8px #00ff41" }}
          />

          {/* Blip dots */}
          {[
            { x: 60, y: 40 },
            { x: 80, y: 70 },
            { x: 45, y: 85 },
          ].map((pos, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full"
              style={{
                background: "#ef4444",
                left: pos.x,
                top: pos.y,
                boxShadow: "0 0 6px #ef4444",
              }}
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.5 }}
            />
          ))}
        </div>
      </div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center mb-6"
      >
        <div
          className="text-4xl font-black mb-2"
          style={{
            fontFamily: "Arial Black, sans-serif",
            background: "linear-gradient(135deg, #ffd700, #ff6600, #ff0000)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "none",
            filter: "drop-shadow(0 0 20px rgba(255, 107, 0, 0.5))",
          }}
        >
          HORMUZ HAVOC
        </div>
        <div
          className="text-sm tracking-widest"
          style={{ color: "#60a5fa", fontFamily: "Courier New" }}
        >
          TRUMP&apos;S TWEET TERROR SIMULATOR
        </div>
        <div
          className="text-xs mt-1 tracking-wider"
          style={{ color: "#475569", fontFamily: "Courier New" }}
        >
          COLOR &amp; GRAPHICS EDITION • 2026
        </div>
      </motion.div>

      {/* Sarcastic fact */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="max-w-md mx-4 mb-8 p-4 rounded-lg text-center"
        style={{
          background: "rgba(37, 99, 235, 0.1)",
          border: "1px solid rgba(37, 99, 235, 0.3)",
        }}
      >
        <div
          className="text-xs font-bold mb-2"
          style={{ color: "#ffd700", fontFamily: "Courier New" }}
        >
          📚 HISTORICAL BRIEFING:
        </div>
        <div
          className="text-xs leading-relaxed"
          style={{ color: "#94a3b8", fontFamily: "Courier New" }}
          suppressHydrationWarning
        >
          {loadingFact}
        </div>
      </motion.div>

      {/* Progress bar */}
      <div className="w-64 mb-4">
        <div
          className="h-2 rounded-full overflow-hidden"
          style={{ background: "rgba(0, 255, 65, 0.1)", border: "1px solid rgba(0, 255, 65, 0.2)" }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{
              background: "linear-gradient(90deg, #00ff41, #22c55e)",
              boxShadow: "0 0 8px #00ff41",
            }}
            animate={{ width: `${Math.min(progress, 100)}%` }}
            transition={{ duration: 0.2 }}
          />
        </div>
        <div
          className="text-xs text-center mt-1"
          style={{ color: "#00ff41", fontFamily: "Courier New" }}
        >
          {ready ? "READY" : `LOADING COALITION ASSETS... ${Math.round(Math.min(progress, 100))}%`}
        </div>
      </div>

      {/* Start button */}
      {ready && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255, 215, 0, 0.5)" }}
          whileTap={{ scale: 0.97 }}
          className="px-8 py-3 rounded-lg font-black text-lg tracking-wider"
          style={{
            background: "linear-gradient(135deg, #cc0000, #ff6600, #ffd700)",
            color: "white",
            border: "2px solid rgba(255, 215, 0, 0.6)",
            fontFamily: "Arial Black, sans-serif",
            cursor: "pointer",
            textShadow: "0 1px 3px rgba(0,0,0,0.5)",
          }}
          onClick={resetGame}
        >
          🚀 DEPLOY FLEET
        </motion.button>
      )}

      {/* Disclaimer */}
      <div
        className="absolute bottom-4 text-center px-4"
        style={{ color: "#1e3a5f", fontFamily: "Courier New", fontSize: "10px" }}
      >
        SATIRE. NOT REAL MILITARY ADVICE. TRUMP TWEETS ARE FICTIONAL (MOSTLY). NO ACTUAL STRAITS WERE HARMED.
      </div>
    </div>
  );
}
