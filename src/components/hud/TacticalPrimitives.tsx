"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { HUD_SPRING } from "@/lib/constants";

/**
 * Custom minimal SVG HUD corner brackets.
 */
export function HudBrackets({ color = "var(--accent-primary)" }: { color?: string }) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <path d="M2 14 L2 7 Q2 2 7 2 L14 2" fill="none" stroke={color} strokeWidth="0.6" vectorEffect="non-scaling-stroke" opacity="0.45" />
      <path d="M86 2 L93 2 Q98 2 98 7 L98 14" fill="none" stroke={color} strokeWidth="0.6" vectorEffect="non-scaling-stroke" opacity="0.45" />
      <path d="M98 86 L98 93 Q98 98 93 98 L86 98" fill="none" stroke={color} strokeWidth="0.6" vectorEffect="non-scaling-stroke" opacity="0.45" />
      <path d="M14 98 L7 98 Q2 98 2 93 L2 86" fill="none" stroke={color} strokeWidth="0.6" vectorEffect="non-scaling-stroke" opacity="0.45" />
    </svg>
  );
}

/**
 * Fast cyberpunk character-decode + subtle RGB glitch text effect on mount/change.
 */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#$%&";

export function GlitchDecodeText({
  text,
  className = "",
  triggerKey,
}: {
  text: string;
  className?: string;
  triggerKey?: string | number;
}) {
  const [display, setDisplay] = useState(text);
  const [glitching, setGlitching] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDisplay(text);
      return;
    }

    let frame = 0;
    const totalFrames = Math.max(12, Math.min(22, text.length));
    setGlitching(true);

    const timer = window.setInterval(() => {
      frame += 1;
      const revealed = Math.floor((frame / totalFrames) * text.length);
      const next = text
        .split("")
        .map((ch, idx) => {
          if (ch === " " || ch === ":" || ch === "-" || ch === "/") return ch;
          if (idx < revealed) return ch;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");
      setDisplay(next);

      if (frame >= totalFrames) {
        window.clearInterval(timer);
        setDisplay(text);
        setGlitching(false);
      }
    }, 26);

    return () => {
      window.clearInterval(timer);
      setGlitching(false);
    };
  }, [text, triggerKey]);

  return <span className={`${className} ${glitching ? "glitch-active" : ""}`}>{display}</span>;
}

/**
 * Tactical glass card with cursor-tracking radial spotlight glow,
 * glossy sheen sweep, and spring-physics 3D tilt.
 */
interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  accent?: "cyan" | "amber" | "magenta";
  tilt?: boolean;
  onClick?: () => void;
}

export function SpotlightCard({
  children,
  className = "",
  accent = "cyan",
  tilt = true,
  onClick,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5.5, -5.5]), HUD_SPRING);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-5.5, 5.5]), HUD_SPRING);

  const glowColor =
    accent === "amber"
      ? "rgba(255, 184, 0, 0.22)"
      : accent === "magenta"
        ? "rgba(255, 42, 133, 0.24)"
        : "rgba(0, 240, 255, 0.22)";

  const borderHover =
    accent === "amber"
      ? "hover:border-[#FFB800]/55"
      : accent === "magenta"
        ? "hover:border-[#FF2A85]/55"
        : "hover:border-[var(--accent-primary)]/55";

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setSpot({ x: px * 100, y: py * 100, active: true });
    if (tilt && window.matchMedia("(pointer: fine)").matches) {
      mx.set(px - 0.5);
      my.set(py - 0.5);
    }
  }

  function handleLeave() {
    setSpot((s) => ({ ...s, active: false }));
    mx.set(0);
    my.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={onClick}
      style={tilt ? { rotateX, rotateY, transformPerspective: 1100 } : undefined}
      className={`liquid-glass group relative overflow-hidden transition-colors duration-300 hud-clip ${borderHover} ${className}`}
    >
      {/* Tactical spotlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${spot.x}% ${spot.y}%, ${glowColor}, transparent 68%)`,
        }}
      />
      {/* Glossy diagonal light sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <div className="relative z-20">{children}</div>
    </motion.div>
  );
}

/**
 * Magnetic CTA button with animated glowing border beam & spring pull.
 */
interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  variant?: "primary" | "secondary" | "amber";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

export function MagneticButton({
  children,
  onClick,
  href,
  target,
  rel,
  variant = "primary",
  className = "",
  type = "button",
  disabled,
}: MagneticButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, HUD_SPRING);
  const sy = useSpring(y, HUD_SPRING);

  function handleMove(e: React.PointerEvent<HTMLElement>) {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.22);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.28);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  const innerStyle =
    variant === "primary"
      ? "bg-gradient-to-br from-[#6DF1FF] via-[var(--accent-primary)] to-[#18B7D6] text-[#051018] shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] hover:brightness-105"
      : variant === "amber"
        ? "bg-gradient-to-br from-[#FFE08A] via-[#FFC44D] to-[#E59D1A] text-[#140E02] shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] hover:brightness-105"
        : "liquid-glass-pill text-[#F4F7FF] hover:text-[var(--accent-primary)]";

  const content = (
    <span className={`relative z-10 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-mono text-xs font-bold tracking-[0.12em] transition ${innerStyle}`}>
      {children}
    </span>
  );

  const outerCls = `beam-border inline-flex rounded-full p-[1.5px] cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-primary)] ${
    disabled ? "opacity-50 pointer-events-none" : ""
  } ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        whileTap={{ scale: 0.94 }}
        style={{ x: sx, y: sy }}
        className={outerCls}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      whileTap={{ scale: 0.94 }}
      style={{ x: sx, y: sy }}
      className={outerCls}
    >
      {content}
    </motion.button>
  );
}
