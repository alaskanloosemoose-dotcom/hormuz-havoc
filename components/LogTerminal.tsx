"use client";

// ============================================================
// HORMUZ HAVOC 2026 — CRT-Style Communications Log
// Scrolling terminal with scanlines, green text, color accents
// ============================================================

import { useEffect, useRef } from "react";
import { useGameStore } from "@/lib/gameStore";
import { LogLevel } from "@/lib/types";

// ============================================================
// COLOR MAP for log levels
// ============================================================
const LOG_COLORS: Record<LogLevel, string> = {
  info: "#60a5fa",       // Blue
  success: "#4ade80",    // Green
  warning: "#fbbf24",    // Amber
  danger: "#f87171",     // Red
  trump: "#ffd700",      // Gold
  system: "#00ff41",     // Terminal green
};

const LOG_PREFIXES: Record<LogLevel, string> = {
  info: "INFO",
  success: "OK  ",
  warning: "WARN",
  danger: "CRIT",
  trump: "TWIT",
  system: "SYS ",
};

// ============================================================
// LOG TERMINAL COMPONENT
// ============================================================
export default function LogTerminal() {
  const logs = useGameStore((s) => s.logs);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new log entries
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div
      className="crt-scanlines rounded-lg overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #020a02 0%, #050f05 100%)",
        border: "1px solid rgba(0, 255, 65, 0.3)",
        boxShadow:
          "0 0 20px rgba(0, 255, 65, 0.1), inset 0 0 20px rgba(0, 0, 0, 0.5)",
        height: "160px",
      }}
    >
      {/* Terminal header */}
      <div
        className="flex items-center gap-2 px-3 py-1.5"
        style={{
          background: "rgba(0, 255, 65, 0.08)",
          borderBottom: "1px solid rgba(0, 255, 65, 0.2)",
        }}
      >
        {/* Traffic lights */}
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#ef4444" }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#f59e0b" }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#22c55e" }} />
        </div>

        <span
          className="text-xs font-bold tracking-widest flex-1 text-center"
          style={{ color: "#00ff41", fontFamily: "Courier New" }}
        >
          ◈ COALITION COMMUNICATIONS LOG ◈
        </span>

        {/* Blinking cursor indicator */}
        <span
          className="text-xs animate-pulse"
          style={{ color: "#00ff41", fontFamily: "Courier New" }}
        >
          ▮
        </span>
      </div>

      {/* Log entries */}
      <div
        ref={scrollRef}
        className="overflow-y-auto px-3 py-2"
        style={{
          height: "calc(100% - 32px)",
          scrollbarWidth: "thin",
          scrollbarColor: "rgba(0, 255, 65, 0.3) transparent",
        }}
      >
        {logs.map((entry, index) => (
          <div
            key={entry.id}
            className="flex gap-2 mb-0.5 leading-tight"
            style={{
              opacity: Math.max(0.4, 1 - (logs.length - 1 - index) * 0.04),
            }}
          >
            {/* Timestamp */}
            <span
              className="text-xs flex-shrink-0 tabular-nums"
              style={{ color: "#1a4a1a", fontFamily: "Courier New", fontSize: "10px" }}
              suppressHydrationWarning
            >
              {new Date(entry.timestamp).toLocaleTimeString("en-US", {
                hour12: false,
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
              })}
            </span>

            {/* Level badge */}
            <span
              className="text-xs flex-shrink-0 font-bold"
              style={{
                color: LOG_COLORS[entry.level],
                fontFamily: "Courier New",
                fontSize: "10px",
                textShadow:
                  entry.level === "danger" || entry.level === "trump"
                    ? `0 0 6px ${LOG_COLORS[entry.level]}`
                    : "none",
              }}
            >
              [{LOG_PREFIXES[entry.level]}]
            </span>

            {/* Message */}
            <span
              className="text-xs leading-tight"
              style={{
                color: LOG_COLORS[entry.level],
                fontFamily: "Courier New",
                fontSize: "11px",
                opacity: entry.level === "system" ? 1 : 0.9,
              }}
            >
              {entry.text}
            </span>
          </div>
        ))}

        {/* Blinking cursor at end */}
        <div
          className="text-xs animate-pulse mt-1"
          style={{ color: "#00ff41", fontFamily: "Courier New", fontSize: "11px" }}
        >
          █
        </div>
      </div>
    </div>
  );
}
