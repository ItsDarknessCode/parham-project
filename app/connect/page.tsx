import type { Metadata } from "next";
import Link from "next/link";
import { Home } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { ContactCard } from "@/components/contact-card";
import { QuickActions } from "@/components/quick-actions";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { contacts, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Connect",
  description: `Reach ${site.name} on phone, Telegram or Instagram.`,
};

export default function ConnectPage() {
  return (
    <PageShell back={{ href: "/", label: "Home" }}>
      <div id="main" className="flex flex-1 flex-col pb-8">
        <Reveal className="pt-2">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-gradient">
            Let&apos;s connect
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-400">
            Tap a card to open it, or use the copy button to grab the details.
          </p>
        </Reveal>

        <Stagger className="mt-7 flex flex-col gap-3">
          {contacts.map((channel) => (
            <StaggerItem key={channel.id}>
              <ContactCard channel={channel} />
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-7" delay={0.05}>
          <QuickActions />
        </Reveal>

        {/*
          The old build ended here with a dead "See you !" button that had no
          handler — a guaranteed dead end that forced a page reload. This is a
          real link home.
        */}
        <Reveal className="mt-auto pt-10" delay={0.1}>
          <Link
            href="/"
            className="glass tap-target mx-auto flex w-fit items-center gap-2.5 rounded-pill px-6 py-3.5 text-sm font-semibold text-ink-200 shadow-tile transition-colors duration-200 hover:text-white hover:border-brand-300/30 active:scale-95"
          >
            <Home className="size-4" aria-hidden="true" />
            Back to home
          </Link>
        </Reveal>
      </div>
    </PageShell>
  );
}
