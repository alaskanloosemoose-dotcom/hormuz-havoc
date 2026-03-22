// ============================================================
// HORMUZ HAVOC 2026 — Sound Manager
// Howler.js wrapper for all game audio
// CC0 sounds from Kenney.nl and Freesound.org
// ============================================================

"use client";

import { Howl, Howler } from "howler";

// ============================================================
// SOUND DEFINITIONS
// Files go in /public/sounds/
// Using Kenney.nl Impact Sounds + Space Shooter Redux packs (CC0)
// ============================================================
type SoundKey =
  | "explosion"
  | "swarm"
  | "minesweep"
  | "escort"
  | "trump"
  | "airstrike"
  | "win"
  | "lose"
  | "click"
  | "phase";

// Sound configuration — paths relative to /public
const SOUND_CONFIG: Record<SoundKey, { src: string[]; volume: number; loop?: boolean }> = {
  explosion: {
    src: ["/sounds/explosion.wav"],
    volume: 0.7,
  },
  swarm: {
    src: ["/sounds/swarm.wav"],
    volume: 0.5,
  },
  minesweep: {
    src: ["/sounds/minesweep.wav"],
    volume: 0.6,
  },
  escort: {
    src: ["/sounds/escort.wav"],
    volume: 0.6,
  },
  trump: {
    src: ["/sounds/trump.wav"],
    volume: 0.8,
  },
  airstrike: {
    src: ["/sounds/airstrike.wav"],
    volume: 0.7,
  },
  win: {
    src: ["/sounds/win.wav"],
    volume: 0.9,
  },
  lose: {
    src: ["/sounds/lose.wav"],
    volume: 0.8,
  },
  click: {
    src: ["/sounds/click.wav"],
    volume: 0.4,
  },
  phase: {
    src: ["/sounds/phase.wav"],
    volume: 0.3,
  },
};

// ============================================================
// SOUND MANAGER CLASS
// ============================================================
class SoundManager {
  private sounds: Partial<Record<SoundKey, Howl>> = {};
  private initialized = false;
  private muted = false;
  private volume = 0.8;

  // Lazy-initialize sounds on first user interaction
  init(): void {
    if (this.initialized || typeof window === "undefined") return;
    this.initialized = true;

    // Load all sounds
    for (const [key, config] of Object.entries(SOUND_CONFIG)) {
      this.sounds[key as SoundKey] = new Howl({
        src: config.src,
        volume: config.volume * this.volume,
        loop: config.loop ?? false,
        // Gracefully handle missing files
        onloaderror: () => {
          console.warn(`[SoundManager] Could not load sound: ${key}`);
        },
      });
    }

    Howler.volume(this.volume);
  }

  play(key: SoundKey): void {
    if (!this.initialized) this.init();
    if (this.muted) return;

    const sound = this.sounds[key];
    if (sound) {
      // Stop previous instance to prevent overlap on rapid clicks
      if (key !== "win" && key !== "lose") {
        sound.stop();
      }
      sound.play();
    }
  }

  setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    Howler.volume(this.volume);
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    Howler.mute(this.muted);
    return this.muted;
  }

  isMuted(): boolean {
    return this.muted;
  }
}

// Singleton instance
export const soundManager = new SoundManager();

// ============================================================
// SOUND MAPPING — maps game actions to sounds
// ============================================================
export function playSoundForAction(action: string): void {
  switch (action) {
    case "minesweep":
      soundManager.play("minesweep");
      break;
    case "escort":
      soundManager.play("escort");
      break;
    case "airstrike":
      soundManager.play("airstrike");
      break;
    case "diplomacy":
      soundManager.play("click");
      break;
  }
}

export function playSoundForExplosion(type: string): void {
  switch (type) {
    case "explosion":
    case "mine":
    case "missile":
      soundManager.play("explosion");
      break;
    case "swarm":
      soundManager.play("swarm");
      break;
  }
}
