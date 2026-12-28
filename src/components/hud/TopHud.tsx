"use client";

import { motion } from "framer-motion";
import { Layers, ScrollText, Volume2, VolumeX, Zap } from "lucide-react";
import { playerConfig } from "@/data/playerConfig";
import { HUD_SPRING } from "@/lib/constants";

interface TopHudProps {
  xp: number;
  level: number;
  xpPercent: number;
  sfxOn: boolean;
  mode: "slide" | "scroll";
  overdrive: boolean;
  onToggleSfx: () => void;
  onToggleMode: () => void;
  onGoHome: () => void;
}

export function TopHud({
  xp,
  level,
  xpPercent,
  sfxOn,
  mode,
  overdrive,
  onToggleSfx,
  onToggleMode,
  onGoHome,
}: TopHudProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/12 bg-[rgba(10,14,24,0.44)] backdrop-blur-[28px] backdrop-saturate-[185%] shadow-[0_8px_32px_rgba(0,0,0,0.22),inset_0_-1px_0_rgba(255,255,255,0.06)]">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Top Left: Player Gamertag + Status */}
        <button
          type="button"
          onClick={onGoHome}
          className="group flex items-center gap-3 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-primary)]"
        >
          <span className="relative grid h-9 w-9 place-items-center border border-[var(--accent-primary)]/60 bg-[var(--accent-primary-soft)] font-[family-name:var(--font-orbitron)] text-xs font-black tracking-wider text-[var(--accent-primary)] hud-clip-sm transition group-hover:shadow-[0_0_20px_var(--accent-primary-glow)]">
            SV
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-[family-name:var(--font-orbitron)] text-xs font-bold tracking-[0.14em] text-white sm:text-sm">
              {playerConfig.identity.fullName}
              <span className="hidden text-[#5F6F89] sm:inline"> // </span>
              <span className="hidden text-[var(--accent-primary)] sm:inline">
                {playerConfig.identity.gamertag}
              </span>
            </span>
            <span className="mt-1 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-[#93A1BA]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
              <span className="hidden md:inline">{playerConfig.identity.statusBadge}</span>
              <span className="md:hidden">ONLINE</span>
              {overdrive && (
                <span className="inline-flex items-center gap-1 rounded bg-[#FF2A85]/20 px-1.5 py-0.5 text-[9px] font-bold text-[#FF2A85]">
                  <Zap className="h-2.5 w-2.5" /> OVERDRIVE
                </span>
              )}
            </span>
          </span>
        </button>

        {/* Top Right: XP Bar + SFX + Mode Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Dynamic XP Bar */}
          <div className="liquid-glass-pill hidden items-center gap-2.5 rounded-full px-3.5 py-1.5 lg:flex">
            <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[var(--accent-amber)]">
              LVL {String(level).padStart(2, "0")}
            </span>
            <div className="h-1.5 w-24 overflow-hidden bg-white/10">
              <motion.div
                className="h-full origin-left bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-amber)] shadow-[0_0_12px_var(--accent-primary-glow)]"
                animate={{ scaleX: Math.max(0.04, xpPercent / 100) }}
                transition={HUD_SPRING}
              />
            </div>
            <span className="font-mono text-[10px] text-[#93A1BA]">{xp} XP</span>
          </div>

          {/* SFX Toggle */}
          <button
            type="button"
            onClick={onToggleSfx}
            aria-pressed={sfxOn}
            className={`inline-flex h-9 items-center gap-1.5 border px-2.5 font-mono text-[10px] font-bold tracking-[0.12em] transition hud-clip-sm cursor-pointer sm:px-3 ${
              sfxOn
                ? "border-[var(--accent-primary)]/70 bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] shadow-[0_0_16px_var(--accent-primary-glow)]"
                : "border-white/15 bg-[#0F1420]/80 text-[#93A1BA] hover:border-white/35 hover:text-white"
            }`}
          >
            {sfxOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{sfxOn ? "SFX: ON" : "SFX: OFF"}</span>
          </button>

          {/* Dual Navigation Mode Toggle */}
          <button
            type="button"
            onClick={onToggleMode}
            aria-pressed={mode === "scroll"}
            className="inline-flex h-9 items-center gap-1.5 border border-white/15 bg-[#0F1420]/80 px-2.5 font-mono text-[10px] font-bold tracking-[0.12em] text-[#EEF4FF] transition hover:border-[var(--accent-primary)]/60 hover:text-[var(--accent-primary)] hud-clip-sm cursor-pointer sm:px-3"
            title="Switch between Game Slide Mode and Classic Scroll Mode"
          >
            {mode === "slide" ? (
              <>
                <ScrollText className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
                <span className="hidden sm:inline">CLASSIC SCROLL</span>
                <span className="sm:hidden">SCROLL</span>
              </>
            ) : (
              <>
                <Layers className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                <span className="hidden sm:inline">SLIDE MODE</span>
                <span className="sm:hidden">SLIDES</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
