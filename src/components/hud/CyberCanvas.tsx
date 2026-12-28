"use client";

import { useEffect, useRef } from "react";

interface CyberCanvasProps {
  overdrive: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  kind: "primary" | "amber" | "magenta";
}

/**
 * Interactive 3D perspective cyber-grid + parallax ambient embers on HTML5 Canvas.
 * Respects prefers-reduced-motion and pauses automatically when the tab is hidden.
 */
export function CyberCanvas({ overdrive }: CyberCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const overdriveRef = useRef(overdrive);

  useEffect(() => {
    overdriveRef.current = overdrive;
  }, [overdrive]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let width = window.innerWidth;
    let height = window.innerHeight;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let rafId = 0;
    let running = true;

    const particles: Particle[] = [];

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      if (!canvas || !ctx) return;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seed() {
      particles.length = 0;
      const count = Math.min(68, Math.max(24, Math.floor((width * height) / 24000)));
      const kinds: Particle["kind"][] = ["primary", "primary", "amber", "magenta"];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: -0.18 - Math.random() * 0.36,
          size: 0.9 + Math.random() * 2.1,
          alpha: 0.18 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
          kind: kinds[i % kinds.length],
        });
      }
    }

    function drawFrame(ts: number) {
      if (!ctx) return;
      const t = ts * 0.001;
      const od = overdriveRef.current;

      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // 1. Perspective cyber-grid floor (vanishing horizon reactive to mouse)
      const horizonY = height * 0.56 + mouseY * 22;
      const vanishX = width * 0.5 + mouseX * 65;
      const primaryRgb = od ? "255, 42, 133" : "0, 240, 255";
      const secondaryRgb = od ? "0, 240, 255" : "255, 42, 133";

      ctx.save();
      // Horizon atmospheric glow
      const glow = ctx.createRadialGradient(vanishX, horizonY, 10, vanishX, horizonY, width * 0.48);
      glow.addColorStop(0, `rgba(${primaryRgb}, ${od ? 0.2 : 0.11})`);
      glow.addColorStop(0.45, `rgba(${secondaryRgb}, 0.04)`);
      glow.addColorStop(1, "rgba(7, 9, 14, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, horizonY - width * 0.25, width, width * 0.5);

      // Vertical receding lines (softened for iOS Liquid Glass depth)
      ctx.lineWidth = 1;
      const cols = 20;
      for (let i = -cols; i <= cols; i++) {
        const bottomX = width * 0.5 + i * (width / 11) + mouseX * 120;
        const grad = ctx.createLinearGradient(vanishX, horizonY, bottomX, height);
        grad.addColorStop(0, `rgba(${primaryRgb}, 0)`);
        grad.addColorStop(0.35, `rgba(${primaryRgb}, ${od ? 0.1 : 0.045})`);
        grad.addColorStop(1, `rgba(${primaryRgb}, ${od ? 0.18 : 0.095})`);
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(vanishX, horizonY);
        ctx.lineTo(bottomX, height + 20);
        ctx.stroke();
      }

      // Horizontal depth lines scrolling toward camera
      const speed = reduced ? 0 : od ? 0.9 : 0.24;
      const offset = (t * speed) % 1;
      const rows = 14;
      for (let i = 0; i < rows; i++) {
        const p = (i + offset) / rows;
        const depth = Math.pow(p, 2.35);
        const y = horizonY + depth * (height - horizonY + 40);
        const alpha = depth * (od ? 0.18 : 0.095);
        ctx.strokeStyle = `rgba(${primaryRgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.restore();

      // 2. Ambient parallax embers / starlight particles
      for (const p of particles) {
        if (!reduced) {
          p.x += p.vx + Math.sin(t * 0.9 + p.phase) * 0.12;
          p.y += p.vy * (od ? 1.85 : 1);
          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }

        const rgb =
          p.kind === "amber"
            ? od
              ? "0, 240, 255"
              : "255, 184, 0"
            : p.kind === "magenta"
              ? od
                ? "255, 230, 0"
                : "255, 42, 133"
              : primaryRgb;

        const px = p.x + mouseX * (p.size * 10);
        const py = p.y + mouseY * (p.size * 8);
        const pulse = reduced ? 1 : 0.65 + Math.sin(t * 2 + p.phase) * 0.35;
        const a = Math.min(0.85, p.alpha * pulse);

        ctx.beginPath();
        ctx.fillStyle = `rgba(${rgb}, ${a.toFixed(3)})`;
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (running && !reduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    function onPointerMove(e: PointerEvent) {
      targetMouseX = e.clientX / width - 0.5;
      targetMouseY = e.clientY / height - 0.5;
    }

    function onResize() {
      resize();
      seed();
      if (reduced) drawFrame(0);
    }

    function onVisibility() {
      running = !document.hidden;
      if (running && !reduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    resize();
    seed();
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    if (reduced) {
      drawFrame(0);
    } else {
      rafId = requestAnimationFrame(drawFrame);
    }

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
