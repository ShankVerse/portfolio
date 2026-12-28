"use client";

import { motion } from "framer-motion";
import { ArrowRight, Crosshair, Play } from "lucide-react";
import { playerConfig } from "@/data/playerConfig";
import { HUD_SPRING, type SceneId } from "@/lib/constants";
import { GlitchDecodeText, HudBrackets, MagneticButton } from "../hud/TacticalPrimitives";

interface BootHeroSceneProps {
  onNavigate: (scene: SceneId) => void;
  onTick: () => void;
  onClickSound: () => void;
}

export function BootHeroScene({ onNavigate, onTick, onClickSound }: BootHeroSceneProps) {
  return (
    <section
      id="scene-boot"
      className="relative flex min-h-full w-full items-center justify-center px-4 py-10 sm:px-8 lg:px-12"
    >
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Left: Title & Press Start */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={HUD_SPRING}
            className="mb-5 inline-flex items-center gap-2.5 border border-[var(--accent-primary)]/35 bg-[var(--accent-primary-soft)] px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.2em] text-[var(--accent-primary)] hud-clip-sm"
          >
            <Crosshair className="h-3.5 w-3.5 animate-spin [animation-duration:9s]" />
            <span>{playerConfig.identity.roleTitle}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...HUD_SPRING, delay: 0.05 }}
            className="font-[family-name:var(--font-orbitron)] text-[clamp(2.8rem,7.6vw,6.2rem)] font-black leading-[0.9] tracking-[0.04em] text-white"
          >
            <span className="block">
              <GlitchDecodeText text={playerConfig.identity.gamertag} triggerKey="hero-tag" />
            </span>
            <span className="mt-2 block bg-gradient-to-r from-[var(--accent-primary)] via-white to-[#FF2A85] bg-clip-text text-[clamp(1.6rem,3.6vw,3rem)] tracking-[0.14em] text-transparent">
              {playerConfig.identity.fullName}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...HUD_SPRING, delay: 0.12 }}
            className="mt-5 max-w-xl text-sm leading-relaxed text-[#93A1BA] sm:text-base"
          >
            {playerConfig.identity.tagline} Based in{" "}
            <span className="text-white">{playerConfig.identity.location}</span> (
            {playerConfig.identity.yearLabel}, {playerConfig.identity.college}).
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...HUD_SPRING, delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              variant="primary"
              onClick={() => {
                onClickSound();
                onNavigate("quests");
              }}
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              [ PRESS START ]
            </MagneticButton>

            <MagneticButton
              variant="secondary"
              onClick={() => {
                onClickSound();
                onNavigate("profile");
              }}
            >
              PLAYER PROFILE
              <ArrowRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </motion.div>

          {/* Key Telemetry Readout */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...HUD_SPRING, delay: 0.24 }}
            className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {playerConfig.heroStats.map((stat) => {
              const valueColor =
                stat.accent === "amber"
                  ? "text-[#FFB800]"
                  : stat.accent === "magenta"
                    ? "text-[#FF2A85]"
                    : stat.accent === "cyan"
                      ? "text-[var(--accent-primary)]"
                      : "text-white";
              return (
                <div
                  key={stat.label}
                  onPointerEnter={onTick}
                  className="liquid-glass-pill px-3.5 py-3 transition hover:border-[var(--accent-primary)]/45 hud-clip-sm"
                >
                  <div className="font-mono text-[9px] tracking-[0.18em] text-[#5F6F89]">
                    {stat.label}
                  </div>
                  <div
                    className={`mt-1 font-[family-name:var(--font-chakra)] text-lg font-bold tracking-wider ${valueColor}`}
                  >
                    {stat.value}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Right: Tactical Reticle Core Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...HUD_SPRING, delay: 0.14 }}
          className="relative mx-auto hidden aspect-square w-full max-w-[360px] place-items-center lg:grid"
        >
          <HudBrackets />
          {/* Outer rotating radar ring */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 320"
            className="absolute inset-0 h-full w-full animate-spin [animation-duration:36s]"
          >
            <circle
              cx="160"
              cy="160"
              r="142"
              fill="none"
              stroke="var(--accent-primary)"
              strokeOpacity="0.28"
              strokeWidth="1"
              strokeDasharray="6 10"
            />
            <circle
              cx="160"
              cy="160"
              r="118"
              fill="none"
              stroke="#FFB800"
              strokeOpacity="0.25"
              strokeWidth="1.5"
              strokeDasharray="48 160"
            />
          </svg>
          {/* Inner counter-rotating ring */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 320"
            className="absolute inset-0 h-full w-full animate-spin [animation-direction:reverse] [animation-duration:22s]"
          >
            <circle
              cx="160"
              cy="160"
              r="94"
              fill="none"
              stroke="#FF2A85"
              strokeOpacity="0.34"
              strokeWidth="1.2"
              strokeDasharray="18 28"
            />
          </svg>

          <div className="liquid-glass relative flex h-44 w-44 flex-col items-center justify-center shadow-[0_0_55px_var(--accent-primary-glow)] hud-clip">
            <span className="font-mono text-[9px] tracking-[0.26em] text-[#5F6F89]">
              OPERATOR
            </span>
            <span className="mt-1 font-[family-name:var(--font-orbitron)] text-5xl font-black tracking-wider text-white">
              SV
            </span>
            <span className="mt-1.5 font-mono text-[10px] font-bold tracking-[0.2em] text-[var(--accent-primary)]">
              UNIT // 01
            </span>
          </div>

          <div className="absolute -bottom-3 right-3 border border-[#FFB800]/40 bg-[#07090E]/90 px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] text-[#FFB800] hud-clip-sm">
            READY TO DEPLOY
          </div>
        </motion.div>
      </div>
    </section>
  );
}
