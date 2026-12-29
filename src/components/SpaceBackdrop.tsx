"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "./ThemeProvider";

interface Star {
  x: number;
  y: number;
  radius: number;
  depth: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  driftX: number;
  driftY: number;
  color: string;
}

export function SpaceBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];

    const buildStars = () => {
      // Sparse, refined distribution scaled gently for mobile performance
      const density = width < 768 ? 16000 : 12500;
      const count = Math.min(145, Math.max(52, Math.floor((width * height) / density)));

      const darkColors = [
        "rgba(232, 236, 245,", // faint cool starlight
        "rgba(244, 240, 232,", // soft warm white
        "rgba(202, 214, 235,", // distant blue-white
        "rgba(234, 216, 192,", // subtle warm amber dust
      ];
      const lightColors = [
        "rgba(120, 108, 92,",
        "rgba(143, 62, 40,",
      ];
      const palette = theme === "dark" ? darkColors : lightColors;

      stars = Array.from({ length: count }, () => {
        // Weighted toward tiny distant stars
        const roll = Math.random();
        const depth = roll < 0.65 ? 0.35 : roll < 0.9 ? 0.65 : 1.0;
        const radius = depth === 0.35 ? 0.45 + Math.random() * 0.35 : depth === 0.65 ? 0.75 + Math.random() * 0.4 : 1.05 + Math.random() * 0.4;
        const baseAlpha =
          theme === "dark"
            ? depth === 0.35
              ? 0.14 + Math.random() * 0.18
              : depth === 0.65
              ? 0.24 + Math.random() * 0.22
              : 0.38 + Math.random() * 0.26
            : 0.08 + Math.random() * 0.1;

        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius,
          depth,
          baseAlpha,
          twinkleSpeed: 0.0025 + Math.random() * 0.0055,
          twinklePhase: Math.random() * Math.PI * 2,
          driftX: (Math.random() - 0.5) * 0.025 * depth,
          driftY: (Math.random() - 0.5) * 0.018 * depth,
          color: palette[Math.floor(Math.random() * palette.length)],
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
    };

    let t = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        if (!prefersReducedMotion) {
          star.x += star.driftX;
          star.y += star.driftY;
          if (star.x < -4) star.x = width + 4;
          if (star.x > width + 4) star.x = -4;
          if (star.y < -4) star.y = height + 4;
          if (star.y > height + 4) star.y = -4;
        }

        const twinkle = prefersReducedMotion
          ? 1
          : 0.72 + 0.28 * Math.sin(t * star.twinkleSpeed * 60 + star.twinklePhase);
        const alpha = star.baseAlpha * twinkle;

        // Very faint soft halo only on nearest stars in dark mode
        if (star.depth === 1.0 && theme === "dark") {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius * 3.4, 0, Math.PI * 2);
          ctx.fillStyle = `${star.color}${(alpha * 0.11).toFixed(3)})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${star.color}${alpha.toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        t += 0.016;
        rafId = window.requestAnimationFrame(render);
      }
    };

    resize();
    render();
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [theme]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle cinematic atmospheric depth — blue-black & charcoal */}
      <div className="space-atmosphere-a absolute -top-[18%] left-[8%] h-[58vw] max-h-[680px] w-[58vw] max-w-[680px] rounded-full blur-[130px]" />
      <div className="space-atmosphere-b absolute -right-[10%] -bottom-[18%] h-[52vw] max-h-[620px] w-[52vw] max-w-[620px] rounded-full blur-[140px]" />

      {/* Sparse distant starfield */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
