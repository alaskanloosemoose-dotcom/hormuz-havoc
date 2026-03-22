"use client";

// ============================================================
// HORMUZ HAVOC 2026 — Main Game Page
// 3-column layout: Dashboard | Map | Actions
// Bottom: CRT Log Terminal
// Overlays: Trump Tweet, Win/Lose, Loading
// ============================================================

import dynamic from "next/dynamic";
import { useGameStore } from "@/lib/gameStore";
import StatsDashboard from "@/components/StatsDashboard";
import ActionPanel from "@/components/ActionPanel";
import LogTerminal from "@/components/LogTerminal";
import TrumpTweetOverlay from "@/components/TrumpTweetOverlay";
import GameOverScreen from "@/components/GameOverScreen";
import LoadingScreen from "@/components/LoadingScreen";

// PixiJS must be loaded client-side only (no SSR)
const GameMap = dynamic(() => import("@/components/GameMap"), {
  ssr: false,
  loading: () => (
    <div
      className="flex items-center justify-center rounded-lg"
      style={{
        width: 600,
        height: 380,
        maxWidth: "100%",
        background: "linear-gradient(135deg, #0a1628, #0d2040)",
        border: "1px solid rgba(59, 130, 246, 0.3)",
        boxShadow: "0 0 30px rgba(37, 99, 235, 0.2)",
      }}
    >
      <div
        className="text-center"
        style={{ color: "#00ff41", fontFamily: "Courier New" }}
      >
        <div className="text-2xl mb-2 animate-pulse">🌊</div>
        <div className="text-xs tracking-widest">INITIALIZING MAP...</div>
      </div>
    </div>
  ),
});

// ============================================================
// HEADER COMPONENT
// ============================================================
function GameHeader() {
  const stats = useGameStore((s) => s.stats);

  return (
    <header
      className="w-full px-4 py-2 flex items-center justify-between"
      style={{
        background: "linear-gradient(90deg, #0a1628, #0d2040, #0a1628)",
        borderBottom: "1px solid rgba(59, 130, 246, 0.3)",
        boxShadow: "0 2px 20px rgba(0, 0, 0, 0.5)",
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <span className="text-2xl">🌊</span>
        <div>
          <div
            className="font-black text-sm tracking-wider leading-none"
            style={{
              fontFamily: "Arial Black, sans-serif",
              background: "linear-gradient(135deg, #ffd700, #ff6600)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            HORMUZ HAVOC
          </div>
          <div
            className="text-xs tracking-widest leading-none mt-0.5"
            style={{ color: "#475569", fontFamily: "Courier New" }}
          >
            TRUMP&apos;S TWEET TERROR SIMULATOR
          </div>
        </div>
      </div>

      {/* Quick stats */}
      <div className="hidden md:flex items-center gap-4">
        {[
          { label: "OIL", value: stats.oilFlow, color: "#22c55e", icon: "⛽" },
          { label: "ECON", value: stats.economy, color: "#f59e0b", icon: "💹" },
          { label: "FLEET", value: stats.fleet, color: "#3b82f6", icon: "⚓" },
        ].map((s) => (
          <div key={s.label} className="flex items-center gap-1.5">
            <span className="text-sm">{s.icon}</span>
            <div>
              <div
                className="text-xs font-bold tabular-nums leading-none"
                style={{ color: s.color, fontFamily: "Courier New" }}
              >
                {Math.round(s.value)}%
              </div>
              <div
                className="text-xs leading-none"
                style={{ color: "#475569", fontFamily: "Courier New" }}
              >
                {s.label}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Phase + disclaimer */}
      <div className="text-right">
        <div
          className="text-xs font-bold"
          style={{ color: "#60a5fa", fontFamily: "Courier New" }}
        >
          PHASE {stats.phase}
        </div>
        <div
          className="text-xs hidden sm:block"
          style={{ color: "#1e3a5f", fontFamily: "Courier New" }}
        >
          SATIRE • NOT REAL ADVICE
        </div>
      </div>
    </header>
  );
}

// ============================================================
// MAIN GAME LAYOUT
// ============================================================
function GameLayout() {
  return (
    <div
      className="flex flex-col min-h-screen"
      style={{ background: "linear-gradient(180deg, #0a1628 0%, #060e1a 100%)" }}
    >
      <GameHeader />

      {/* Main 3-column layout */}
      <main className="flex-1 p-3 md:p-4">
        {/* Desktop: 3 columns | Mobile: stacked */}
        <div className="flex flex-col lg:flex-row gap-3 md:gap-4 mb-3 md:mb-4">
          {/* Left: Stats Dashboard */}
          <div className="lg:w-56 xl:w-64 flex-shrink-0">
            <StatsDashboard />
          </div>

          {/* Center: PixiJS Map */}
          <div className="flex-1 flex flex-col items-center justify-start">
            {/* Map title */}
            <div
              className="w-full text-center mb-2 text-xs font-bold tracking-widest"
              style={{ color: "#475569", fontFamily: "Courier New" }}
            >
              ◈ THE STRAIT OF HORMUZ — LIVE TACTICAL FEED ◈
            </div>

            {/* Map container — scales responsively */}
            <div
              className="w-full overflow-hidden"
              style={{ maxWidth: 600 }}
            >
              <GameMap />
            </div>

            {/* Map legend */}
            <div className="flex flex-wrap gap-3 mt-2 justify-center">
              {[
                { color: "#ffd700", label: "MINES" },
                { color: "#ef4444", label: "SWARM BOATS" },
                { color: "#718096", label: "TANKERS" },
                { color: "#ff6b00", label: "EXPLOSIONS" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-1">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: item.color, boxShadow: `0 0 4px ${item.color}` }}
                  />
                  <span
                    className="text-xs"
                    style={{ color: "#475569", fontFamily: "Courier New" }}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Action Panel */}
          <div className="lg:w-56 xl:w-64 flex-shrink-0">
            <ActionPanel />
          </div>
        </div>

        {/* Bottom: CRT Log Terminal */}
        <LogTerminal />
      </main>

      {/* Footer */}
      <footer
        className="px-4 py-2 text-center"
        style={{
          borderTop: "1px solid rgba(59, 130, 246, 0.1)",
          background: "rgba(0, 0, 0, 0.3)",
        }}
      >
        <p
          className="text-xs"
          style={{ color: "#1e3a5f", fontFamily: "Courier New" }}
        >
          HORMUZ HAVOC 2026 • PURE SATIRE • BUILT WITH NEXT.JS 15 + PIXIJS V8 + FRAMER MOTION •
          TRUMP TWEETS ARE FICTIONAL • NO ACTUAL STRAITS WERE HARMED
        </p>
      </footer>
    </div>
  );
}

// ============================================================
// PAGE COMPONENT
// ============================================================
export default function Page() {
  const status = useGameStore((s) => s.status);

  return (
    <>
      {/* Loading screen */}
      {status === "loading" && <LoadingScreen />}

      {/* Main game (always rendered, hidden behind loading) */}
      <GameLayout />

      {/* Overlays */}
      <TrumpTweetOverlay />
      <GameOverScreen />
    </>
  );
}
