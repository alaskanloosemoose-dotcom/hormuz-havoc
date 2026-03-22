"use client";

// ============================================================
// HORMUZ HAVOC 2026 — PixiJS Game Map
// WebGL-powered interactive map of the Strait of Hormuz
// Features: animated tankers, mines, swarm boats, explosions
// Built with PixiJS v8 + @pixi/react
// ============================================================

import { useEffect, useRef, useCallback } from "react";
import * as PIXI from "pixi.js";
import { useGameStore } from "@/lib/gameStore";
import { ExplosionEvent } from "@/lib/types";
import { playSoundForExplosion } from "@/lib/soundManager";

// ============================================================
// MAP DIMENSIONS
// ============================================================
const MAP_WIDTH = 600;
const MAP_HEIGHT = 380;

// ============================================================
// COLOR PALETTE
// ============================================================
const COLORS = {
  oceanDeep: 0x0a1628,
  oceanMid: 0x0d2040,
  oceanSurface: 0x1a3a6b,
  oceanShimmer: 0x2563eb,
  waveLight: 0x3b82f6,
  iranCoast: 0x8b6914,
  iranCoastLight: 0xc4922a,
  omanCoast: 0x6b7c3a,
  omanCoastLight: 0x8fa84e,
  tankerHull: 0x4a5568,
  tankerDeck: 0x718096,
  tankerLight: 0xfbbf24,
  mineYellow: 0xffd700,
  mineOrange: 0xff6600,
  swarmBoatRed: 0xef4444,
  swarmBoatDark: 0x991b1b,
  explosionCore: 0xffffff,
  explosionFire: 0xff6b00,
  explosionOuter: 0xff0000,
  smokeGray: 0x6b7280,
  missileTrail: 0xff4500,
  wakeWhite: 0xe2e8f0,
  glowRed: 0xff0000,
  glowGreen: 0x00ff41,
};

// ============================================================
// ENTITY TYPES
// ============================================================
interface Tanker {
  container: PIXI.Container;
  x: number;
  y: number;
  speed: number;
  wakeParticles: PIXI.Graphics[];
}

interface Mine {
  container: PIXI.Container;
  x: number;
  y: number;
  bobOffset: number;
  pulseTime: number;
}

interface SwarmBoat {
  container: PIXI.Container;
  x: number;
  y: number;
  speed: number;
  angle: number;
  active: boolean;
}

interface ExplosionParticle {
  graphics: PIXI.Graphics;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: number;
}

// ============================================================
// GAME MAP COMPONENT
// ============================================================
export default function GameMap() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<PIXI.Application | null>(null);
  const tankersRef = useRef<Tanker[]>([]);
  const minesRef = useRef<Mine[]>([]);
  const swarmBoatsRef = useRef<SwarmBoat[]>([]);
  const explosionParticlesRef = useRef<ExplosionParticle[]>([]);
  const explosionLayerRef = useRef<PIXI.Container | null>(null);
  const timeRef = useRef(0);
  const prevExplosionsRef = useRef<string[]>([]);

  const explosions = useGameStore((s) => s.explosions);
  const stats = useGameStore((s) => s.stats);

  // ============================================================
  // DRAW OCEAN BACKGROUND
  // ============================================================
  const drawOcean = useCallback((app: PIXI.Application) => {
    const bg = new PIXI.Graphics();

    // Deep ocean gradient (simulated with layered rects)
    bg.rect(0, 0, MAP_WIDTH, MAP_HEIGHT).fill({ color: COLORS.oceanDeep });
    bg.rect(0, MAP_HEIGHT * 0.3, MAP_WIDTH, MAP_HEIGHT * 0.7).fill({
      color: COLORS.oceanMid,
      alpha: 0.6,
    });

    // Ocean shimmer lines
    for (let i = 0; i < 8; i++) {
      const y = 80 + i * 28;
      const alpha = 0.05 + Math.random() * 0.08;
      bg.rect(0, y, MAP_WIDTH, 2).fill({
        color: COLORS.waveLight,
        alpha,
      });
    }

    app.stage.addChild(bg);
    return bg;
  }, []);

  // ============================================================
  // DRAW IRAN COASTLINE (top)
  // ============================================================
  const drawIranCoast = useCallback((app: PIXI.Application) => {
    const coast = new PIXI.Graphics();

    // Main coast body
    coast
      .moveTo(0, 0)
      .lineTo(MAP_WIDTH, 0)
      .lineTo(MAP_WIDTH, 65)
      .lineTo(480, 55)
      .lineTo(420, 70)
      .lineTo(360, 58)
      .lineTo(300, 72)
      .lineTo(240, 60)
      .lineTo(180, 68)
      .lineTo(120, 55)
      .lineTo(60, 65)
      .lineTo(0, 58)
      .closePath()
      .fill({ color: COLORS.iranCoast });

    // Coast highlight
    coast
      .moveTo(0, 58)
      .lineTo(60, 65)
      .lineTo(120, 55)
      .lineTo(180, 68)
      .lineTo(240, 60)
      .lineTo(300, 72)
      .lineTo(360, 58)
      .lineTo(420, 70)
      .lineTo(480, 55)
      .lineTo(MAP_WIDTH, 65)
      .stroke({ color: COLORS.iranCoastLight, width: 2, alpha: 0.8 });

    // IRAN label
    const iranLabel = new PIXI.Text({
      text: "🇮🇷 IRAN",
      style: {
        fontFamily: "Courier New",
        fontSize: 11,
        fill: 0xe8c56a,
        fontWeight: "bold",
      },
    });
    iranLabel.x = 10;
    iranLabel.y = 8;
    coast.addChild(iranLabel);

    // Missile launcher sites (glowing red dots)
    const launcherPositions = [80, 180, 280, 380, 480];
    launcherPositions.forEach((lx) => {
      // Base structure
      const launcher = new PIXI.Graphics();
      launcher.rect(lx - 4, 45, 8, 12).fill({ color: 0x374151 });
      launcher.rect(lx - 6, 53, 12, 4).fill({ color: 0x4b5563 });
      // Glowing red light
      launcher.circle(lx, 44, 4).fill({ color: COLORS.glowRed, alpha: 0.9 });
      launcher.circle(lx, 44, 7).fill({ color: COLORS.glowRed, alpha: 0.3 });
      coast.addChild(launcher);
    });

    app.stage.addChild(coast);
    return coast;
  }, []);

  // ============================================================
  // DRAW OMAN COASTLINE (bottom)
  // ============================================================
  const drawOmanCoast = useCallback((app: PIXI.Application) => {
    const coast = new PIXI.Graphics();

    coast
      .moveTo(0, MAP_HEIGHT)
      .lineTo(MAP_WIDTH, MAP_HEIGHT)
      .lineTo(MAP_WIDTH, MAP_HEIGHT - 55)
      .lineTo(520, MAP_HEIGHT - 65)
      .lineTo(440, MAP_HEIGHT - 52)
      .lineTo(360, MAP_HEIGHT - 68)
      .lineTo(280, MAP_HEIGHT - 55)
      .lineTo(200, MAP_HEIGHT - 62)
      .lineTo(120, MAP_HEIGHT - 50)
      .lineTo(60, MAP_HEIGHT - 60)
      .lineTo(0, MAP_HEIGHT - 52)
      .closePath()
      .fill({ color: COLORS.omanCoast });

    // Coast highlight
    coast
      .moveTo(0, MAP_HEIGHT - 52)
      .lineTo(60, MAP_HEIGHT - 60)
      .lineTo(120, MAP_HEIGHT - 50)
      .lineTo(200, MAP_HEIGHT - 62)
      .lineTo(280, MAP_HEIGHT - 55)
      .lineTo(360, MAP_HEIGHT - 68)
      .lineTo(440, MAP_HEIGHT - 52)
      .lineTo(520, MAP_HEIGHT - 65)
      .lineTo(MAP_WIDTH, MAP_HEIGHT - 55)
      .stroke({ color: COLORS.omanCoastLight, width: 2, alpha: 0.8 });

    // OMAN label
    const omanLabel = new PIXI.Text({
      text: "🇴🇲 OMAN",
      style: {
        fontFamily: "Courier New",
        fontSize: 11,
        fill: 0xd1fae5,
        fontWeight: "bold",
      },
    });
    omanLabel.x = 10;
    omanLabel.y = MAP_HEIGHT - 48;
    coast.addChild(omanLabel);

    app.stage.addChild(coast);
    return coast;
  }, []);

  // ============================================================
  // CREATE TANKER
  // ============================================================
  const createTanker = useCallback(
    (app: PIXI.Application, startX: number, y: number): Tanker => {
      const container = new PIXI.Container();

      // Hull
      const hull = new PIXI.Graphics();
      hull
        .moveTo(0, 8)
        .lineTo(8, 0)
        .lineTo(52, 0)
        .lineTo(60, 8)
        .lineTo(52, 16)
        .lineTo(8, 16)
        .closePath()
        .fill({ color: COLORS.tankerHull });

      // Deck
      hull.rect(12, 3, 36, 10).fill({ color: COLORS.tankerDeck });

      // Superstructure
      hull.rect(40, -4, 14, 12).fill({ color: 0x374151 });
      hull.rect(42, -8, 10, 6).fill({ color: 0x4b5563 });

      // Navigation lights
      hull.circle(4, 8, 2).fill({ color: COLORS.tankerLight, alpha: 0.9 });
      hull.circle(56, 8, 2).fill({ color: 0xef4444, alpha: 0.9 });

      // Oil tanks
      for (let i = 0; i < 3; i++) {
        hull.rect(14 + i * 10, 5, 8, 6).fill({ color: 0x6b7280 });
      }

      container.addChild(hull);
      container.x = startX;
      container.y = y;

      app.stage.addChild(container);

      return {
        container,
        x: startX,
        y,
        speed: 0.3 + Math.random() * 0.2,
        wakeParticles: [],
      };
    },
    []
  );

  // ============================================================
  // CREATE MINE
  // ============================================================
  const createMine = useCallback(
    (app: PIXI.Application, x: number, y: number): Mine => {
      const container = new PIXI.Container();

      // Mine body
      const body = new PIXI.Graphics();
      body.circle(0, 0, 8).fill({ color: COLORS.mineYellow });
      body.circle(0, 0, 6).fill({ color: 0xd97706 });

      // Spikes
      const spikeAngles = [0, 45, 90, 135, 180, 225, 270, 315];
      spikeAngles.forEach((angle) => {
        const rad = (angle * Math.PI) / 180;
        body
          .moveTo(Math.cos(rad) * 8, Math.sin(rad) * 8)
          .lineTo(Math.cos(rad) * 13, Math.sin(rad) * 13)
          .stroke({ color: COLORS.mineYellow, width: 2 });
        body.circle(Math.cos(rad) * 13, Math.sin(rad) * 13, 2).fill({
          color: COLORS.mineOrange,
        });
      });

      // Glow effect
      const glow = new PIXI.Graphics();
      glow.circle(0, 0, 18).fill({ color: COLORS.mineYellow, alpha: 0.15 });

      container.addChild(glow);
      container.addChild(body);
      container.x = x;
      container.y = y;

      app.stage.addChild(container);

      return {
        container,
        x,
        y,
        bobOffset: Math.random() * Math.PI * 2,
        pulseTime: 0,
      };
    },
    []
  );

  // ============================================================
  // CREATE SWARM BOAT
  // ============================================================
  const createSwarmBoat = useCallback(
    (app: PIXI.Application, x: number, y: number): SwarmBoat => {
      const container = new PIXI.Container();

      // Boat hull
      const hull = new PIXI.Graphics();
      hull
        .moveTo(0, 4)
        .lineTo(4, 0)
        .lineTo(20, 0)
        .lineTo(24, 4)
        .lineTo(20, 8)
        .lineTo(4, 8)
        .closePath()
        .fill({ color: COLORS.swarmBoatRed });

      // Speed lines
      hull
        .moveTo(-5, 2)
        .lineTo(-12, 2)
        .stroke({ color: COLORS.swarmBoatDark, width: 1, alpha: 0.6 });
      hull
        .moveTo(-5, 6)
        .lineTo(-14, 6)
        .stroke({ color: COLORS.swarmBoatDark, width: 1, alpha: 0.4 });

      container.addChild(hull);
      container.x = x;
      container.y = y;

      app.stage.addChild(container);

      return {
        container,
        x,
        y,
        speed: 1.5 + Math.random() * 1.0,
        angle: Math.PI + (Math.random() - 0.5) * 0.5, // Moving left (toward convoy)
        active: true,
      };
    },
    []
  );

  // ============================================================
  // CREATE EXPLOSION
  // ============================================================
  const createExplosion = useCallback(
    (layer: PIXI.Container, x: number, y: number, type: string) => {
      playSoundForExplosion(type);

      const particleCount = type === "explosion" ? 30 : type === "mine" ? 20 : 15;
      const newParticles: ExplosionParticle[] = [];

      for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount + Math.random() * 0.5;
        const speed = 2 + Math.random() * 4;
        const size = 3 + Math.random() * 6;
        const colorChoice = Math.random();
        const color =
          colorChoice < 0.3
            ? COLORS.explosionCore
            : colorChoice < 0.6
              ? COLORS.explosionFire
              : colorChoice < 0.85
                ? COLORS.explosionOuter
                : COLORS.smokeGray;

        const g = new PIXI.Graphics();
        g.circle(0, 0, size).fill({ color });
        g.x = x;
        g.y = y;
        layer.addChild(g);

        newParticles.push({
          graphics: g,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1.0,
          maxLife: 1.0,
          size,
          color,
        });
      }

      // Flash ring
      const ring = new PIXI.Graphics();
      ring.circle(0, 0, 5).fill({ color: 0xffffff, alpha: 0.9 });
      ring.x = x;
      ring.y = y;
      layer.addChild(ring);

      // Animate ring expansion
      let ringScale = 1;
      const ringTicker = (ticker: PIXI.Ticker) => {
        ringScale += ticker.deltaTime * 0.3;
        ring.scale.set(ringScale);
        ring.alpha = Math.max(0, 1 - ringScale / 8);
        if (ring.alpha <= 0) {
          layer.removeChild(ring);
          ring.destroy();
          PIXI.Ticker.shared.remove(ringTicker);
        }
      };
      PIXI.Ticker.shared.add(ringTicker);

      explosionParticlesRef.current.push(...newParticles);
    },
    []
  );

  // ============================================================
  // DRAW WAVE ANIMATION
  // ============================================================
  const waveLayerRef = useRef<PIXI.Graphics | null>(null);

  const updateWaves = useCallback((time: number, waveLayer: PIXI.Graphics) => {
    waveLayer.clear();

    // Animated wave lines
    for (let i = 0; i < 6; i++) {
      const baseY = 100 + i * 35;
      const alpha = 0.06 + i * 0.01;

      waveLayer.moveTo(0, baseY);
      for (let x = 0; x <= MAP_WIDTH; x += 20) {
        const y = baseY + Math.sin((x / 80 + time * 0.02 + i * 0.5) * Math.PI) * 3;
        waveLayer.lineTo(x, y);
      }
      waveLayer.stroke({ color: COLORS.waveLight, width: 1.5, alpha });
    }
  }, []);

  // ============================================================
  // DRAW OIL FLOW INDICATOR
  // ============================================================
  const oilFlowIndicatorRef = useRef<PIXI.Container | null>(null);

  const updateOilFlowIndicator = useCallback(
    (container: PIXI.Container, oilFlow: number) => {
      container.removeChildren();

      // Background bar
      const bg = new PIXI.Graphics();
      bg.rect(10, 10, 200, 12).fill({ color: 0x1e3a5f, alpha: 0.8 });
      bg.rect(10, 10, 200, 12).stroke({ color: 0x3b82f6, width: 1, alpha: 0.5 });

      // Fill bar
      const fillWidth = (oilFlow / 100) * 200;
      const fillColor =
        oilFlow > 60 ? 0x22c55e : oilFlow > 30 ? 0xf59e0b : 0xef4444;
      bg.rect(10, 10, fillWidth, 12).fill({ color: fillColor, alpha: 0.9 });

      // Label
      const label = new PIXI.Text({
        text: `⛽ OIL FLOW: ${oilFlow}%`,
        style: {
          fontFamily: "Courier New",
          fontSize: 10,
          fill: 0xe2e8f0,
          fontWeight: "bold",
        },
      });
      label.x = 10;
      label.y = 26;

      container.addChild(bg);
      container.addChild(label);
    },
    []
  );

  // ============================================================
  // MAIN PIXI INITIALIZATION
  // ============================================================
  useEffect(() => {
    if (!canvasRef.current) return;

    let app: PIXI.Application;

    const initPixi = async () => {
      app = new PIXI.Application();
      await app.init({
        width: MAP_WIDTH,
        height: MAP_HEIGHT,
        backgroundColor: COLORS.oceanDeep,
        antialias: true,
        resolution: window.devicePixelRatio || 1,
        autoDensity: true,
      });

      appRef.current = app;

      if (canvasRef.current) {
        canvasRef.current.appendChild(app.canvas);
      }

      // ============================================================
      // BUILD SCENE LAYERS
      // ============================================================

      // Layer 0: Ocean background
      drawOcean(app);

      // Layer 1: Wave animation layer
      const waveLayer = new PIXI.Graphics();
      app.stage.addChild(waveLayer);
      waveLayerRef.current = waveLayer;

      // Layer 2: Iran coastline
      drawIranCoast(app);

      // Layer 3: Oman coastline
      drawOmanCoast(app);

      // Layer 4: Mines (3 mines scattered in the strait)
      const minePositions = [
        { x: 150, y: 160 },
        { x: 300, y: 200 },
        { x: 450, y: 170 },
      ];
      minePositions.forEach(({ x, y }) => {
        minesRef.current.push(createMine(app, x, y));
      });

      // Layer 5: Tanker convoy (3 tankers)
      const tankerYPositions = [140, 190, 240];
      tankerYPositions.forEach((y, i) => {
        tankersRef.current.push(createTanker(app, -80 - i * 100, y));
      });

      // Layer 6: Iranian swarm boats (5 boats on Iran side)
      const swarmPositions = [
        { x: 520, y: 100 },
        { x: 560, y: 120 },
        { x: 540, y: 140 },
        { x: 580, y: 105 },
        { x: 510, y: 130 },
      ];
      swarmPositions.forEach(({ x, y }) => {
        swarmBoatsRef.current.push(createSwarmBoat(app, x, y));
      });

      // Layer 7: Explosion effects layer
      const explosionLayer = new PIXI.Container();
      app.stage.addChild(explosionLayer);
      explosionLayerRef.current = explosionLayer;

      // Layer 8: Oil flow HUD
      const oilFlowContainer = new PIXI.Container();
      app.stage.addChild(oilFlowContainer);
      oilFlowIndicatorRef.current = oilFlowContainer;
      updateOilFlowIndicator(oilFlowContainer, 20);

      // ============================================================
      // MAIN ANIMATION TICKER
      // ============================================================
      app.ticker.add((ticker) => {
        timeRef.current += ticker.deltaTime;
        const t = timeRef.current;

        // Update waves
        if (waveLayerRef.current) {
          updateWaves(t, waveLayerRef.current);
        }

        // Animate tankers (move left to right across strait)
        tankersRef.current.forEach((tanker) => {
          tanker.x += tanker.speed * ticker.deltaTime;
          if (tanker.x > MAP_WIDTH + 80) {
            tanker.x = -80;
          }
          tanker.container.x = tanker.x;

          // Bob slightly
          tanker.container.y =
            tanker.y + Math.sin(t * 0.03 + tanker.x * 0.01) * 1.5;

          // Wake trail (draw behind tanker)
          if (Math.floor(t) % 3 === 0) {
            const wake = new PIXI.Graphics();
            wake.ellipse(tanker.x - 5, tanker.y + 8, 15, 4).fill({
              color: COLORS.wakeWhite,
              alpha: 0.3,
            });
            app.stage.addChildAt(wake, 1);
            // Fade and remove wake
            let wakeAlpha = 0.3;
            const wakeTicker = (wt: PIXI.Ticker) => {
              wakeAlpha -= 0.01 * wt.deltaTime;
              wake.alpha = wakeAlpha;
              if (wakeAlpha <= 0) {
                app.stage.removeChild(wake);
                wake.destroy();
                app.ticker.remove(wakeTicker);
              }
            };
            app.ticker.add(wakeTicker);
          }

          // ── COLLISION: Tanker vs Mines ──────────────────────
          const tankerCX = tanker.x + 30; // center of 60px tanker
          const tankerCY = tanker.container.y + 8;

          minesRef.current.forEach((mine) => {
            if (!mine.container.visible) return; // already exploded
            const dx = tankerCX - mine.container.x;
            const dy = tankerCY - mine.container.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 28) {
              // HIT! Explode the mine
              if (explosionLayerRef.current) {
                createExplosion(
                  explosionLayerRef.current,
                  mine.container.x,
                  mine.container.y,
                  "mine"
                );
              }
              // Hide mine (it's been detonated)
              mine.container.visible = false;
              // Flash tanker red
              tanker.container.alpha = 0.4;
              setTimeout(() => {
                tanker.container.alpha = 1;
              }, 400);
              // Respawn mine at new position after 8s
              const origX = mine.x;
              const origY = mine.y;
              setTimeout(() => {
                mine.container.visible = true;
                mine.x = 80 + Math.random() * 440;
                mine.y = 100 + Math.random() * 180;
                mine.container.x = mine.x;
                mine.container.y = mine.y;
              }, 8000);
            }
          });

          // ── COLLISION: Tanker vs Swarm Boats ─────────────────
          swarmBoatsRef.current.forEach((boat) => {
            if (!boat.active) return;
            const dx = tankerCX - boat.x;
            const dy = tankerCY - boat.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 35) {
              // Swarm boat rams tanker — small explosion
              if (explosionLayerRef.current) {
                createExplosion(
                  explosionLayerRef.current,
                  boat.x,
                  boat.y,
                  "swarm"
                );
              }
              // Bounce boat away
              boat.angle = Math.atan2(boat.y - tankerCY, boat.x - tankerCX);
              boat.x += Math.cos(boat.angle) * 20;
              boat.y += Math.sin(boat.angle) * 20;
              // Flash tanker
              tanker.container.alpha = 0.5;
              setTimeout(() => {
                tanker.container.alpha = 1;
              }, 300);
            }
          });
        });

        // Animate mines (bob and pulse)
        minesRef.current.forEach((mine) => {
          if (!mine.container.visible) return;
          mine.pulseTime += ticker.deltaTime * 0.05;
          const bob = Math.sin(t * 0.04 + mine.bobOffset) * 3;
          mine.container.y = mine.y + bob;

          // Pulse glow
          const pulse = 0.1 + Math.sin(mine.pulseTime * 3) * 0.08;
          const glowChild = mine.container.children[0] as PIXI.Graphics;
          if (glowChild) {
            glowChild.alpha = pulse;
          }
        });

        // Animate swarm boats (patrol pattern)
        swarmBoatsRef.current.forEach((boat, i) => {
          if (!boat.active) return;

          // Patrol back and forth
          boat.x += Math.cos(boat.angle) * boat.speed * ticker.deltaTime * 0.5;
          boat.y += Math.sin(t * 0.02 + i) * 0.3;

          // Bounce off boundaries
          if (boat.x < 350 || boat.x > MAP_WIDTH - 10) {
            boat.angle = Math.PI - boat.angle;
          }
          if (boat.y < 80 || boat.y > 160) {
            boat.y = Math.max(80, Math.min(160, boat.y));
          }

          boat.container.x = boat.x;
          boat.container.y = boat.y;

          // Face direction of travel
          boat.container.scale.x = Math.cos(boat.angle) > 0 ? 1 : -1;
        });

        // Update explosion particles
        explosionParticlesRef.current = explosionParticlesRef.current.filter(
          (particle) => {
            particle.life -= 0.025 * ticker.deltaTime;
            particle.vx *= 0.95;
            particle.vy *= 0.95;
            particle.vy += 0.05 * ticker.deltaTime; // gravity

            particle.graphics.x += particle.vx * ticker.deltaTime;
            particle.graphics.y += particle.vy * ticker.deltaTime;
            particle.graphics.alpha = particle.life;
            particle.graphics.scale.set(particle.life * 0.8 + 0.2);

            if (particle.life <= 0) {
              if (explosionLayerRef.current) {
                explosionLayerRef.current.removeChild(particle.graphics);
              }
              particle.graphics.destroy();
              return false;
            }
            return true;
          }
        );
      });
    };

    initPixi();

    return () => {
      if (appRef.current) {
        appRef.current.destroy(true, { children: true });
        appRef.current = null;
      }
      tankersRef.current = [];
      minesRef.current = [];
      swarmBoatsRef.current = [];
      explosionParticlesRef.current = [];
    };
  }, [
    drawOcean,
    drawIranCoast,
    drawOmanCoast,
    createTanker,
    createMine,
    createSwarmBoat,
    updateWaves,
    updateOilFlowIndicator,
  ]);

  // ============================================================
  // REACT TO EXPLOSION EVENTS FROM STORE
  // ============================================================
  useEffect(() => {
    if (!explosionLayerRef.current || !appRef.current) return;

    explosions.forEach((explosion: ExplosionEvent) => {
      if (!prevExplosionsRef.current.includes(explosion.id)) {
        prevExplosionsRef.current.push(explosion.id);
        createExplosion(
          explosionLayerRef.current!,
          explosion.x,
          explosion.y,
          explosion.type
        );
      }
    });

    // Clean up old IDs
    const currentIds = explosions.map((e) => e.id);
    prevExplosionsRef.current = prevExplosionsRef.current.filter((id) =>
      currentIds.includes(id)
    );
  }, [explosions, createExplosion]);

  // ============================================================
  // UPDATE OIL FLOW INDICATOR
  // ============================================================
  useEffect(() => {
    if (oilFlowIndicatorRef.current) {
      updateOilFlowIndicator(oilFlowIndicatorRef.current, stats.oilFlow);
    }
  }, [stats.oilFlow, updateOilFlowIndicator]);

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <div className="relative">
      {/* PixiJS Canvas Container */}
      <div
        ref={canvasRef}
        className="pixi-container rounded-lg overflow-hidden"
        style={{
          width: MAP_WIDTH,
          height: MAP_HEIGHT,
          maxWidth: "100%",
          boxShadow:
            "0 0 30px rgba(37, 99, 235, 0.4), 0 0 60px rgba(37, 99, 235, 0.2), inset 0 0 30px rgba(0,0,0,0.5)",
          border: "1px solid rgba(59, 130, 246, 0.4)",
        }}
      />

      {/* Map overlay labels */}
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none"
        style={{ height: MAP_HEIGHT }}
      >
        {/* Strait label */}
        <div
          className="absolute text-center"
          style={{ top: "45%", left: "50%", transform: "translate(-50%, -50%)" }}
        >
          <div
            className="text-xs font-bold tracking-widest opacity-40"
            style={{ color: "#93c5fd", fontFamily: "Courier New" }}
          >
            ◄ STRAIT OF HORMUZ ►
          </div>
        </div>

        {/* Phase indicator */}
        <div
          className="absolute bottom-2 right-2 text-xs font-bold"
          style={{ color: "#00ff41", fontFamily: "Courier New" }}
        >
          PHASE {stats.phase}
        </div>
      </div>
    </div>
  );
}
