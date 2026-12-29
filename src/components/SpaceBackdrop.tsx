"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "./ThemeProvider";

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  driftX: number;
  driftY: number;
  hue: string;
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

    let animationId = 0;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];

    const buildStars = () => {
      const count = Math.min(180, Math.max(85, Math.floor((width * height) / 10500)));
      const darkPalette = [
        "rgba(244, 238, 224,",
        "rgba(216, 226, 248,",
        "rgba(232, 198, 148,",
      ];
      const lightPalette = [
        "rgba(139, 98, 52,",
        "rgba(96, 86, 74,",
        "rgba(46, 89, 77,",
      ];
      const palette = theme === "dark" ? darkPalette : lightPalette;

      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.35 + 0.35,
        alpha:
          theme === "dark"
            ? Math.random() * 0.55 + 0.12
            : Math.random() * 0.22 + 0.05,
        twinkleSpeed: Math.random() * 0.012 + 0.004,
        twinklePhase: Math.random() * Math.PI * 2,
        driftX: (Math.random() - 0.5) * 0.06,
        driftY: (Math.random() - 0.5) * 0.04,
        hue: palette[Math.floor(Math.random() * palette.length)],
      }));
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
          : 0.65 + 0.35 * Math.sin(t * star.twinkleSpeed * 60 + star.twinklePhase);
        const a = star.alpha * twinkle;

        // Soft glow halo for larger stars
        if (star.radius > 1.05 && theme === "dark") {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius * 3.1, 0, Math.PI * 2);
          ctx.fillStyle = `${star.hue}${(a * 0.16).toFixed(3)})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${star.hue}${a.toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        t += 0.016;
        animationId = window.requestAnimationFrame(render);
      }
    };

    resize();
    render();
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, [theme]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Distant minimalist nebula washes */}
      <div className="nebula-orb-a absolute -top-40 left-[12%] h-[520px] w-[520px] rounded-full blur-[130px]" />
      <div className="nebula-orb-b absolute -right-32 bottom-[-120px] h-[560px] w-[560px] rounded-full blur-[140px]" />

      {/* Subtle faint celestial starfield */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
