import Link from "next/link";
import { Compass, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative z-10 mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center gap-6 px-safe pb-safe pt-safe text-center">
      <span className="glass flex size-16 items-center justify-center rounded-full text-brand-300 shadow-tile">
        <Compass className="size-7" aria-hidden="true" />
      </span>

      <div>
        <p className="font-display text-5xl font-extrabold text-gradient">404</p>
        <h1 className="mt-3 font-display text-xl font-bold text-white">
          Nothing lives here
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-400">
          That page doesn&apos;t exist — but the front door is still open.
        </p>
      </div>

      <Link
        href="/"
        className="glass-strong tap-target inline-flex items-center gap-2.5 rounded-pill px-6 py-3.5 text-sm font-semibold text-white shadow-tile transition-colors duration-200 hover:border-brand-300/35 active:scale-95"
      >
        <Home className="size-4" aria-hidden="true" />
        Back to home
      </Link>
    </main>
  );
}
