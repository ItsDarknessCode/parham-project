import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Circular profile photo.
 *
 * The source is a full-body mirror selfie, so a plain `object-cover` would
 * show mostly shirt and shop. We instead zoom into the head-and-shoulders
 * region explicitly.
 *
 * Framing maths — with `transform: scale(S) translate(tx, ty)` the translate
 * is applied first, so a point at normalised position `p` in the image lands
 * dead centre when `t = 0.5 - p`. Measured against the 640×640 source:
 *
 *   face centre  x ≈ 0.484   (px 310)
 *   crop centre  y ≈ 0.21    (just below the face, to keep the shoulders)
 *
 * S controls how tight the crop is: the visible band is 1/S of the source,
 * so S = 2.4 keeps ~267px of real pixels — enough to stay sharp at 3× DPR
 * without cutting into the hair or the chin.
 */
const CROP = {
  scale: 2.4,
  translateX: "1.6%", // 0.5 − 0.484
  translateY: "29%", // 0.5 − 0.21
} as const;

export function Avatar({
  size = 128,
  priority = false,
  className,
  ring = true,
}: {
  size?: number;
  priority?: boolean;
  className?: string;
  ring?: boolean;
}) {
  return (
    <div
      className={cn("relative shrink-0", className)}
      style={{ width: size, height: size }}
    >
      {ring && (
        <>
          {/* Soft bloom behind the whole thing. */}
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.4),transparent_68%)] blur-xl"
          />
          {/* Rotating conic ring, masked to a hairline. */}
          <div
            aria-hidden="true"
            className="ring-spin absolute -inset-[3px] rounded-full opacity-90"
            style={{
              mask: "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 3px))",
              WebkitMask:
                "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 3px))",
            }}
          />
        </>
      )}

      <div className="relative size-full overflow-hidden rounded-full bg-void-800 ring-1 ring-white/15">
        <Image
          src="/profile.jpg"
          alt="Parham Moradi"
          fill
          priority={priority}
          // The source is 640×640; ask for it near-native so the 2.4× crop
          // still has real pixels to work with at high DPR.
          sizes="480px"
          quality={92}
          className="object-cover"
          style={{
            transform: `scale(${CROP.scale}) translate(${CROP.translateX}, ${CROP.translateY})`,
          }}
        />

        {/* Inner shading so the photo seats into the dark UI rather than
            floating as a bright disc. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full shadow-[inset_0_-14px_28px_-14px_rgba(0,0,0,0.85),inset_0_2px_8px_0_rgba(255,255,255,0.14)]"
        />
      </div>
    </div>
  );
}
