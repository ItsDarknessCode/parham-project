import { Starfield } from "@/components/starfield";
import { ParticleField } from "@/components/particle-field";

/**
 * Full-page atmosphere, painted back to front:
 *   black base → aurora glows → stars → rising particles → grid → vignette
 *
 * The base stays black; every trace of blue comes from a translucent layer on
 * top of it, so the page reads as dark first and blue second.
 *
 * Everything here is fixed and `pointer-events-none` — it can never intercept
 * a tap or a scroll.
 */
export function Backdrop() {
  return (
    <div
      aria-hidden="true"
      /*
        z-0, not -z-10: a negative index would push this behind the body's
        block background. Content sits at z-10 (see PageShell), so plain
        stacking order keeps the backdrop below it without going negative.
      */
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black"
    >
      {/* Aurora glows — pure CSS, GPU-composited, cheap on mobile. */}
      <div className="absolute -top-[30%] left-1/2 h-[68vh] w-[135vw] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.5),rgba(37,99,235,0)_64%)] blur-3xl animate-aurora" />
      <div
        className="absolute top-[22%] -right-[26%] h-[50vh] w-[88vw] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.3),rgba(56,189,248,0)_66%)] blur-3xl animate-aurora"
        style={{ animationDelay: "-6s", animationDuration: "24s" }}
      />
      <div
        className="absolute bottom-[-14%] -left-[20%] h-[52vh] w-[95vw] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(79,70,229,0.32),rgba(79,70,229,0)_66%)] blur-3xl animate-aurora"
        style={{ animationDelay: "-12s", animationDuration: "28s" }}
      />

      {/* Cool floor glow the particles appear to rise out of. */}
      <div className="absolute inset-x-0 bottom-0 h-[42vh] bg-[radial-gradient(ellipse_85%_100%_at_50%_100%,rgba(59,130,246,0.3),rgba(59,130,246,0)_72%)]" />

      <Starfield />
      <ParticleField />

      {/* Technical grid — barely there, adds "engineered" texture. */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(147,197,253,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(147,197,253,.8) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse 90% 55% at 50% 0%, #000 15%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 55% at 50% 0%, #000 15%, transparent 72%)",
        }}
      />

      {/* Vignette — darkens the corners without smothering the particles, so
          it stays weak and its clear centre is generous. */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_75%_at_50%_45%,transparent_45%,rgba(0,0,0,0.5)_100%)]" />
    </div>
  );
}
