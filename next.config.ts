import type { NextConfig } from "next";

// ============================================================
// HORMUZ HAVOC 2026 — Next.js 16 Config
// Using Turbopack (default in Next.js 16)
// PixiJS works fine with Turbopack — no special config needed
// ============================================================

const nextConfig: NextConfig = {
  // Turbopack is the default in Next.js 16
  // PixiJS v8 works without special configuration
  turbopack: {},

  // Transpile PixiJS for proper ESM handling
  transpilePackages: ["pixi.js", "@pixi/react"],
};

export default nextConfig;
