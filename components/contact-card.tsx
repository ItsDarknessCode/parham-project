"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import {
  InstagramBadge,
  PhoneBadge,
  TelegramBadge,
} from "@/components/brand-icons";
import { useToast } from "@/components/toast";
import { haptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";
import type { ContactChannel } from "@/lib/site";

const BADGES = {
  phone: PhoneBadge,
  telegram: TelegramBadge,
  instagram: InstagramBadge,
} as const;

/**
 * One contact row.
 *
 * The card body and the copy button are *siblings*, never nested — a button
 * inside an anchor is invalid HTML and on iOS the inner tap frequently
 * triggers the outer navigation instead.
 */
export function ContactCard({ channel }: { channel: ContactChannel }) {
  const toast = useToast();
  const [copied, setCopied] = React.useState(false);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    []
  );

  const handleCopy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(channel.raw);
      setCopied(true);
      haptic("success");
      toast(`${channel.label} copied`, "success");

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      toast("Clipboard is blocked in this browser", "error");
    }
  }, [channel.label, channel.raw, toast]);

  const Badge = BADGES[channel.icon];
  const isExternal = channel.href?.startsWith("http");

  const body = (
    <>
      {/* Full-colour vector brand mark. The coloured halo behind it is derived
          from the channel's own accent, so each row reads at a glance. */}
      <span className="relative flex size-11 shrink-0 items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-2xl opacity-45 blur-md transition-opacity duration-300 group-hover:opacity-80"
          style={{ backgroundColor: channel.accent }}
        />
        <Badge
          id={channel.id}
          className="relative size-11 rounded-2xl shadow-[0_4px_14px_-4px_rgba(0,0,0,0.8)]"
        />
      </span>

      <span className="min-w-0 flex-1 text-left">
        <span className="block text-2xs font-semibold uppercase tracking-[0.14em] text-ink-500">
          {channel.label}
        </span>
        {/*
          Deliberately NOT truncated. A clipped phone number ("+98 936 698 1…")
          is worthless, and the guidance is to prefer wrapping over ellipsis.
          `wrap-break-word` lets the rare long handle take a second line instead.
        */}
        <span
          className={cn(
            "block wrap-break-word text-[15px] font-semibold leading-snug text-white",
            // Tabular mono for the phone number so the digits align; handles
            // stay in the body face, where mono just looks like a terminal.
            channel.mono && "tabular tracking-tight"
          )}
        >
          {channel.value}
        </span>
      </span>
    </>
  );

  return (
    <motion.div
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 500, damping: 32 }}
      className="glass edge-light group flex items-center gap-1 rounded-card p-2 shadow-tile transition-colors duration-300 hover:border-brand-300/30"
    >
      {channel.href ? (
        <a
          href={channel.href}
          {...(isExternal
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          onClick={() => haptic("tap")}
          className="flex min-w-0 flex-1 items-center gap-3.5 rounded-tile p-2.5"
        >
          {body}
          {isExternal && (
            <span className="sr-only">(opens in a new tab)</span>
          )}
        </a>
      ) : (
        <div className="flex min-w-0 flex-1 items-center gap-3.5 p-2.5">
          {body}
        </div>
      )}

      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy ${channel.label}: ${channel.value}`}
        className={cn(
          "tap-target mr-1 inline-flex shrink-0 items-center justify-center rounded-xl",
          "text-ink-400 transition-colors duration-200",
          "hover:bg-white/7 hover:text-white active:scale-95",
          copied && "text-emerald-300"
        )}
      >
        {/* Swapping icons in place — no layout change, so the row never jumps. */}
        {copied ? (
          <Check className="size-4.5" aria-hidden="true" />
        ) : (
          <Copy className="size-4.5" aria-hidden="true" />
        )}
      </button>
    </motion.div>
  );
}
