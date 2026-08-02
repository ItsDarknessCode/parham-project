"use client";

import * as React from "react";

type Star = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  /** Depth 0..1 — drives size, brightness and parallax rate. */
  depth: number;
  twinklePhase: number;
  twinkleSpeed: number;
};

/**
 * Ambient starfield.
 *
 * Deliberately *not* interactive: the previous implementation attached
 * touchmove gravity to the background, which fought the page scroll on
 * iPhone. Stars now only drift, twinkle and parallax, so the whole canvas is
 * `pointer-events-none` and never competes with a swipe.
 */
export function Starfield() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let stars: Star[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let scrollY = 0;
    let running = true;

    /** Fewer stars on phones: the paint cost scales with area, not device. */
    const starCount = () => {
      const area = width * height;
      return Math.round(Math.min(120, Math.max(38, area / 12000)));
    };

    const makeStar = (): Star => {
      const depth = Math.random();
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.06 * (0.4 + depth),
        vy: (Math.random() - 0.5) * 0.06 * (0.4 + depth),
        r: 0.5 + depth * 1.4,
        depth,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.004 + Math.random() * 0.01,
      };
    };

    const resize = () => {
      const nextW = canvas.clientWidth;
      const nextH = canvas.clientHeight;

      // iOS Safari fires resize every time the URL bar collapses/expands. If
      // we rebuilt the field on each one the sky would visibly "teleport"
      // during normal scrolling, so ignore height-only jitter under 120px.
      const widthChanged = Math.abs(nextW - width) > 1;
      const heightJump = Math.abs(nextH - height) > 120;
      const firstRun = stars.length === 0;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = nextW;
      height = nextH;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      // Scale once here so all drawing below works in CSS pixels.
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (firstRun || widthChanged || heightJump) {
        stars = Array.from({ length: starCount() }, makeStar);
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        if (!reduceMotion) {
          s.x += s.vx;
          s.y += s.vy;
          s.twinklePhase += s.twinkleSpeed;

          // Wrap rather than bounce — no visible edge behaviour.
          if (s.x < -4) s.x = width + 4;
          else if (s.x > width + 4) s.x = -4;
          if (s.y < -4) s.y = height + 4;
          else if (s.y > height + 4) s.y = -4;
        }

        // Nearer stars shift more as the page scrolls → depth cue.
        const parallax = scrollY * s.depth * 0.06;
        let y = s.y - parallax;
        // Keep parallaxed stars inside the viewport band.
        y = ((y % height) + height) % height;

        const twinkle = reduceMotion
          ? 0.65
          : 0.45 + Math.sin(s.twinklePhase) * 0.3;
        const alpha = twinkle * (0.35 + s.depth * 0.65);

        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.depth > 0.72 ? "#c7ddff" : "#ffffff";

        // Glow only on the brightest few — shadowBlur is the expensive part.
        if (s.depth > 0.8) {
          ctx.shadowColor = "#93c5fd";
          ctx.shadowBlur = 6;
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.beginPath();
        ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
    };

    const loop = () => {
      if (!running) return;
      draw();
      raf = requestAnimationFrame(loop);
    };

    // --- wiring -------------------------------------------------------------

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    // A backgrounded tab should cost zero battery.
    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    };

    resize();
    onScroll();

    if (reduceMotion) {
      // Paint one static sky, then stop. No RAF at all.
      draw();
    } else {
      raf = requestAnimationFrame(loop);
      window.addEventListener("scroll", onScroll, { passive: true });
      document.addEventListener("visibilitychange", onVisibility);
    }

    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-full w-full"
    />
  );
}
