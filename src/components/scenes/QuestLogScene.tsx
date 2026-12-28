"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Download, ExternalLink, Gamepad2, Globe, Sparkles } from "lucide-react";
import { playerConfig, type QuestItem } from "@/data/playerConfig";
import { HUD_SPRING } from "@/lib/constants";
import { GlitchDecodeText, HudBrackets, MagneticButton, SpotlightCard } from "../hud/TacticalPrimitives";

interface QuestLogSceneProps {
  onInspectQuest: (id: string) => void;
  onTick: () => void;
  onClickSound: () => void;
}

function HolographicPreview({ quest, onInteract }: { quest: QuestItem; onInteract: () => void }) {
  const [flapBoost, setFlapBoost] = useState(false);
  const [prismScore, setPrismScore] = useState(0);
  const [activeTile, setActiveTile] = useState(5);
  const [hexOwners, setHexOwners] = useState([0, 1, 2, 1, 0, 2, 1, 2, 0, 1]);

  if (quest.previewType === "flappy") {
    return (
      <button
        type="button"
        onClick={() => {
          setFlapBoost(true);
          onInteract();
          window.setTimeout(() => setFlapBoost(false), 450);
        }}
        className="relative flex h-44 w-full flex-col justify-between overflow-hidden border border-[#00F0FF]/30 bg-gradient-to-b from-[#0b2e3d] via-[#134e5e] to-[#0d2229] p-4 text-left cursor-pointer hud-clip-sm"
      >
        <div className="relative z-20 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#00F0FF]">
          <span>UNITY 6 // LIVE PREVIEW</span>
          <span className="border border-[#00F0FF]/55 bg-[#07090E]/90 px-2 py-0.5 backdrop-blur-sm">TAP TO FLAP</span>
        </div>

        {/* Pipes (positioned clear of corner badges) */}
        <div className="pointer-events-none absolute right-36 top-0 h-16 w-9 border-2 border-[#00F0FF]/55 bg-[#00F0FF]/18" />
        <div className="pointer-events-none absolute bottom-0 right-16 h-20 w-9 border-2 border-[#00F0FF]/55 bg-[#00F0FF]/18" />

        {/* Bird */}
        <motion.div
          animate={{ y: flapBoost ? -30 : [0, -10, 0], rotate: flapBoost ? -20 : [-4, -10, -4] }}
          transition={HUD_SPRING}
          className="relative z-10 ml-12 grid h-11 w-13 place-items-center rounded-2xl border-2 border-[#FFB800] bg-[#FFB800]/25 font-[family-name:var(--font-orbitron)] text-xs font-black text-[#FFB800] shadow-[0_0_24px_rgba(255,184,0,0.45)]"
        >
          FLY
        </motion.div>

        <div className="relative z-20 font-mono text-[10px] tracking-[0.18em] text-white/85">
          WEBGL · ANDROID APK · WINDOWS PC
        </div>
      </button>
    );
  }

  if (quest.previewType === "prism") {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden border border-[#FF2A85]/35 bg-gradient-to-br from-[#160e28] via-[#0F1420] to-[#0b1f33] p-4 hud-clip-sm">
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#FF2A85]">
          <span>PRISM GRID // INTERACTIVE</span>
          <span className="border border-[#FF2A85]/40 bg-[#07090E]/75 px-2 py-0.5 text-white">
            SCORE: {prismScore}
          </span>
        </div>

        <div className="mx-auto grid grid-cols-4 gap-2">
          {Array.from({ length: 8 }).map((_, i) => {
            const isLit = i === activeTile;
            return (
              <motion.button
                key={i}
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.86 }}
                onClick={() => {
                  if (isLit) {
                    setPrismScore((s) => s + 10);
                    setActiveTile((prev) => (prev + 3 + Math.floor(Math.random() * 4)) % 8);
                    onInteract();
                  }
                }}
                className={`h-12 w-12 border transition cursor-pointer hud-clip-sm ${
                  isLit
                    ? "border-[#00F0FF] bg-[#00F0FF]/25 shadow-[0_0_20px_rgba(0,240,255,0.5)]"
                    : "border-white/12 bg-white/5 hover:border-white/30"
                }`}
                aria-label={isLit ? "Hit active prism" : "Prism slot"}
              >
                {isLit && (
                  <span className="mx-auto block h-4 w-4 rotate-45 bg-[#00F0FF] shadow-[0_0_12px_#00F0FF]" />
                )}
              </motion.button>
            );
          })}
        </div>

        <div className="font-mono text-[10px] tracking-[0.18em] text-[#93A1BA]">
          7 MODES · EXPRESS 5 · SQLITE · VERCEL
        </div>
      </div>
    );
  }

  // RIVALRY interactive hex map
  const hexColors = [
    "bg-[#00F0FF]/75 shadow-[0_0_14px_rgba(0,240,255,0.5)]",
    "bg-[#FFB800]/80 shadow-[0_0_14px_rgba(255,184,0,0.45)]",
    "bg-[#FF2A85]/75 shadow-[0_0_14px_rgba(255,42,133,0.45)]",
  ];

  return (
    <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden border border-[#FFB800]/35 bg-gradient-to-br from-[#1f160a] via-[#0F1420] to-[#121c22] p-4 hud-clip-sm">
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#FFB800]">
        <span>TERRITORY HEX MAP</span>
        <span className="border border-[#FFB800]/40 bg-[#07090E]/75 px-2 py-0.5">TAP HEX</span>
      </div>

      <div className="mx-auto flex flex-wrap justify-center gap-2 max-w-[260px]">
        {hexOwners.map((owner, i) => (
          <motion.button
            key={i}
            type="button"
            whileHover={{ scale: 1.14 }}
            whileTap={{ scale: 0.86 }}
            onClick={() => {
              setHexOwners((prev) => prev.map((v, idx) => (idx === i ? (v + 1) % 3 : v)));
              onInteract();
            }}
            className={`h-10 w-10 transition cursor-pointer ${hexColors[owner]}`}
            style={{
              clipPath: "polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)",
            }}
            aria-label="Capture hex territory"
          />
        ))}
      </div>

      <div className="font-mono text-[10px] tracking-[0.18em] text-[#93A1BA]">
        1ST PRIZE · st.HACKATHON 2026 · SOCKET.IO
      </div>
    </div>
  );
}

export function QuestLogScene({ onInspectQuest, onTick, onClickSound }: QuestLogSceneProps) {
  const [selectedId, setSelectedId] = useState<string>(playerConfig.quests[0].id);
  const selected =
    playerConfig.quests.find((q) => q.id === selectedId) ?? playerConfig.quests[0];

  function selectQuest(id: string) {
    setSelectedId(id);
    onInspectQuest(id);
    onClickSound();
  }

  return (
    <section
      id="scene-quests"
      className="relative flex min-h-full w-full items-center justify-center px-4 py-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-bold tracking-[0.22em] text-[var(--accent-primary)]">
              03 // DEPLOYED BUILDS
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-orbitron)] text-3xl font-black tracking-[0.06em] text-white sm:text-5xl">
              <GlitchDecodeText text="QUEST LOG" triggerKey="quests-h2" />
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 border border-white/10 bg-[#0F1420]/75 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#93A1BA] hud-clip-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#FFB800]" />
            INSPECT ALL 3 FOR ACHIEVEMENT
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.42fr_0.58fr]">
          {/* Selectable Mission List */}
          <div className="flex flex-col gap-3">
            {playerConfig.quests.map((quest) => {
              const active = quest.id === selected.id;
              const rankColor =
                quest.rank === "S-RANK"
                  ? "border-[#FFB800]/55 bg-[#FFB800]/15 text-[#FFB800]"
                  : "border-[var(--accent-primary)]/50 bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]";
              const catIcon =
                quest.category === "UNITY / C#" ? (
                  <Gamepad2 className="h-3.5 w-3.5" />
                ) : (
                  <Globe className="h-3.5 w-3.5" />
                );

              return (
                <motion.button
                  key={quest.id}
                  type="button"
                  onClick={() => selectQuest(quest.id)}
                  onPointerEnter={onTick}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  transition={HUD_SPRING}
                  className={`relative p-4 text-left transition cursor-pointer hud-clip ${
                    active
                      ? "liquid-glass !border-[var(--accent-primary)]/80 shadow-[0_0_30px_var(--accent-primary-glow)]"
                      : "liquid-glass-pill hover:!border-white/30"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em]">
                    <span className="inline-flex items-center gap-1.5 text-[#93A1BA]">
                      {catIcon}
                      {quest.category}
                    </span>
                    <span className={`border px-2 py-0.5 text-[9px] font-bold ${rankColor}`}>
                      {quest.rank}
                    </span>
                  </div>
                  <div className="mt-2 font-[family-name:var(--font-chakra)] text-xl font-bold text-white">
                    {quest.title}
                  </div>
                  <div className="mt-0.5 text-xs text-[#93A1BA]">{quest.subtitle}</div>
                  <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] tracking-[0.14em]">
                    <span className="text-emerald-400">● {quest.status}</span>
                    <span className="text-[#5F6F89]">{quest.code}</span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Active Holographic Mission Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, x: 20, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -16, scale: 0.98 }}
              transition={HUD_SPRING}
            >
              <SpotlightCard accent={selected.accent} className="p-5">
                <HudBrackets
                  color={
                    selected.accent === "amber"
                      ? "#FFB800"
                      : selected.accent === "magenta"
                        ? "#FF2A85"
                        : "#00F0FF"
                  }
                />

                <HolographicPreview quest={selected} onInteract={onClickSound} />

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-[var(--accent-primary)]">
                    {selected.code} · {selected.category}
                  </span>
                  <span className="border border-[#FFB800]/50 bg-[#FFB800]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.16em] text-[#FFB800]">
                    {selected.rank}
                  </span>
                </div>

                <h3 className="mt-2 font-[family-name:var(--font-orbitron)] text-2xl font-extrabold tracking-wide text-white">
                  {selected.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">{selected.summary}</p>

                <ul className="mt-3 space-y-1.5 text-xs text-[#93A1BA]">
                  {selected.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-[var(--accent-primary)]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {selected.creditNote && (
                  <p className="mt-3 border-l-2 border-[#FFB800] pl-3 text-xs text-[#FFD675]">
                    {selected.creditNote}
                  </p>
                )}

                {/* Equipped Loadout */}
                <div className="mt-4">
                  <div className="mb-2 font-mono text-[9px] tracking-[0.2em] text-[#5F6F89]">
                    EQUIPPED LOADOUT
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.loadout.map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/12 bg-[#07090E]/80 px-2.5 py-1 font-mono text-[10px] text-[#DCE6F7] hud-clip-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <MagneticButton
                    variant={selected.accent === "amber" ? "amber" : "primary"}
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClickSound}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    [ LAUNCH MISSION ]
                  </MagneticButton>

                  <MagneticButton
                    variant="secondary"
                    href={selected.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClickSound}
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    [ INSPECT SOURCE ]
                  </MagneticButton>

                  {selected.extraLinks?.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onClickSound}
                      className="inline-flex items-center gap-1.5 border border-white/15 bg-[#07090E]/75 px-3 py-2.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[#CBD5E1] transition hover:border-[var(--accent-primary)]/50 hover:text-[var(--accent-primary)] hud-clip-sm"
                    >
                      <Download className="h-3.5 w-3.5" />
                      {link.label}
                    </a>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
