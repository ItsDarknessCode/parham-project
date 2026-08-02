"use client";

import * as React from "react";

type Piece = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Half-width of the ribbon in px. */
  w: number;
  h: number;
  rot: number;
  vr: number;
  /** Simulated 3-D flutter: scales the drawn width as it "turns over". */
  tilt: number;
  vt: number;
  color: string;
  life: number;
};

// Brand blues plus warm accents, so it reads celebratory without abandoning
// the site's palette.
const COLORS = [
  "#3b82f6",
  "#60a5fa",
  "#93c5fd",
  "#ffffff",
  "#fbbf24",
  "#f472b6",
  "#34d399",
];

/**
 * Self-contained confetti burst. No dependency, no DOM nodes — one canvas.
 *
 * Runs for a bounded time then cancels its own RAF, so it can't sit burning
 * battery on a page someone leaves open. Renders nothing at all when the
 * visitor has asked for reduced motion.
 */
export function Confetti({
  /** Bumping this number fires a fresh burst. */
  trigger,
  durationMs = 7000,
}: {
  trigger: number;
  durationMs?: number;
}) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    if (trigger === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = (canvas.width = Math.floor(canvas.clientWidth * dpr));
    let height = (canvas.height = Math.floor(canvas.clientHeight * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cssW = () => width / dpr;
    const cssH = () => height / dpr;

    const pieces: Piece[] = [];

    /** Fires a cone of confetti from a point, aimed by `angle` (radians). */
    const burst = (originX: number, originY: number, angle: number, count: number) => {
      for (let i = 0; i < count; i++) {
        const spread = (Math.random() - 0.5) * 1.1;
        const speed = 7 + Math.random() * 9;
        pieces.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle + spread) * speed,
          vy: Math.sin(angle + spread) * speed,
          w: 5 + Math.random() * 6,
          h: 8 + Math.random() * 8,
          rot: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.3,
          tilt: Math.random() * Math.PI * 2,
          vt: 0.08 + Math.random() * 0.12,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          life: 1,
        });
      }
    };

    // Two side cannons angled inwards, plus a light shower from above.
    const fire = () => {
      burst(0, cssH() * 0.92, -Math.PI / 3.1, 45);
      burst(cssW(), cssH() * 0.92, (-Math.PI * 2) / 3 + Math.PI / 6.2, 45);
      burst(cssW() / 2, -20, Math.PI / 2, 30);
    };

    fire();
    // A second wave keeps it alive without doubling the peak particle count.
    const second = setTimeout(fire, 900);

    const start = performance.now();
    let raf = 0;

    const onResize = () => {
      width = canvas.width = Math.floor(canvas.clientWidth * dpr);
      height = canvas.height = Math.floor(canvas.clientHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    window.addEventListener("resize", onResize, { passive: true });

    const loop = (now: number) => {
      const elapsed = now - start;
      ctx.clearRect(0, 0, cssW(), cssH());

      for (let i = pieces.length - 1; i >= 0; i--) {
        const p = pieces[i];

        p.vy += 0.28; // gravity
        p.vx *= 0.99; // air drag
        p.vy *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        p.tilt += p.vt;

        // Fade out over the last third of the run.
        if (elapsed > durationMs * 0.62) p.life -= 0.012;

        if (p.life <= 0 || p.y > cssH() + 40) {
          pieces.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        // Squashing width by cos(tilt) fakes the ribbon turning edge-on.
        ctx.fillRect(
          -p.w / 2,
          -p.h / 2,
          p.w * Math.abs(Math.cos(p.tilt)),
          p.h
        );
        ctx.restore();
      }

      if (pieces.length > 0 && elapsed < durationMs) {
        raf = requestAnimationFrame(loop);
      } else {
        ctx.clearRect(0, 0, cssW(), cssH());
      }
    };

    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(second);
      window.removeEventListener("resize", onResize);
    };
  }, [trigger, durationMs]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-150 h-full w-full"
    />
  );
}
