"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Trophy } from "lucide-react";
import type { AchievementDef } from "@/data/playerConfig";
import { HUD_SPRING } from "@/lib/constants";

interface AchievementToastProps {
  toast: AchievementDef | null;
}

export function AchievementToast({ toast }: AchievementToastProps) {
  const accent =
    toast?.tier === "GOLD"
      ? "border-[#FFB800] text-[#FFB800] shadow-[0_0_28px_rgba(255,184,0,0.3)]"
      : toast?.tier === "MAGENTA"
        ? "border-[#FF2A85] text-[#FF2A85] shadow-[0_0_32px_rgba(255,42,133,0.4)]"
        : "border-[#00F0FF] text-[#00F0FF] shadow-[0_0_26px_rgba(0,240,255,0.28)]";

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-18 right-4 z-[80] flex flex-col items-end sm:right-6"
    >
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 64, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 48, scale: 0.94 }}
            transition={HUD_SPRING}
            className={`liquid-glass flex max-w-xs items-center gap-3.5 px-4 py-3 hud-clip-sm ${accent}`}
          >
            <div className="grid h-10 w-10 shrink-0 place-items-center bg-current/15 hud-clip-sm">
              <Trophy className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="font-mono text-[9px] font-bold tracking-[0.2em] opacity-85">
                ACHIEVEMENT UNLOCKED · +{toast.xpReward} XP
              </div>
              <div className="truncate font-[family-name:var(--font-chakra)] text-sm font-bold text-white">
                {toast.title}
              </div>
              <div className="text-[11px] text-[#93A1BA]">{toast.description}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
