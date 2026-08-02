import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cake, Coffee, MapPin, UserRound } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Avatar } from "@/components/avatar";
import { AgeCounter } from "@/components/age-counter";
import { BirthdayCountdown } from "@/components/birthday-countdown";
import { TehranClock } from "@/components/tehran-clock";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { favourites, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description: `${site.name} — ${site.role} from ${site.city}. ${site.tagline}`,
};

const birthdayLabel = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(`${site.birthday}T00:00:00Z`));

/** Bento tile shell — one recipe so every tile shares padding and elevation. */
function Tile({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "glass edge-light relative overflow-hidden rounded-tile p-4 shadow-tile",
        "transition-colors duration-300 hover:border-brand-300/25",
        className
      )}
    >
      {children}
    </div>
  );
}

function TileLabel({
  icon: Icon,
  children,
}: {
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <span className="flex items-center gap-1.5 text-2xs font-semibold uppercase tracking-[0.14em] text-ink-500">
      <Icon className="size-3.5 text-brand-400" aria-hidden="true" />
      {children}
    </span>
  );
}

export default function AboutPage() {
  return (
    <PageShell back={{ href: "/", label: "Home" }} wide>
      <div id="main" className="flex flex-1 flex-col pb-8">
        <Reveal className="pt-2">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-gradient sm:text-4xl">
            About me
          </h1>
          <p className="mt-2 max-w-prose text-[15px] leading-relaxed text-ink-400">
            {site.tagline}
          </p>
        </Reveal>

        {/* ---------------- Bento facts ---------------- */}
        <Stagger className="mt-7 grid grid-cols-2 gap-3">
          <StaggerItem className="col-span-2">
            <Tile className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="absolute -right-10 -top-10 size-28 rounded-full bg-brand-500/25 blur-2xl"
              />
              <Avatar size={60} ring={false} className="relative" />
              <span className="relative min-w-0">
                <TileLabel icon={UserRound}>Full name</TileLabel>
                <span className="mt-1 block truncate font-display text-xl font-bold text-white">
                  {site.name}
                </span>
              </span>
            </Tile>
          </StaggerItem>

          <StaggerItem>
            <Tile className="h-full">
              <AgeCounter />
            </Tile>
          </StaggerItem>

          <StaggerItem>
            <Tile className="flex h-full flex-col">
              <TileLabel icon={Cake}>Born</TileLabel>
              <span className="mt-1.5 font-display text-lg font-bold leading-tight text-white">
                {birthdayLabel}
              </span>
              {/* Persian civil date, forced RTL so the numerals order right. */}
              <span
                dir="rtl"
                className="mt-1 block text-xs text-brand-300/90"
              >
                {site.birthdayPersian}
              </span>
              <span className="mt-auto pt-2 text-xs text-ink-500">Leo</span>
            </Tile>
          </StaggerItem>

          <StaggerItem>
            <Tile className="flex h-full flex-col">
              <TileLabel icon={MapPin}>Lives in</TileLabel>
              <span className="mt-1.5 font-display text-lg font-bold leading-tight text-white">
                {site.city}
              </span>
              <span className="mt-auto pt-2 text-xs text-ink-500">
                {site.country}
              </span>
            </Tile>
          </StaggerItem>

          <StaggerItem>
            <Tile className="flex h-full flex-col">
              <TileLabel icon={Coffee}>Work</TileLabel>
              <span className="mt-1.5 font-display text-lg font-bold leading-tight text-white">
                {site.role}
              </span>
              <span className="mt-auto pt-2 text-xs text-ink-500">
                Espresso &amp; filter
              </span>
            </Tile>
          </StaggerItem>
        </Stagger>

        {/* ---------------- Birthday + local time ---------------- */}
        <Reveal className="mt-4">
          <BirthdayCountdown />
        </Reveal>

        <Reveal className="mt-3" delay={0.04}>
          <TehranClock />
        </Reveal>

        {/* ---------------- Favourites ---------------- */}
        <Reveal className="mt-10">
          <h2 className="font-display text-2xl font-bold tracking-tight text-white">
            Favourites
          </h2>
          <p className="mt-1.5 text-sm text-ink-400">
            Teams, brands and the rest of it.
          </p>
        </Reveal>

        <Stagger className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {favourites.map((fav) => (
            <StaggerItem
              key={fav.name}
              className={fav.span === "wide" ? "col-span-2 sm:col-span-1" : ""}
            >
              <Tile
                className={cn(
                  "flex h-full items-center gap-3.5",
                  fav.span === "wide" && "sm:flex-col sm:text-center"
                )}
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/5 p-2 ring-1 ring-inset ring-white/10">
                  <Image
                    src={fav.src}
                    alt={fav.name}
                    width={32}
                    height={32}
                    sizes="32px"
                    className="size-full object-contain"
                  />
                </span>
                {/* Names wrap rather than truncate — "PlayStat…" told the
                    reader nothing. `hyphens-auto` keeps the break tidy. */}
                <span className="min-w-0 flex-1">
                  <span className="block hyphens-auto text-sm font-semibold leading-tight text-white">
                    {fav.name}
                  </span>
                  <span className="mt-0.5 block text-xs leading-tight text-ink-500">
                    {fav.category}
                  </span>
                </span>
              </Tile>
            </StaggerItem>
          ))}
        </Stagger>

        {/* ---------------- Onward ---------------- */}
        <Reveal className="mt-10" delay={0.05}>
          <Link
            href="/connect"
            className="glass-strong edge-light group flex w-full items-center justify-between gap-4 rounded-card px-6 py-5 shadow-card transition-[border-color,box-shadow] duration-300 hover:border-brand-300/40 hover:shadow-glow active:scale-[0.985]"
          >
            <span>
              <span className="block font-display text-lg font-bold text-white">
                Thanks for reading
              </span>
              <span className="mt-0.5 block text-sm text-ink-400">
                Say hello — I don&apos;t bite.
              </span>
            </span>
            <ArrowRight
              aria-hidden="true"
              className="size-5 shrink-0 text-brand-300 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </div>
    </PageShell>
  );
}
