"use client";

import * as React from "react";

type Particle = {
  x: number;
  y: number;
  /** Upward speed in px/frame. Larger = nearer to the viewer. */
  vy: number;
  /** Horizontal sway amplitude and phase. */
  sway: number;
  phase: number;
  swaySpeed: number;
  r: number;
  hue: number;
  alpha: number;
  /** Lifetime 0..1; drives the fade in/out envelope. */
  life: number;
  lifeStep: number;
};

/**
 * Ambient particles drifting up from the bottom of the screen.
 *
 * Cheap by construction:
 *  - count scales with viewport area and is hard-capped
 *  - only `arc` + a radial gradient per particle, no per-frame shadowBlur
 *    (shadowBlur is the single most expensive canvas op on mobile GPUs)
 *  - pauses entirely when the tab is hidden
 *  - renders one static frame and stops under `prefers-reduced-motion`
 *
 * Non-interactive and `pointer-events-none`, so it can never fight a scroll.
 */
export function ParticleField() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let raf = 0;
    let running = true;

    // Blue → cyan → white. Kept inside a narrow hue band so the field reads
    // as one palette rather than confetti.
    const HUES = [212, 218, 205, 224, 199];

    const targetCount = () =>
      Math.round(Math.min(95, Math.max(38, (width * height) / 9000)));

    const spawn = (atBottom: boolean): Particle => {
      const depth = Math.random();
      return {
        x: Math.random() * width,
        // On first fill, scatter through the whole height so the screen
        // isn't empty for the first few seconds.
        y: atBottom ? height + Math.random() * 60 : Math.random() * height,
        vy: 0.2 + depth * 0.6,
        sway: 8 + Math.random() * 26,
        phase: Math.random() * Math.PI * 2,
        swaySpeed: 0.004 + Math.random() * 0.009,
        r: 1.3 + depth * 2.6,
        hue: HUES[Math.floor(Math.random() * HUES.length)],
        alpha: 0.45 + depth * 0.5,
        life: atBottom ? 0 : Math.random(),
        lifeStep: 0.0016 + Math.random() * 0.0022,
      };
    };

    const resize = () => {
      const nextW = canvas.clientWidth;
      const nextH = canvas.clientHeight;

      // iOS Safari fires resize on every URL-bar collapse. Rebuilding the
      // field each time would visibly reset it mid-scroll, so only react to
      // a width change or a large height jump.
      const widthChanged = Math.abs(nextW - width) > 1;
      const heightJump = Math.abs(nextH - height) > 140;
      const first = particles.length === 0;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = nextW;
      height = nextH;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      // Scale once so all drawing below works in CSS pixels.
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (first || widthChanged || heightJump) {
        particles = Array.from({ length: targetCount() }, () => spawn(first ? false : true));
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reduceMotion) {
          p.y -= p.vy;
          p.phase += p.swaySpeed;
          p.life += p.lifeStep;

          // Recycle once it leaves the top or its life runs out.
          if (p.y < -20 || p.life > 1) {
            particles[i] = spawn(true);
            continue;
          }
        }

        // Fade in over the first 15%, hold, fade out over the last 30%.
        const envelope =
          p.life < 0.15
            ? p.life / 0.15
            : p.life > 0.7
              ? Math.max(0, (1 - p.life) / 0.3)
              : 1;

        const x = p.x + Math.sin(p.phase) * p.sway;
        const a = p.alpha * envelope;
        if (a <= 0.01) continue;

        // Radial gradient gives the glow without shadowBlur's cost.
        const halo = p.r * 5;
        const glow = ctx.createRadialGradient(x, p.y, 0, x, p.y, halo);
        glow.addColorStop(0, `hsla(${p.hue}, 100%, 82%, ${a})`);
        glow.addColorStop(0.35, `hsla(${p.hue}, 98%, 68%, ${a * 0.5})`);
        glow.addColorStop(1, `hsla(${p.hue}, 92%, 62%, 0)`);

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, p.y, halo, 0, Math.PI * 2);
        ctx.fill();

        // Bright core.
        ctx.fillStyle = `hsla(${p.hue}, 100%, 95%, ${Math.min(1, a * 1.15)})`;
        ctx.beginPath();
        ctx.arc(x, p.y, p.r * 0.62, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
    };

    const loop = () => {
      if (!running) return;
      draw();
      raf = requestAnimationFrame(loop);
    };

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    };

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

    if (reduceMotion) {
      draw(); // one static frame, then stop — no RAF at all
    } else {
      raf = requestAnimationFrame(loop);
      document.addEventListener("visibilitychange", onVisibility);
    }
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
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
