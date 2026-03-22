// ============================================================
// HORMUZ HAVOC 2026 — Zustand Game Store
// Full game state management with all mechanics
// Based on original HTML prototype game logic
// ============================================================

"use client";

import { create } from "zustand";
import {
  GameState,
  GameStats,
  ActionType,
  LogEntry,
  LogLevel,
  ExplosionEvent,
  HighScore,
} from "./types";
import {
  TRUMP_TWEETS,
  IRANIAN_ESCALATIONS,
  ACTION_OUTCOMES,
  LOADING_FACTS,
  PHASE_MESSAGES,
  WIN_MESSAGES,
  LOSE_MESSAGES,
} from "./gameData";

// ============================================================
// HELPERS
// ============================================================
function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getHighScores(): HighScore[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem("hormuz-havoc-scores");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveHighScores(scores: HighScore[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem("hormuz-havoc-scores", JSON.stringify(scores));
  } catch {
    // ignore
  }
}

// ============================================================
// INITIAL STATE
// ============================================================
const INITIAL_STATS: GameStats = {
  oilFlow: 20,
  economy: 75,
  fleet: 80,
  phase: 0,
};

// ============================================================
// ZUSTAND STORE
// ============================================================
export const useGameStore = create<GameState>((set, get) => ({
  // State
  stats: { ...INITIAL_STATS },
  status: "loading",
  currentTweet: null,
  showTweetOverlay: false,
  tweetIndex: 0,
  logs: [
    {
      id: generateId(),
      text: "🌊 COALITION COMMAND ONLINE. Welcome, Admiral. The Strait of Hormuz is CLOSED.",
      level: "system",
      timestamp: Date.now(),
    },
    {
      id: generateId(),
      text: "📡 Intelligence reports: Iran has deployed mines, swarm boats, and missile batteries.",
      level: "warning",
      timestamp: Date.now() + 1,
    },
    {
      id: generateId(),
      text: "🎯 MISSION: Restore oil flow to 100% before the economy or fleet collapses.",
      level: "info",
      timestamp: Date.now() + 2,
    },
  ],
  explosions: [],
  highScores: getHighScores(),
  loadingFact: randomFrom(LOADING_FACTS),

  // ============================================================
  // ADD LOG ENTRY
  // ============================================================
  addLog: (text: string, level: LogLevel) => {
    const entry: LogEntry = {
      id: generateId(),
      text,
      level,
      timestamp: Date.now(),
    };
    set((state) => ({
      logs: [...state.logs.slice(-49), entry], // Keep last 50 entries
    }));
  },

  // ============================================================
  // ADD/REMOVE EXPLOSION EFFECTS
  // ============================================================
  addExplosion: (x: number, y: number, type: ExplosionEvent["type"]) => {
    const explosion: ExplosionEvent = {
      id: generateId(),
      x,
      y,
      type,
    };
    set((state) => ({
      explosions: [...state.explosions, explosion],
    }));
    // Auto-remove after animation
    setTimeout(() => {
      get().removeExplosion(explosion.id);
    }, 2000);
  },

  removeExplosion: (id: string) => {
    set((state) => ({
      explosions: state.explosions.filter((e) => e.id !== id),
    }));
  },

  // ============================================================
  // DISMISS TRUMP TWEET
  // ============================================================
  dismissTweet: () => {
    set({ showTweetOverlay: false, currentTweet: null });
  },

  // ============================================================
  // SAVE HIGH SCORE
  // ============================================================
  saveHighScore: (name: string) => {
    const { stats } = get();
    const newScore: HighScore = {
      name,
      phase: stats.phase,
      oilFlow: stats.oilFlow,
      date: new Date().toLocaleDateString(),
    };
    const scores = [...get().highScores, newScore]
      .sort((a, b) => b.oilFlow - a.oilFlow || b.phase - a.phase)
      .slice(0, 10); // Top 10
    saveHighScores(scores);
    set({ highScores: scores });
  },

  // ============================================================
  // RESET GAME
  // ============================================================
  resetGame: () => {
    set({
      stats: { ...INITIAL_STATS },
      status: "playing",
      currentTweet: null,
      showTweetOverlay: false,
      tweetIndex: 0,
      explosions: [],
      loadingFact: randomFrom(LOADING_FACTS),
      logs: [
        {
          id: generateId(),
          text: "🌊 COALITION COMMAND REBOOTED. New mission started. Good luck, Admiral.",
          level: "system",
          timestamp: Date.now(),
        },
        {
          id: generateId(),
          text: "📡 Intel: Iran has re-mined the strait. They never learn.",
          level: "warning",
          timestamp: Date.now() + 1,
        },
      ],
    });
  },

  // ============================================================
  // PERFORM ACTION — Core game mechanic
  // ============================================================
  performAction: (action: ActionType) => {
    const state = get();
    if (state.status !== "playing") return;

    const outcome = ACTION_OUTCOMES[action];
    const success = Math.random() < outcome.successChance;
    const deltas = success ? outcome.successDeltas : outcome.failDeltas;

    // Log the action result
    state.addLog(
      success ? outcome.successText : outcome.failText,
      success ? "success" : "danger"
    );

    // Trigger explosion effect if applicable
    if (outcome.explosionType) {
      // Random position on the map (will be used by PixiJS)
      const x = 150 + Math.random() * 300;
      const y = 100 + Math.random() * 200;
      state.addExplosion(x, y, outcome.explosionType);
    }

    // Calculate new stats
    let newStats = {
      oilFlow: clamp(state.stats.oilFlow + deltas.oilFlow, 0, 100),
      economy: clamp(state.stats.economy + deltas.economy, 0, 100),
      fleet: clamp(state.stats.fleet + deltas.fleet, 0, 100),
      phase: state.stats.phase + 1,
    };

    // ============================================================
    // RANDOM IRANIAN ESCALATION (50% chance each phase)
    // ============================================================
    if (Math.random() < 0.5) {
      const escalation = randomFrom(IRANIAN_ESCALATIONS);
      state.addLog(escalation.text, escalation.level);

      newStats = {
        oilFlow: clamp(newStats.oilFlow + escalation.oilFlowDelta, 0, 100),
        economy: clamp(newStats.economy + escalation.economyDelta, 0, 100),
        fleet: clamp(newStats.fleet + escalation.fleetDelta, 0, 100),
        phase: newStats.phase,
      };

      if (escalation.explosionType) {
        const x = 100 + Math.random() * 400;
        const y = 80 + Math.random() * 240;
        state.addExplosion(x, y, escalation.explosionType);
      }
    }

    // ============================================================
    // PHASE FLAVOR TEXT
    // ============================================================
    if (newStats.phase % 2 === 0) {
      state.addLog(randomFrom(PHASE_MESSAGES), "info");
    }

    // ============================================================
    // TRUMP TWEET — every 3 phases
    // ============================================================
    let newTweetIndex = state.tweetIndex;
    let showTweet = false;
    let currentTweet = null;

    if (newStats.phase % 3 === 0) {
      const tweetIdx = newTweetIndex % TRUMP_TWEETS.length;
      currentTweet = TRUMP_TWEETS[tweetIdx];
      newTweetIndex = tweetIdx + 1;
      showTweet = true;
      state.addLog(
        `🐦 TRUMP ALERT: "${currentTweet.text.substring(0, 60)}..."`,
        "trump"
      );
    }

    // ============================================================
    // CHECK WIN/LOSE CONDITIONS
    // ============================================================
    let newStatus: GameState["status"] = state.status;

    if (newStats.oilFlow >= 100) {
      newStatus = "won";
      state.addLog(randomFrom(WIN_MESSAGES), "success");
    } else if (newStats.economy <= 0) {
      newStatus = "lost";
      state.addLog(randomFrom(LOSE_MESSAGES.economy), "danger");
    } else if (newStats.fleet <= 0) {
      newStatus = "lost";
      state.addLog(randomFrom(LOSE_MESSAGES.fleet), "danger");
    }

    // ============================================================
    // UPDATE STATE
    // ============================================================
    set({
      stats: newStats,
      status: newStatus,
      tweetIndex: newTweetIndex,
      currentTweet: currentTweet,
      showTweetOverlay: showTweet,
    });
  },
}));
