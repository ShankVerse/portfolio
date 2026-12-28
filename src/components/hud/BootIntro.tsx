"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FastForward, Terminal } from "lucide-react";
import { playerConfig } from "@/data/playerConfig";
import { HUD_SPRING } from "@/lib/constants";

interface BootIntroProps {
  visible: boolean;
  onComplete: () => void;
}

const BOOT_STEPS = [
  "INITIALIZING KERNEL...",
  "MOUNTING SHANKVERSE ASSETS...",
  "CALIBRATING HUD SHADERS...",
  "READY — STANDING BY",
];

/**
 * Fast 1.2s tactical game-engine initialization screen with instant skip.
 */
export function BootIntro({ visible, onComplete }: BootIntroProps) {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 1150;
    let raf = 0;

    const tick = (now: number) => {
      const pct = Math.min(100, ((now - start) / duration) * 100);
      setProgress(pct);
      setStepIndex(Math.min(BOOT_STEPS.length - 1, Math.floor((pct / 100) * BOOT_STEPS.length)));
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        window.setTimeout(onComplete, 120);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#07090E] px-6"
          role="dialog"
          aria-label="Portfolio initialization"
        >
          <div className="crt-scanlines pointer-events-none fixed inset-0 opacity-60" />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={HUD_SPRING}
            className="liquid-glass relative w-full max-w-md p-7 hud-clip"
          >
            <div className="mb-5 flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-[var(--accent-primary)]">
              <span className="inline-flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5" />
                {playerConfig.identity.gamertag} OS v3.0
              </span>
              <span>{Math.round(progress)}%</span>
            </div>

            <div className="font-[family-name:var(--font-orbitron)] text-2xl font-extrabold tracking-[0.12em] text-white">
              BOOT SEQUENCE
            </div>
            <p className="mt-2 font-mono text-xs tracking-[0.16em] text-[#93A1BA]">
              {BOOT_STEPS[stepIndex]}
            </p>

            {/* Progress bar */}
            <div className="mt-6 h-2 w-full overflow-hidden bg-white/10">
              <motion.div
                className="h-full origin-left bg-gradient-to-r from-[#00F0FF] via-[#00F0FF] to-[#FF2A85] shadow-[0_0_20px_rgba(0,240,255,0.65)]"
                style={{ scaleX: progress / 100 }}
              />
            </div>

            <div className="mt-5 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#5F6F89]">
              <span>UNITY 6 · C# · WEB</span>
              <button
                type="button"
                onClick={onComplete}
                className="inline-flex items-center gap-1.5 text-[var(--accent-primary)] transition hover:text-white cursor-pointer"
              >
                SKIP <FastForward className="h-3 w-3" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
