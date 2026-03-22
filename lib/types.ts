// ============================================================
// HORMUZ HAVOC 2026 — Type Definitions
// Based on original HTML prototype, upgraded for Next.js 15
// ============================================================

export type GameStatus = "loading" | "playing" | "won" | "lost";

export type ActionType = "minesweep" | "escort" | "airstrike" | "diplomacy";

export type LogLevel = "info" | "success" | "warning" | "danger" | "trump" | "system";

export interface LogEntry {
  id: string;
  text: string;
  level: LogLevel;
  timestamp: number;
}

export interface GameStats {
  oilFlow: number;    // 0-100, win at >= 100
  economy: number;   // 0-100, lose at <= 0
  fleet: number;     // 0-100, lose at <= 0
  phase: number;     // increments each action
}

export interface TrumpTweet {
  id: number;
  text: string;
  handle: string;
  likes: string;
  retweets: string;
}

export interface HighScore {
  name: string;
  phase: number;
  oilFlow: number;
  date: string;
}

export interface ExplosionEvent {
  id: string;
  x: number;
  y: number;
  type: "explosion" | "missile" | "mine" | "swarm";
}

export interface GameState {
  // Core stats
  stats: GameStats;
  status: GameStatus;

  // Trump tweets
  currentTweet: TrumpTweet | null;
  showTweetOverlay: boolean;
  tweetIndex: number;

  // Log
  logs: LogEntry[];

  // Effects
  explosions: ExplosionEvent[];

  // High scores
  highScores: HighScore[];

  // Loading
  loadingFact: string;

  // Actions
  performAction: (action: ActionType) => void;
  dismissTweet: () => void;
  resetGame: () => void;
  addLog: (text: string, level: LogLevel) => void;
  addExplosion: (x: number, y: number, type: ExplosionEvent["type"]) => void;
  removeExplosion: (id: string) => void;
  saveHighScore: (name: string) => void;
}
