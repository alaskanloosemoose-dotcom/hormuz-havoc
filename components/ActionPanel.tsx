"use client";

// ============================================================
// HORMUZ HAVOC 2026 — Tactical Action Panel
// Right panel: 4 action buttons with hover glows + Trump feed
// ============================================================

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameStore } from "@/lib/gameStore";
import { ActionType } from "@/lib/types";
import { playSoundForAction, soundManager } from "@/lib/soundManager";

// ============================================================
// ACTION DEFINITIONS
// ============================================================
interface ActionDef {
  id: ActionType;
  label: string;
  icon: string;
  description: string;
  color: string;
  hoverColor: string;
  borderColor: string;
  glowColor: string;
  successRate: string;
  effect: string;
}

const ACTIONS: ActionDef[] = [
  {
    id: "minesweep",
    label: "MINESWEEP",
    icon: "⚓",
    description: "Deploy minesweepers to clear Iranian naval mines",
    color: "#1e40af",
    hoverColor: "#2563eb",
    borderColor: "#3b82f6",
    glowColor: "rgba(59, 130, 246, 0.4)",
    successRate: "75%",
    effect: "+OilFlow +Fleet",
  },
  {
    id: "escort",
    label: "ESCORT CONVOY",
    icon: "🚢",
    description: "Send warships to escort tanker convoy through the strait",
    color: "#065f46",
    hoverColor: "#059669",
    borderColor: "#10b981",
    glowColor: "rgba(16, 185, 129, 0.4)",
    successRate: "70%",
    effect: "+OilFlow +Economy",
  },
  {
    id: "airstrike",
    label: "AIR STRIKE",
    icon: "✈️",
    description: "Launch F/A-18s against Iranian missile batteries",
    color: "#7f1d1d",
    hoverColor: "#dc2626",
    borderColor: "#ef4444",
    glowColor: "rgba(239, 68, 68, 0.4)",
    successRate: "65%",
    effect: "+Fleet -Risk",
  },
  {
    id: "diplomacy",
    label: "DIPLOMATIC CALL",
    icon: "📞",
    description: "Call Tehran. They will probably hang up. Worth a shot.",
    color: "#4c1d95",
    hoverColor: "#7c3aed",
    borderColor: "#8b5cf6",
    glowColor: "rgba(139, 92, 246, 0.4)",
    successRate: "50%",
    effect: "+Economy +Fleet",
  },
];

// ============================================================
// SINGLE ACTION BUTTON
// ============================================================
function ActionButton({
  action,
  disabled,
  onClick,
}: {
  action: ActionDef;
  disabled: boolean;
  onClick: () => void;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  return (
    <motion.button
      className="btn-tactical w-full text-left rounded-lg p-3 cursor-pointer"
      style={{
        background: isHovered
          ? `linear-gradient(135deg, ${action.hoverColor}33, ${action.hoverColor}22)`
          : `linear-gradient(135deg, ${action.color}44, ${action.color}22)`,
        border: `1px solid ${isHovered ? action.borderColor : action.borderColor + "66"}`,
        boxShadow: isHovered
          ? `0 0 15px ${action.glowColor}, 0 0 30px ${action.glowColor}66`
          : "none",
        opacity: disabled ? 0.4 : 1,
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "all 0.2s ease",
      }}
      onMouseEnter={() => !disabled && setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsPressed(false);
      }}
      onMouseDown={() => !disabled && setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onClick={onClick}
      disabled={disabled}
      whileTap={disabled ? {} : { scale: 0.97 }}
    >
      <div className="flex items-start gap-2">
        {/* Icon */}
        <span className="text-xl leading-none mt-0.5">{action.icon}</span>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div
            className="text-xs font-bold tracking-wider"
            style={{
              color: isHovered ? action.borderColor : "#e2e8f0",
              fontFamily: "Courier New",
              textShadow: isHovered ? `0 0 8px ${action.borderColor}` : "none",
            }}
          >
            {action.label}
          </div>
          <div
            className="text-xs mt-0.5 leading-tight"
            style={{ color: "#64748b", fontFamily: "Courier New" }}
          >
            {action.description}
          </div>

          {/* Stats row */}
          <div className="flex gap-3 mt-1.5">
            <span
              className="text-xs"
              style={{ color: "#94a3b8", fontFamily: "Courier New" }}
            >
              ✓ {action.successRate}
            </span>
            <span
              className="text-xs font-bold"
              style={{ color: action.borderColor, fontFamily: "Courier New" }}
            >
              {action.effect}
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}

// ============================================================
// ACTION PANEL COMPONENT
// ============================================================
export default function ActionPanel() {
  const performAction = useGameStore((s) => s.performAction);
  const status = useGameStore((s) => s.status);
  const [lastAction, setLastAction] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(false);

  const isDisabled = status !== "playing" || cooldown;

  const handleAction = (action: ActionType) => {
    if (isDisabled) return;

    // Initialize sound on first interaction
    soundManager.init();
    playSoundForAction(action);

    setLastAction(action);
    setCooldown(true);

    performAction(action);

    // Brief cooldown to prevent spam
    setTimeout(() => {
      setCooldown(false);
    }, 600);
  };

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
      <div className="mb-4">
        <div
          className="text-xs font-bold tracking-widest mb-1"
          style={{ color: "#ef4444", fontFamily: "Courier New" }}
        >
          ◈ TACTICAL ACTIONS ◈
        </div>
        <div
          className="text-lg font-bold"
          style={{
            color: "#e2e8f0",
            fontFamily: "Courier New",
            textShadow: "0 0 10px rgba(239, 68, 68, 0.4)",
          }}
        >
          COMMAND OPTIONS
        </div>
        <div
          className="text-xs mt-1"
          style={{ color: "#64748b", fontFamily: "Courier New" }}
        >
          SELECT ACTION • TRUMP TWEETS EVERY 3 PHASES
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-2 flex-1">
        {ACTIONS.map((action) => (
          <ActionButton
            key={action.id}
            action={action}
            disabled={isDisabled}
            onClick={() => handleAction(action.id)}
          />
        ))}
      </div>

      {/* Last Action Feedback */}
      <AnimatePresence>
        {lastAction && (
          <motion.div
            key={lastAction + Date.now()}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-3 p-2 rounded text-center"
            style={{
              background: "rgba(34, 197, 94, 0.1)",
              border: "1px solid rgba(34, 197, 94, 0.2)",
            }}
          >
            <div
              className="text-xs"
              style={{ color: "#4ade80", fontFamily: "Courier New" }}
            >
              ▶ EXECUTING:{" "}
              {ACTIONS.find((a) => a.id === lastAction)?.label ?? lastAction.toUpperCase()}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Disabled state message */}
      {status !== "playing" && (
        <div
          className="mt-3 p-2 rounded text-center"
          style={{
            background: "rgba(239, 68, 68, 0.1)",
            border: "1px solid rgba(239, 68, 68, 0.3)",
          }}
        >
          <div
            className="text-xs font-bold"
            style={{ color: "#ef4444", fontFamily: "Courier New" }}
          >
            {status === "won" ? "🏆 MISSION COMPLETE" : "☠ MISSION FAILED"}
          </div>
        </div>
      )}

      {/* Sound toggle */}
      <button
        className="mt-3 text-xs text-center w-full py-1 rounded"
        style={{
          color: "#475569",
          fontFamily: "Courier New",
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.08)",
          cursor: "pointer",
        }}
        onClick={() => {
          soundManager.init();
          const muted = soundManager.toggleMute();
          // Visual feedback handled by button text
        }}
      >
        🔊 TOGGLE SOUND
      </button>
    </div>
  );
}
