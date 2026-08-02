import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Avatar } from "@/components/avatar";
import { LogoMarquee } from "@/components/logo-marquee";
import { TehranClock } from "@/components/tehran-clock";
import { BirthdayCountdown } from "@/components/birthday-countdown";
import { QuickActions } from "@/components/quick-actions";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <PageShell>
      <div id="main" className="flex flex-1 flex-col items-center pt-safe">
        <Stagger className="flex w-full flex-col items-center gap-6 pb-10 pt-8">
          {/* ---------- Identity ---------- */}
          <StaggerItem className="flex flex-col items-center gap-5">
            <Avatar size={132} priority />

            <div className="flex flex-col items-center gap-3.5 text-center">
              {/* The blurred clone underneath supplies the glow a
                  gradient-filled headline can't get from text-shadow. */}
              <h1 className="relative font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
                <span
                  aria-hidden="true"
                  className="glow-layer text-gradient-blue"
                >
                  {site.name}
                </span>
                <span className="text-gradient relative">{site.name}</span>
              </h1>

              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="glass inline-flex items-center gap-1.5 rounded-pill px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-200">
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  {site.role}
                </span>
                <TehranClock compact />
              </div>

              <p className="max-w-[30ch] text-balance text-[15px] leading-relaxed text-ink-300 text-shadow-depth">
                {site.tagline}
              </p>
            </div>
          </StaggerItem>

          {/* ---------- Things I like ---------- */}
          <StaggerItem className="w-full">
            <LogoMarquee />
          </StaggerItem>

          {/* ---------- Primary call to action ---------- */}
          <StaggerItem className="w-full">
            <Link
              href="/connect"
              className="glass-strong edge-light group relative block w-full overflow-hidden rounded-card p-6 shadow-card transition-[border-color,box-shadow] duration-300 ease-out hover:border-brand-300/45 hover:shadow-glow active:scale-[0.985]"
            >
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 size-40 rounded-full bg-brand-500/45 opacity-60 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="relative flex items-center gap-4">
                <div className="min-w-0 flex-1">
                  <p className="text-2xs font-semibold uppercase tracking-[0.18em] text-brand-300">
                    Get in touch
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl font-extrabold leading-tight text-white text-glow-soft">
                    Let&apos;s connect
                  </h2>
                  <p className="mt-1.5 text-sm text-ink-300">
                    Phone, Telegram and Instagram — all in one tap.
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#60a5fa,#1d4ed8)] text-white shadow-[0_8px_26px_-8px_rgba(59,130,246,0.95)] transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  <ArrowRight className="size-5" />
                </span>
              </div>
            </Link>
          </StaggerItem>

          {/* ---------- Birthday countdown (permanent) ---------- */}
          <StaggerItem className="w-full">
            <BirthdayCountdown />
          </StaggerItem>

          {/* ---------- Tehran clock ---------- */}
          <StaggerItem className="w-full">
            <TehranClock />
          </StaggerItem>

          {/* ---------- Secondary route ---------- */}
          <StaggerItem className="w-full">
            <Link
              href="/about"
              className="glass group flex w-full items-center justify-between gap-4 rounded-card px-6 py-5 shadow-tile transition-[border-color,background-color] duration-300 hover:border-brand-300/30 active:scale-[0.985]"
            >
              <div>
                <h2 className="font-display text-lg font-bold text-white">
                  About me
                </h2>
                <p className="mt-0.5 text-sm text-ink-400">
                  The short version — and what I&apos;m into.
                </p>
              </div>
              <ArrowRight
                aria-hidden="true"
                className="size-5 shrink-0 text-ink-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand-300"
              />
            </Link>
          </StaggerItem>

          {/* ---------- Utilities ---------- */}
          <StaggerItem className="w-full">
            <QuickActions />
          </StaggerItem>
        </Stagger>

        <Reveal as="footer" className="mt-auto pb-4 pt-6 text-center">
          <p className="text-xs text-ink-500">
            {site.city}, {site.country}
          </p>
        </Reveal>
      </div>
    </PageShell>
  );
}
