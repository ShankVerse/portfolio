"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HUD_SPRING, SCENES, type SceneId } from "@/lib/constants";

interface BottomHudProps {
  activeScene: SceneId;
  mode: "slide" | "scroll";
  onSelect: (id: SceneId) => void;
  onPrev: () => void;
  onNext: () => void;
}

export function BottomHud({ activeScene, mode, onSelect, onPrev, onNext }: BottomHudProps) {
  return (
    <nav
      aria-label="Scene navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/12 bg-[rgba(10,14,24,0.46)] backdrop-blur-[28px] backdrop-saturate-[185%] shadow-[0_-8px_32px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.12)]"
    >
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
        {/* Aesthetic FPS telemetry */}
        <div className="hidden items-center gap-3 font-mono text-[10px] tracking-[0.14em] text-[#5F6F89] lg:flex">
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            60 FPS
          </span>
          <span>MODE: {mode.toUpperCase()}</span>
          <span>[←/→] NAVIGATE</span>
        </div>

        {/* Center Scene Selector */}
        <div className="mx-auto flex items-center gap-1 sm:gap-1.5 lg:mx-0">
          {mode === "slide" && (
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous scene"
              className="grid h-8 w-8 place-items-center border border-white/10 bg-[#0F1420]/70 text-[#93A1BA] transition hover:border-[var(--accent-primary)]/50 hover:text-[var(--accent-primary)] hud-clip-sm cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}

          {SCENES.map((scene) => {
            const isActive = activeScene === scene.id;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => onSelect(scene.id)}
                className={`relative px-2.5 py-1.5 font-mono text-[10px] font-bold tracking-[0.12em] transition cursor-pointer sm:px-3.5 ${
                  isActive ? "text-[#07090E]" : "text-[#93A1BA] hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="bottomHudActivePill"
                    transition={HUD_SPRING}
                    className="absolute inset-0 rounded-full bg-[var(--accent-primary)] shadow-[0_0_20px_var(--accent-primary-glow),inset_0_1px_0_rgba(255,255,255,0.65)]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span className={`hidden sm:inline ${isActive ? "text-[#07090E]/70" : "text-[#5F6F89]"}`}>
                    {scene.code}
                  </span>
                  <span>{scene.shortLabel}</span>
                </span>
              </button>
            );
          })}

          {mode === "slide" && (
            <button
              type="button"
              onClick={onNext}
              aria-label="Next scene"
              className="grid h-8 w-8 place-items-center border border-white/10 bg-[#0F1420]/70 text-[#93A1BA] transition hover:border-[var(--accent-primary)]/50 hover:text-[var(--accent-primary)] hud-clip-sm cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Shortcut hint */}
        <div className="hidden items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[#5F6F89] lg:flex">
          <span>[1-5] JUMP</span>
          <span>·</span>
          <span className="text-[var(--accent-magenta)]">↑↑↓↓←→←→BA</span>
        </div>
      </div>
    </nav>
  );
}
