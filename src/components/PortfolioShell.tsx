"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { playerConfig, type AchievementDef } from "@/data/playerConfig";
import { tacticalAudio } from "@/lib/audioSynth";
import { HUD_SPRING, KONAMI_SEQUENCE, SCENES, type SceneId } from "@/lib/constants";
import { CyberCanvas } from "./hud/CyberCanvas";
import { BootIntro } from "./hud/BootIntro";
import { TopHud } from "./hud/TopHud";
import { BottomHud } from "./hud/BottomHud";
import { AchievementToast } from "./hud/AchievementToast";
import { BootHeroScene } from "./scenes/BootHeroScene";
import { ProfileScene } from "./scenes/ProfileScene";
import { QuestLogScene } from "./scenes/QuestLogScene";
import { SkillTreeScene } from "./scenes/SkillTreeScene";
import { PartyInviteScene } from "./scenes/PartyInviteScene";

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    x: direction >= 0 ? "8%" : "-8%",
    opacity: 0,
    scale: 0.96,
    filter: "blur(6px)",
  }),
  center: {
    x: "0%",
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? "-8%" : "8%",
    opacity: 0,
    scale: 1.03,
    filter: "blur(6px)",
  }),
};

export function PortfolioShell() {
  const [booting, setBooting] = useState(true);
  const [activeScene, setActiveScene] = useState<SceneId>("boot");
  const [direction, setDirection] = useState(1);
  const [mode, setMode] = useState<"slide" | "scroll">("slide");
  const [sfxOn, setSfxOn] = useState(false);
  const [overdrive, setOverdrive] = useState(false);

  // XP & Achievement tracking
  const [xp, setXp] = useState(0);
  const visitedScenesRef = useRef<Set<SceneId>>(new Set(["boot"]));
  const visitedQuestsRef = useRef<Set<string>>(new Set([playerConfig.quests[0].id]));
  const unlockedRef = useRef<Set<string>>(new Set());
  const toastQueueRef = useRef<AchievementDef[]>([]);
  const [currentToast, setCurrentToast] = useState<AchievementDef | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Tactical cursor light orb
  const [cursor, setCursor] = useState({ x: -500, y: -500, visible: false });

  // Konami code buffer
  const konamiRef = useRef<string[]>([]);

  const showNextToast = useCallback(() => {
    if (toastTimerRef.current !== null) return;
    const next = toastQueueRef.current.shift();
    if (!next) {
      setCurrentToast(null);
      return;
    }
    setCurrentToast(next);
    tacticalAudio.playAchievement();
    toastTimerRef.current = window.setTimeout(() => {
      toastTimerRef.current = null;
      setCurrentToast(null);
      window.setTimeout(showNextToast, 260);
    }, 3400);
  }, []);

  const unlockAchievement = useCallback(
    (id: keyof typeof playerConfig.achievements) => {
      if (unlockedRef.current.has(id)) return;
      const def = playerConfig.achievements[id];
      if (!def) return;
      unlockedRef.current.add(id);
      setXp((prev) => prev + def.xpReward);
      toastQueueRef.current.push(def);
      showNextToast();
    },
    [showNextToast]
  );

  const navigateTo = useCallback(
    (target: SceneId) => {
      if (mode === "scroll") {
        setActiveScene(target);
        document.getElementById(`scene-${target}`)?.scrollIntoView({ behavior: "smooth" });
      } else {
        const curIdx = SCENES.findIndex((s) => s.id === activeScene);
        const nextIdx = SCENES.findIndex((s) => s.id === target);
        if (nextIdx !== curIdx) {
          setDirection(nextIdx > curIdx ? 1 : -1);
          setActiveScene(target);
          tacticalAudio.playSlide();
        }
      }

      if (!visitedScenesRef.current.has(target)) {
        visitedScenesRef.current.add(target);
        const meta = SCENES.find((s) => s.id === target);
        if (meta?.xpOnVisit) setXp((prev) => prev + meta.xpOnVisit);
      }

      if (target === "contact") {
        unlockAchievement("COOP_READY");
      }
    },
    [activeScene, mode, unlockAchievement]
  );

  const handlePrev = useCallback(() => {
    const idx = SCENES.findIndex((s) => s.id === activeScene);
    navigateTo(SCENES[(idx - 1 + SCENES.length) % SCENES.length].id);
  }, [activeScene, navigateTo]);

  const handleNext = useCallback(() => {
    const idx = SCENES.findIndex((s) => s.id === activeScene);
    navigateTo(SCENES[(idx + 1) % SCENES.length].id);
  }, [activeScene, navigateTo]);

  const handleBootDone = useCallback(() => {
    setBooting(false);
    unlockAchievement("FIRST_BOOT");
  }, [unlockAchievement]);

  const handleInspectQuest = useCallback(
    (id: string) => {
      visitedQuestsRef.current.add(id);
      if (visitedQuestsRef.current.size >= 3) {
        unlockAchievement("LORE_MASTER");
      }
    },
    [unlockAchievement]
  );

  const handleSelectSkill = useCallback(() => {
    unlockAchievement("SKILL_SCOUT");
  }, [unlockAchievement]);

  const handleToggleSfx = useCallback(() => {
    setSfxOn((prev) => {
      const next = !prev;
      tacticalAudio.setEnabled(next);
      return next;
    });
  }, []);

  const handleToggleMode = useCallback(() => {
    tacticalAudio.playClick();
    setMode((prev) => (prev === "slide" ? "scroll" : "slide"));
  }, []);

  // Keyboard shortcuts (←/→, A/D, 1-5) + Konami Code
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const inInput = tag === "INPUT" || tag === "TEXTAREA";

      // Secret Konami Code listener
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      konamiRef.current = [...konamiRef.current, key].slice(-KONAMI_SEQUENCE.length);
      const matched = KONAMI_SEQUENCE.every((expected, i) => konamiRef.current[i] === expected);
      if (matched) {
        setOverdrive(true);
        tacticalAudio.playOverdrive();
        unlockAchievement("OVERDRIVE");
        konamiRef.current = [];
        return;
      }

      if (inInput || booting) return;
      if (e.key === "ArrowRight" || key === "d") {
        handleNext();
      } else if (e.key === "ArrowLeft" || key === "a") {
        handlePrev();
      } else if (["1", "2", "3", "4", "5"].includes(e.key)) {
        const scene = SCENES[Number(e.key) - 1];
        if (scene) navigateTo(scene.id);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [booting, handleNext, handlePrev, navigateTo, unlockAchievement]);

  // Global tactical flashlight cursor tracker
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      setCursor({ x: e.clientX, y: e.clientY, visible: true });
    };
    const onLeave = () => setCursor((c) => ({ ...c, visible: false }));
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  // Scroll spy for Classic Scroll Mode
  useEffect(() => {
    if (mode !== "scroll") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id.replace("scene-", "") as SceneId;
            setActiveScene(id);
          }
        });
      },
      { threshold: 0.4 }
    );
    SCENES.forEach((s) => {
      const el = document.getElementById(`scene-${s.id}`);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [mode]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const level = Math.floor(xp / 250) + 1;
  const xpPercent = ((xp % 250) / 250) * 100;

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-overdrive={overdrive ? "true" : "false"}
        className="overdrive-frame relative min-h-screen bg-[#070A12] text-[#F4F7FF]"
      >
        {/* Soft iOS Liquid Glass ambient aurora orbs (shine through frosted panels) */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <div className="liquid-orb-a absolute -left-[12vw] -top-[10vw] h-[46vw] w-[46vw] rounded-full bg-[radial-gradient(circle,rgba(56,232,255,0.22),transparent_68%)] blur-3xl" />
          <div className="liquid-orb-b absolute -right-[10vw] top-[12vh] h-[42vw] w-[42vw] rounded-full bg-[radial-gradient(circle,rgba(255,79,163,0.18),transparent_68%)] blur-3xl" />
          <div className="liquid-orb-c absolute -bottom-[14vw] left-[26vw] h-[40vw] w-[40vw] rounded-full bg-[radial-gradient(circle,rgba(255,196,77,0.15),transparent_68%)] blur-3xl" />
        </div>

        {/* Interactive Canvas Grid + Embers */}
        <CyberCanvas overdrive={overdrive} />

        {/* Soft Volumetric Light Beams */}
        <div
          aria-hidden="true"
          className="volumetric-beam pointer-events-none fixed -top-40 left-[14%] z-0 h-[120vh] w-[28vw] bg-gradient-to-b from-[var(--accent-primary)]/18 via-transparent to-transparent blur-3xl"
        />
        <div
          aria-hidden="true"
          className="volumetric-beam pointer-events-none fixed -top-48 right-[8%] z-0 h-[110vh] w-[22vw] bg-gradient-to-b from-[#FF2A85]/14 via-transparent to-transparent blur-3xl [animation-delay:-4s]"
        />

        {/* Cursor Tactical Spotlight Orb */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-[1] h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300"
          style={{
            opacity: cursor.visible ? 1 : 0,
            transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0) translate(-50%, -50%)`,
            background:
              "radial-gradient(circle, var(--accent-primary-soft), rgba(255,42,133,0.04) 42%, transparent 70%)",
          }}
        />

        {/* Faint CRT Scanlines & Radial Vignette */}
        <div aria-hidden="true" className="crt-scanlines pointer-events-none fixed inset-0 z-30 opacity-65" />
        <div aria-hidden="true" className="hud-vignette pointer-events-none fixed inset-0 z-20" />

        {/* Boot-Up Intro (1.2s, skippable) */}
        <BootIntro visible={booting} onComplete={handleBootDone} />

        {/* Persistent Top HUD */}
        <TopHud
          xp={xp}
          level={level}
          xpPercent={xpPercent}
          sfxOn={sfxOn}
          mode={mode}
          overdrive={overdrive}
          onToggleSfx={handleToggleSfx}
          onToggleMode={handleToggleMode}
          onGoHome={() => navigateTo("boot")}
        />

        {/* Main Viewport: Slide Mode vs Classic Scroll Mode */}
        <main className="relative z-10 pb-14 pt-16">
          {mode === "slide" ? (
            <div className="relative min-h-[calc(100vh-7.5rem)] w-full overflow-x-clip flex items-center">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeScene}
                  custom={direction}
                  variants={SLIDE_VARIANTS}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={HUD_SPRING}
                  className="w-full"
                >
                  {activeScene === "boot" && (
                    <BootHeroScene
                      onNavigate={navigateTo}
                      onTick={() => tacticalAudio.playTick()}
                      onClickSound={() => tacticalAudio.playClick()}
                    />
                  )}
                  {activeScene === "profile" && (
                    <ProfileScene
                      onNavigate={navigateTo}
                      onTick={() => tacticalAudio.playTick()}
                    />
                  )}
                  {activeScene === "quests" && (
                    <QuestLogScene
                      onInspectQuest={handleInspectQuest}
                      onTick={() => tacticalAudio.playTick()}
                      onClickSound={() => tacticalAudio.playClick()}
                    />
                  )}
                  {activeScene === "skills" && (
                    <SkillTreeScene
                      onSelectSkill={handleSelectSkill}
                      onTick={() => tacticalAudio.playTick()}
                    />
                  )}
                  {activeScene === "contact" && (
                    <PartyInviteScene
                      onTransmit={() => tacticalAudio.playTransmit()}
                      onTick={() => tacticalAudio.playTick()}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          ) : (
            <div className="flex flex-col gap-8">
              <div className="min-h-[calc(100vh-4rem)] flex items-center">
                <BootHeroScene
                  onNavigate={navigateTo}
                  onTick={() => tacticalAudio.playTick()}
                  onClickSound={() => tacticalAudio.playClick()}
                />
              </div>
              <ProfileScene
                onNavigate={navigateTo}
                onTick={() => tacticalAudio.playTick()}
              />
              <QuestLogScene
                onInspectQuest={handleInspectQuest}
                onTick={() => tacticalAudio.playTick()}
                onClickSound={() => tacticalAudio.playClick()}
              />
              <SkillTreeScene
                onSelectSkill={handleSelectSkill}
                onTick={() => tacticalAudio.playTick()}
              />
              <PartyInviteScene
                onTransmit={() => tacticalAudio.playTransmit()}
                onTick={() => tacticalAudio.playTick()}
              />
            </div>
          )}
        </main>

        {/* Persistent Bottom HUD */}
        <BottomHud
          activeScene={activeScene}
          mode={mode}
          onSelect={navigateTo}
          onPrev={handlePrev}
          onNext={handleNext}
        />

        {/* Achievement Unlocked Toasts */}
        <AchievementToast toast={currentToast} />
      </div>
    </MotionConfig>
  );
}
