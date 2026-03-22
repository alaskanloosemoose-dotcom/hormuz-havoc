# 🌊 Hormuz Havoc: Trump's Tweet Terror Simulator
## Color & Graphics Edition — 2026

> *"The Strait will open itself once they see our beautiful fleet." — Donald J. Trump, March 2026*

An over-the-top, sarcastic, single-player browser game about reopening the Strait of Hormuz while Trump tweets chaos. Built with the latest 2026 web stack.

---

## 🚀 Quick Start

```bash
cd hormuz-havoc
npm install
npm run dev
# Open http://localhost:3000
```

## 🎮 How to Play

1. **Click "DEPLOY FLEET"** on the loading screen
2. **Choose tactical actions** from the right panel:
   - ⚓ **MINESWEEP** — Clear Iranian naval mines (75% success)
   - 🚢 **ESCORT CONVOY** — Protect tankers through the strait (70% success)
   - ✈️ **AIR STRIKE** — Hit Iranian missile batteries (65% success)
   - 📞 **DIPLOMATIC CALL** — Call Tehran. They'll probably hang up. (50% success)
3. **Watch the map** — Tankers move, mines bob, swarm boats patrol
4. **Every 3 phases** — Trump tweets something unhinged
5. **Win** when Oil Flow reaches 100%
6. **Lose** when Economy or Fleet hits 0%

---

## 🏗️ Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| Next.js | 16.2.1 | App Router, SSR/SSG |
| React | 19.2.4 | UI Framework |
| TypeScript | 5.x | Type Safety |
| Tailwind CSS | 4.x | Styling |
| PixiJS | 8.x | WebGL Game Map |
| Zustand | 5.x | Game State |
| Framer Motion | 12.x | UI Animations |
| Howler.js | 2.x | Sound Effects |

---

## 🗂️ Project Structure

```
hormuz-havoc/
├── app/
│   ├── globals.css          # Military tactical theme + CRT effects
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main game page (3-column layout)
├── components/
│   ├── GameMap.tsx          # PixiJS WebGL map (tankers, mines, explosions)
│   ├── StatsDashboard.tsx   # Left panel: Oil Flow, Economy, Fleet stats
│   ├── ActionPanel.tsx      # Right panel: 4 tactical action buttons
│   ├── LogTerminal.tsx      # Bottom: CRT-style scrolling log
│   ├── TrumpTweetOverlay.tsx # Full-screen Trump tweet alert
│   ├── LoadingScreen.tsx    # Animated radar + sarcastic facts
│   └── GameOverScreen.tsx   # Win/Lose screen + confetti + high scores
├── lib/
│   ├── types.ts             # TypeScript interfaces
│   ├── gameData.ts          # Trump tweets, events, facts, messages
│   ├── gameStore.ts         # Zustand store (all game logic)
│   └── soundManager.ts      # Howler.js sound manager
└── public/
    └── sounds/              # CC0 sound files (add your own!)
        ├── explosion.mp3
        ├── swarm.mp3
        ├── minesweep.mp3
        ├── escort.mp3
        ├── trump.mp3
        ├── airstrike.mp3
        ├── win.mp3
        ├── lose.mp3
        ├── click.mp3
        └── phase.mp3
```

---

## 🔊 Adding Sound Effects

The game is designed to work with CC0 sound files from:
- **Kenney.nl** — [Impact Sounds Pack](https://kenney.nl/assets/impact-sounds) (CC0)
- **Freesound.org** — Search for "naval explosion", "jet flyby", "ship horn"

Place `.mp3` files in `/public/sounds/` matching the filenames above.

---

## 🎨 Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Ocean Deep | `#0a1628` | Background |
| Ocean Mid | `#0d2040` | Map water |
| Iran Coast | `#8b6914` | Northern coastline |
| Oman Coast | `#6b7c3a` | Southern coastline |
| Trump Gold | `#ffd700` | Tweet alerts |
| Terminal Green | `#00ff41` | CRT log text |
| Explosion Fire | `#ff6b00` | Particle effects |

---

## 📰 Based on Real 2026 Events

This game is **pure satire** inspired by:
- Trump's 48-hour Hormuz ultimatum (Guardian, March 22, 2026)
- "The Strait will open itself" (Crooks and Liars, March 2026)
- Trump's appeal for coalition ships (NYT, March 17, 2026)
- Iran's "enemy vessels" exception (Times of India, March 2026)

---

## ⚠️ Disclaimer

**SATIRE. NOT REAL MILITARY ADVICE.**  
Trump tweets are fictional (mostly).  
No actual straits were harmed in the making of this game.  
The Strait of Hormuz is a real place. Please don't close it.

---

*Built with Next.js 16 + PixiJS v8 + Framer Motion 12 + Zustand 5 + Howler.js 2*
