"use client";

// ============================================================
// HORMUZ HAVOC 2026 — Trump Tweet Overlay
// Full-screen alert with Framer Motion shake + sound
// Fires every 3 phases with increasingly unhinged tweets
// ============================================================

import { useEffect } from "react";
import { motion, AnimatePresence, type Variants, type Transition } from "framer-motion";
import { useGameStore } from "@/lib/gameStore";
import { soundManager } from "@/lib/soundManager";

// ============================================================
// SHAKE ANIMATION VARIANTS
// ============================================================
const overlayVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
    rotate: -2,
  },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring" as const,
      stiffness: 400,
      damping: 20,
    } as Transition,
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: -20,
    transition: { duration: 0.3 } as Transition,
  },
};

const shakeVariants: Variants = {
  shake: {
    x: [0, -12, 12, -10, 10, -6, 6, -3, 3, 0],
    transition: {
      duration: 0.6,
      ease: "easeInOut" as const,
    } as Transition,
  },
};

const backdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

// ============================================================
// TRUMP TWEET OVERLAY COMPONENT
// ============================================================
export default function TrumpTweetOverlay() {
  const showTweetOverlay = useGameStore((s) => s.showTweetOverlay);
  const currentTweet = useGameStore((s) => s.currentTweet);
  const dismissTweet = useGameStore((s) => s.dismissTweet);

  // Play sound when tweet appears
  useEffect(() => {
    if (showTweetOverlay) {
      soundManager.init();
      soundManager.play("trump");
    }
  }, [showTweetOverlay]);

  // Auto-dismiss after 8 seconds
  useEffect(() => {
    if (showTweetOverlay) {
      const timer = setTimeout(() => {
        dismissTweet();
      }, 8000);
      return () => clearTimeout(timer);
    }
  }, [showTweetOverlay, dismissTweet]);

  return (
    <AnimatePresence>
      {showTweetOverlay && currentTweet && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={{ background: "rgba(0, 0, 0, 0.75)" }}
            onClick={dismissTweet}
          />

          {/* Tweet Card */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              className="pointer-events-auto"
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{ maxWidth: "480px", width: "100%" }}
            >
              <motion.div
                animate="shake"
                variants={shakeVariants}
                className="trump-overlay rounded-2xl p-6 relative overflow-hidden"
              >
                {/* Background pattern */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)",
                    backgroundSize: "8px 8px",
                  }}
                />

                {/* BREAKING NEWS banner */}
                <div
                  className="relative z-10 text-center mb-4"
                  style={{
                    background: "rgba(0,0,0,0.4)",
                    borderRadius: "8px",
                    padding: "6px 12px",
                  }}
                >
                  <span
                    className="text-xs font-black tracking-widest animate-pulse"
                    style={{ color: "#ffd700", fontFamily: "Arial Black, sans-serif" }}
                  >
                    🚨 BREAKING: TRUMP ALERT 🚨
                  </span>
                </div>

                {/* Tweet header */}
                <div className="relative z-10 flex items-center gap-3 mb-4">
                  {/* Avatar */}
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0"
                    style={{
                      background: "linear-gradient(135deg, #ffd700, #ff6600)",
                      border: "3px solid rgba(255,255,255,0.5)",
                      boxShadow: "0 0 15px rgba(255, 215, 0, 0.6)",
                    }}
                  >
                    🦅
                  </div>

                  {/* Name + handle */}
                  <div>
                    <div
                      className="font-black text-white flex items-center gap-1"
                      style={{ fontFamily: "Arial Black, sans-serif", fontSize: "15px" }}
                    >
                      Donald J. Trump
                      <span
                        className="text-xs px-1 rounded"
                        style={{ background: "#1d9bf0", color: "white" }}
                      >
                        ✓
                      </span>
                    </div>
                    <div
                      className="text-sm"
                      style={{ color: "rgba(255,255,255,0.7)", fontFamily: "monospace" }}
                    >
                      {currentTweet.handle}
                    </div>
                  </div>

                  {/* Truth Social logo */}
                  <div className="ml-auto">
                    <div
                      className="text-xs font-bold px-2 py-1 rounded"
                      style={{
                        background: "rgba(0,0,0,0.3)",
                        color: "#ffd700",
                        fontFamily: "monospace",
                        border: "1px solid rgba(255,215,0,0.4)",
                      }}
                    >
                      TRUTH SOCIAL
                    </div>
                  </div>
                </div>

                {/* Tweet text */}
                <div
                  className="relative z-10 text-white font-bold leading-relaxed mb-4"
                  style={{
                    fontFamily: "Arial, sans-serif",
                    fontSize: "15px",
                    textShadow: "0 1px 3px rgba(0,0,0,0.5)",
                  }}
                >
                  {currentTweet.text}
                </div>

                {/* Engagement stats */}
                <div
                  className="relative z-10 flex gap-4 mb-4 text-sm"
                  style={{ color: "rgba(255,255,255,0.7)" }}
                >
                  <span>❤️ {currentTweet.likes}</span>
                  <span>🔁 {currentTweet.retweets}</span>
                  <span>💬 247K</span>
                </div>

                {/* Dismiss button */}
                <motion.button
                  className="relative z-10 w-full py-2 rounded-lg font-black text-sm tracking-wider"
                  style={{
                    background: "rgba(0,0,0,0.5)",
                    color: "#ffd700",
                    border: "2px solid rgba(255,215,0,0.6)",
                    fontFamily: "Arial Black, sans-serif",
                    cursor: "pointer",
                  }}
                  whileHover={{ scale: 1.02, background: "rgba(0,0,0,0.7)" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={dismissTweet}
                >
                  DISMISS (CLICK OR WAIT 8s)
                </motion.button>

                {/* Countdown bar */}
                <motion.div
                  className="relative z-10 mt-2 h-1 rounded-full overflow-hidden"
                  style={{ background: "rgba(0,0,0,0.3)" }}
                >
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: "#ffd700" }}
                    initial={{ width: "100%" }}
                    animate={{ width: "0%" }}
                    transition={{ duration: 8, ease: "linear" }}
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
