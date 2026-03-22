"use client";

// ============================================================
// HORMUZ HAVOC 2026 — Coalition Command Dashboard
// Left panel: Stats, phase counter, fleet status
// ============================================================

import { useGameStore } from "@/lib/gameStore";

interface StatBarProps {
  label: string;
  value: number;
  max?: number;
  color: string;
  glowColor: string;
  icon: string;
  critical?: boolean;
}

function StatBar({ label, value, max = 100, color, glowColor, icon, critical }: StatBarProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const isDanger = pct < 25;
  const isWarning = pct < 50 && pct >= 25;

  const barColor = isDanger ? "#ef4444" : isWarning ? "#f59e0b" : color;
  const barGlow = isDanger ? "#ef4444" : isWarning ? "#f59e0b" : glowColor;

  return (
    <div className={`mb-4 ${critical && isDanger ? "animate-pulse" : ""}`}>
      <div className="flex justify-between items-center mb-1">
        <span
          className="text-xs font-bold tracking-wider flex items-center gap-1"
          style={{ color: "#94a3b8", fontFamily: "Courier New" }}
        >
          <span>{icon}</span>
          <span>{label}</span>
        </span>
        <span
          className="text-sm font-bold tabular-nums"
          style={{
            color: barColor,
            fontFamily: "Courier New",
            textShadow: isDanger ? `0 0 8px ${barGlow}` : "none",
          }}
        >
          {Math.round(value)}%
        </span>
      </div>

      {/* Bar track */}
      <div
        className="relative h-3 rounded-full overflow-hidden"
        style={{ background: "rgba(15, 23, 42, 0.8)", border: "1px solid rgba(255,255,255,0.1)" }}
      >
        {/* Fill */}
        <div
          className="stat-bar-fill h-full rounded-full"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${barColor}cc, ${barColor})`,
            boxShadow: `0 0 8px ${barGlow}66`,
            transition: "width 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        />

        {/* Tick marks */}
        {[25, 50, 75].map((tick) => (
          <div
            key={tick}
            className="absolute top-0 bottom-0 w-px"
            style={{
              left: `${tick}%`,
              background: "rgba(255,255,255,0.15)",
            }}
          />
        ))}
      </div>

      {/* Warning text */}
      {isDanger && (
        <div
          className="text-xs mt-0.5 font-bold"
          style={{ color: "#ef4444", fontFamily: "Courier New" }}
        >
          ⚠ CRITICAL
        </div>
      )}
    </div>
  );
}

export default function StatsDashboard() {
  const stats = useGameStore((s) => s.stats);
  const status = useGameStore((s) => s.status);

  return (
    <div
      className="h-full flex flex-col"
      style={{
        background: "linear-gradient(180deg, #0a1628 0%, #0d1f3c 100%)",
        border: "1px solid rgba(59, 130, 246, 0.3)",
        borderRadius: "12px",
        padding: "16px",
      }}
    >
      {/* Header */}
      <div className="mb-5">
        <div
          className="text-xs font-bold tracking-widest mb-1"
          style={{ color: "#3b82f6", fontFamily: "Courier New" }}
        >
          ◈ COALITION COMMAND ◈
        </div>
        <div
          className="text-lg font-bold"
          style={{
            color: "#e2e8f0",
            fontFamily: "Courier New",
            textShadow: "0 0 10px rgba(59, 130, 246, 0.5)",
          }}
        >
          FIFTH FLEET HQ
        </div>
        <div
          className="text-xs mt-1"
          style={{ color: "#64748b", fontFamily: "Courier New" }}
        >
          BAHRAIN STATION • LIVE FEED
        </div>
      </div>

      {/* Phase Counter */}
      <div
        className="mb-5 p-3 rounded-lg text-center"
        style={{
          background: "rgba(37, 99, 235, 0.1)",
          border: "1px solid rgba(37, 99, 235, 0.3)",
        }}
      >
        <div
          className="text-xs tracking-widest mb-1"
          style={{ color: "#64748b", fontFamily: "Courier New" }}
        >
          OPERATION PHASE
        </div>
        <div
          className="text-4xl font-bold tabular-nums"
          style={{
            color: "#60a5fa",
            fontFamily: "Courier New",
            textShadow: "0 0 20px rgba(96, 165, 250, 0.6)",
          }}
        >
          {String(stats.phase).padStart(2, "0")}
        </div>
        <div
          className="text-xs mt-1"
          style={{ color: "#475569", fontFamily: "Courier New" }}
        >
          ACTIONS TAKEN
        </div>
      </div>

      {/* Stats */}
      <div className="flex-1">
        <div
          className="text-xs font-bold tracking-widest mb-3"
          style={{ color: "#475569", fontFamily: "Courier New" }}
        >
          ── TACTICAL STATUS ──
        </div>

        <StatBar
          label="OIL FLOW"
          value={stats.oilFlow}
          color="#22c55e"
          glowColor="#22c55e"
          icon="⛽"
          critical
        />

        <StatBar
          label="ECONOMY"
          value={stats.economy}
          color="#f59e0b"
          glowColor="#f59e0b"
          icon="💹"
          critical
        />

        <StatBar
          label="FLEET STRENGTH"
          value={stats.fleet}
          color="#3b82f6"
          glowColor="#3b82f6"
          icon="⚓"
          critical
        />
      </div>

      {/* Win condition reminder */}
      <div
        className="mt-4 p-2 rounded text-center"
        style={{
          background: "rgba(34, 197, 94, 0.08)",
          border: "1px solid rgba(34, 197, 94, 0.2)",
        }}
      >
        <div
          className="text-xs"
          style={{ color: "#4ade80", fontFamily: "Courier New" }}
        >
          🎯 WIN: OIL FLOW ≥ 100%
        </div>
        <div
          className="text-xs mt-0.5"
          style={{ color: "#ef4444", fontFamily: "Courier New" }}
        >
          ☠ LOSE: ECONOMY OR FLEET = 0
        </div>
      </div>

      {/* Status indicator */}
      <div className="mt-3 flex items-center gap-2">
        <div
          className="w-2 h-2 rounded-full"
          style={{
            background: status === "playing" ? "#22c55e" : status === "won" ? "#ffd700" : "#ef4444",
            boxShadow: `0 0 6px ${status === "playing" ? "#22c55e" : status === "won" ? "#ffd700" : "#ef4444"}`,
            animation: status === "playing" ? "stat-pulse 2s infinite" : "none",
          }}
        />
        <span
          className="text-xs font-bold"
          style={{ color: "#64748b", fontFamily: "Courier New" }}
        >
          {status === "playing" ? "MISSION ACTIVE" : status === "won" ? "VICTORY" : "MISSION FAILED"}
        </span>
      </div>
    </div>
  );
}
