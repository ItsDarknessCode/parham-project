import Image from "next/image";
import { marqueeLogos } from "@/lib/site";

/**
 * Seamless logo marquee.
 *
 * Driven by a CSS keyframe rather than a JS animation loop: it runs on the
 * compositor, costs no main-thread time while scrolling, and stops dead under
 * `prefers-reduced-motion` (handled globally in globals.css).
 *
 * The track holds the list twice and translates by exactly -50%, so the loop
 * point is invisible. The duplicate is `aria-hidden` — a screen reader should
 * hear each logo once.
 */
export function LogoMarquee() {
  return (
    <div className="group/marquee relative w-full overflow-hidden mask-x py-1">
      <div
        className="flex w-max animate-marquee items-center"
        style={{ ["--marquee-duration" as string]: "38s" }}
      >
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className="flex items-center gap-3"
            aria-hidden={copy === 1 || undefined}
          >
            {marqueeLogos.map((logo) => (
              <li key={`${copy}-${logo.name}`} className="shrink-0">
                <div
                  className="glass edge-light flex size-17 items-center justify-center rounded-tile p-3.5"
                  title={logo.name}
                >
                  <Image
                    src={logo.src}
                    alt={copy === 0 ? logo.name : ""}
                    width={44}
                    height={44}
                    // Explicit dimensions reserve the box before decode → no CLS.
                    className="size-full object-contain opacity-85"
                    sizes="44px"
                    // Deliberately NOT `priority`: preloading 16 logos would
                    // compete with the avatar, which is the real LCP element.
                    loading="lazy"
                  />
                </div>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
