"use client";

import { motion } from "framer-motion";
import { Award, Linkedin, MapPin, ShieldCheck, Youtube } from "lucide-react";
import { playerConfig } from "@/data/playerConfig";
import { HUD_SPRING, type SceneId } from "@/lib/constants";
import { GlitchDecodeText, HudBrackets, MagneticButton, SpotlightCard } from "../hud/TacticalPrimitives";

interface ProfileSceneProps {
  onNavigate: (scene: SceneId) => void;
  onTick: () => void;
}

export function ProfileScene({ onNavigate, onTick }: ProfileSceneProps) {
  return (
    <section
      id="scene-profile"
      className="relative flex min-h-full w-full items-center justify-center px-4 py-10 sm:px-8 lg:px-12"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-bold tracking-[0.22em] text-[var(--accent-primary)]">
              02 // DOSSIER
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-orbitron)] text-3xl font-black tracking-[0.06em] text-white sm:text-5xl">
              <GlitchDecodeText text="PLAYER PROFILE" triggerKey="profile-h2" />
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 border border-white/10 bg-[#0F1420]/75 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#93A1BA] hud-clip-sm">
            <MapPin className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
            {playerConfig.identity.location}
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
          {/* Holographic Identity Card */}
          <SpotlightCard accent="cyan" className="p-7">
            <HudBrackets />
            <div className="flex flex-col items-center text-center">
              <div className="relative grid h-36 w-36 place-items-center border border-[var(--accent-primary)]/50 bg-[radial-gradient(circle_at_35%_30%,rgba(0,240,255,0.28),rgba(15,20,32,0.9)_65%)] shadow-[0_0_40px_var(--accent-primary-glow)] hud-clip">
                <span className="font-[family-name:var(--font-orbitron)] text-5xl font-black tracking-widest text-white">
                  MS
                </span>
                <span className="absolute -bottom-2.5 border border-[var(--accent-primary)] bg-[#07090E] px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.2em] text-[var(--accent-primary)]">
                  @{playerConfig.identity.gamertag}
                </span>
              </div>

              <h3 className="mt-7 font-[family-name:var(--font-chakra)] text-2xl font-bold tracking-wide text-white">
                {playerConfig.identity.fullName}
              </h3>
              <p className="mt-1 font-mono text-[11px] tracking-[0.16em] text-[var(--accent-primary)]">
                UNITY 6 · C# · 2D / 2.5D
              </p>

              <div className="mt-6 grid w-full grid-cols-2 gap-3 text-left">
                {playerConfig.profileStats.map((item) => (
                  <div
                    key={item.label}
                    onPointerEnter={onTick}
                    className="border border-white/10 bg-[#07090E]/65 p-3 hud-clip-sm"
                  >
                    <div className="font-mono text-[9px] tracking-[0.18em] text-[#5F6F89]">
                      {item.label}
                    </div>
                    <div className="mt-1 font-[family-name:var(--font-chakra)] text-lg font-bold text-white">
                      {item.value}
                    </div>
                    <div className="text-[11px] text-[#93A1BA]">{item.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* Bio + Hackathon Championship Banner */}
          <div className="flex flex-col justify-between gap-5">
            <SpotlightCard accent="cyan" tilt={false} className="p-6 sm:p-7">
              <div className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#93A1BA]">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                VERIFIED BUILDER BRIEF
              </div>
              <div className="space-y-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-[15px]">
                {playerConfig.identity.bioParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 border border-[#FF2A85]/40 bg-[#FF2A85]/12 px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[#FF85B8] hud-clip-sm">
                  <Youtube className="h-3.5 w-3.5" />
                  YOUTUBE: {playerConfig.identity.youtubeLabel}
                </span>
                <span className="inline-flex items-center gap-2 border border-[var(--accent-primary)]/35 bg-[var(--accent-primary-soft)] px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[var(--accent-primary)] hud-clip-sm">
                  2ND YR B.TECH CSE · {playerConfig.identity.college}
                </span>
              </div>
            </SpotlightCard>

            {/* Featured Hackathon Trophy Banner */}
            <motion.button
              type="button"
              onClick={() => onNavigate("quests")}
              onPointerEnter={onTick}
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              transition={HUD_SPRING}
              className="liquid-glass group relative flex w-full items-center gap-4 overflow-hidden !border-[#FFC44D]/45 !bg-gradient-to-r !from-[#FFC44D]/16 !via-[#141c2e]/55 !to-[#141c2e]/45 p-5 text-left transition hover:!border-[#FFC44D] hover:shadow-[0_0_32px_rgba(255,196,77,0.22)] hud-clip cursor-pointer"
            >
              <div className="grid h-14 w-14 shrink-0 place-items-center bg-[#FFB800] font-[family-name:var(--font-orbitron)] text-xl font-black text-[#07090E] shadow-[0_0_24px_rgba(255,184,0,0.45)] hud-clip-sm">
                {playerConfig.featuredWin.badge}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.18em] text-[#FFB800]">
                  <Award className="h-3.5 w-3.5" />
                  {playerConfig.featuredWin.subtitle}
                </div>
                <div className="mt-0.5 font-[family-name:var(--font-chakra)] text-xl font-bold text-white">
                  {playerConfig.featuredWin.title}
                </div>
                <p className="text-xs text-[#CBD5E1]">{playerConfig.featuredWin.detail}</p>
              </div>
            </motion.button>

            <div className="flex flex-wrap gap-3">
              <MagneticButton variant="primary" onClick={() => onNavigate("quests")}>
                OPEN QUEST LOG
              </MagneticButton>
              <MagneticButton variant="secondary" onClick={() => onNavigate("skills")}>
                INSPECT SKILL TREE
              </MagneticButton>
              <MagneticButton
                variant="secondary"
                href={playerConfig.identity.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#38E8FF]" />
                LINKEDIN
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
