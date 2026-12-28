"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import { playerConfig, type SkillBranch, type SkillNode } from "@/data/playerConfig";
import { HUD_SPRING } from "@/lib/constants";
import { GlitchDecodeText, HudBrackets, SpotlightCard } from "../hud/TacticalPrimitives";

interface SkillTreeSceneProps {
  onSelectSkill: () => void;
  onTick: () => void;
}

const BRANCH_COLORS: Record<SkillBranch, string> = {
  CORE: "#00F0FF",
  FRONTEND: "#FF2A85",
  BACKEND: "#FFB800",
  TOOLS: "#7C8BFF",
};

export function SkillTreeScene({ onSelectSkill, onTick }: SkillTreeSceneProps) {
  const [selected, setSelected] = useState<SkillNode>(playerConfig.skills[0]);
  const [activeBranch, setActiveBranch] = useState<SkillBranch | "ALL">("ALL");

  const nodeMap = useMemo(() => {
    const map = new Map<string, SkillNode>();
    playerConfig.skills.forEach((n) => map.set(n.id, n));
    return map;
  }, []);

  const edges = useMemo(() => {
    const seen = new Set<string>();
    const list: { a: SkillNode; b: SkillNode; key: string }[] = [];
    for (const node of playerConfig.skills) {
      for (const targetId of node.connections) {
        const target = nodeMap.get(targetId);
        if (!target) continue;
        const key = [node.id, target.id].sort().join("::");
        if (seen.has(key)) continue;
        seen.add(key);
        list.push({ a: node, b: target, key });
      }
    }
    return list;
  }, [nodeMap]);

  function handlePick(node: SkillNode) {
    setSelected(node);
    onSelectSkill();
  }

  return (
    <section
      id="scene-skills"
      className="relative flex min-h-full w-full items-center justify-center px-4 py-10 sm:px-8 lg:px-12"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-bold tracking-[0.22em] text-[var(--accent-primary)]">
              04 // LOADOUT MATRIX
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-orbitron)] text-3xl font-black tracking-[0.06em] text-white sm:text-5xl">
              <GlitchDecodeText text="RPG SKILL TREE" triggerKey="skills-h2" />
            </h2>
          </div>

          {/* Branch Filter Legend */}
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setActiveBranch("ALL")}
              className={`border px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.14em] transition cursor-pointer hud-clip-sm ${
                activeBranch === "ALL"
                  ? "border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]"
                  : "border-white/12 bg-[#0F1420]/70 text-[#93A1BA] hover:text-white"
              }`}
            >
              ALL
            </button>
            {playerConfig.skillBranches.map((br) => (
              <button
                key={br.id}
                type="button"
                onClick={() => setActiveBranch(br.id)}
                className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.14em] transition cursor-pointer hud-clip-sm ${
                  activeBranch === br.id
                    ? "border-white/60 bg-white/10 text-white"
                    : "border-white/12 bg-[#0F1420]/70 text-[#93A1BA] hover:text-white"
                }`}
              >
                <span className="h-2 w-2 rounded-full" style={{ background: br.color }} />
                {br.id}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          {/* Interconnected Node Graph */}
          <div className="liquid-glass relative overflow-hidden p-3 hud-clip">
            <HudBrackets />

            {/* Desktop SVG Interactive Tree */}
            <div className="relative hidden aspect-[1000/540] w-full md:block">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
                {edges.map(({ a, b, key }) => {
                  const isConnected = selected.id === a.id || selected.id === b.id;
                  const col = isConnected ? BRANCH_COLORS[selected.branch] : "rgba(147,161,186,0.22)";
                  return (
                    <line
                      key={key}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={col}
                      strokeWidth={isConnected ? 0.55 : 0.25}
                      strokeOpacity={isConnected ? 0.95 : 0.6}
                    />
                  );
                })}
              </svg>

              {playerConfig.skills.map((node) => {
                const isSelected = selected.id === node.id;
                const isNeighbor = selected.connections.includes(node.id);
                const dimmed = activeBranch !== "ALL" && node.branch !== activeBranch;
                const color = BRANCH_COLORS[node.branch];

                return (
                  <motion.button
                    key={node.id}
                    type="button"
                    onClick={() => handlePick(node)}
                    onPointerEnter={() => {
                      onTick();
                      setSelected(node);
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.92 }}
                    transition={HUD_SPRING}
                    style={{
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                      borderColor: isSelected || isNeighbor ? color : "rgba(255,255,255,0.2)",
                      boxShadow: isSelected
                        ? `0 0 26px ${color}88`
                        : isNeighbor
                          ? `0 0 14px ${color}44`
                          : "none",
                      opacity: dimmed ? 0.28 : 1,
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap border bg-[#0F1420]/95 px-3 py-1.5 font-mono text-[11px] font-bold tracking-wider text-white transition cursor-pointer hud-clip-sm"
                  >
                    <span
                      className="mr-1.5 inline-block h-2 w-2 rounded-full"
                      style={{ background: color }}
                    />
                    {node.label}
                  </motion.button>
                );
              })}
            </div>

            {/* Mobile Clean Chip Grid Fallback */}
            <div className="grid grid-cols-2 gap-2 p-2 md:hidden">
              {playerConfig.skills
                .filter((n) => activeBranch === "ALL" || n.branch === activeBranch)
                .map((node) => {
                  const color = BRANCH_COLORS[node.branch];
                  const active = selected.id === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => handlePick(node)}
                      style={{ borderColor: active ? color : "rgba(255,255,255,0.12)" }}
                      className="flex items-center gap-2 border bg-[#0F1420]/90 px-3 py-2.5 text-left font-mono text-[11px] font-bold text-white hud-clip-sm"
                    >
                      <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: color }} />
                      <span className="truncate">{node.label}</span>
                    </button>
                  );
                })}
            </div>
          </div>

          {/* Node Inspector Tooltip Panel */}
          <SpotlightCard accent="cyan" tilt={false} className="flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em]">
                <span style={{ color: BRANCH_COLORS[selected.branch] }} className="inline-flex items-center gap-1.5 font-bold">
                  <Cpu className="h-3.5 w-3.5" />
                  {selected.branch} BRANCH
                </span>
                <span className="border border-white/15 bg-[#07090E]/80 px-2 py-0.5 text-[#FFB800]">
                  {selected.rank}
                </span>
              </div>

              <h3 className="mt-3 font-[family-name:var(--font-orbitron)] text-2xl font-extrabold text-white">
                {selected.label}
              </h3>
              <div className="mt-1 font-mono text-[11px] tracking-[0.16em] text-[#93A1BA]">
                SPEC // {selected.xp}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">{selected.description}</p>

              <div className="mt-5">
                <div className="mb-2 font-mono text-[9px] tracking-[0.2em] text-[#5F6F89]">
                  EQUIPPED MODULES
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selected.tools.map((tool) => (
                    <span
                      key={tool}
                      className="border border-white/12 bg-[#07090E]/75 px-2.5 py-1 font-mono text-[10px] text-[#DCE6F7] hud-clip-sm"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-3 font-mono text-[10px] leading-relaxed tracking-[0.12em] text-[#73829C]">
              NO ARBITRARY RATINGS — FOCUSED ON STEADY PROGRESS. ALWAYS LEARNING, ALWAYS BUILDING.
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
