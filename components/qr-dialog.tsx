"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { site } from "@/lib/site";

/**
 * Modal showing a scannable QR for this page.
 *
 * Accessibility contract kept deliberately explicit:
 *  - `aria-modal` + `role="dialog"` + a labelled title
 *  - Escape and a visible close button (never gesture-only)
 *  - focus moves in on open and returns to the trigger on close
 *  - background scroll is locked while open
 */
export function QrDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const panelRef = React.useRef<HTMLDivElement>(null);
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const restoreFocusRef = React.useRef<HTMLElement | null>(null);

  /*
    Callers pass an inline arrow, so `onClose` is a new function on every
    render. Depending on it directly would tear down and rebuild the effect
    each render — releasing the scroll lock and pulling focus back to the
    trigger mid-interaction. Holding it in a ref keeps the effect keyed on
    `open` alone, which is the only thing that should drive setup/teardown.
  */
  const onCloseRef = React.useRef(onClose);
  React.useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  React.useEffect(() => {
    if (!open) return;

    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      // Minimal focus trap: only two stops, so cycle between them.
      if (event.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      restoreFocusRef.current?.focus();
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-120 flex items-center justify-center p-6">
          {/* Scrim at 65% — strong enough to isolate the panel (HIG 40–60%+). */}
          <motion.button
            type="button"
            aria-label="Close QR code"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.14 } }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-black/70 backdrop-blur-md"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="qr-dialog-title"
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            // Exit ~60% of the enter duration — dismissal should feel instant.
            exit={{
              opacity: 0,
              scale: 0.95,
              y: 10,
              transition: { duration: 0.16, ease: [0.55, 0, 1, 0.45] },
            }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="glass-strong edge-light relative w-full max-w-[320px] rounded-card p-6 text-center shadow-card"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="tap-target absolute right-2 top-2 inline-flex items-center justify-center rounded-pill text-ink-400 transition-colors hover:text-white"
            >
              <X className="size-5" aria-hidden="true" />
            </button>

            <h2
              id="qr-dialog-title"
              className="font-display text-lg font-semibold text-white"
            >
              Scan to open
            </h2>
            <p className="mt-1 text-sm text-ink-400">
              Point a camera at the code
            </p>

            {/* QR contrast rules demand a light quiet zone — a navy code on
                navy simply will not scan, so the tile stays white. */}
            <div className="mx-auto mt-5 w-fit rounded-2xl bg-white p-4 shadow-glow">
              <QRCodeSVG
                value={site.url}
                size={180}
                level="M"
                bgColor="#ffffff"
                fgColor="#04060e"
                marginSize={0}
                title={`QR code linking to ${site.url}`}
              />
            </div>

            <p className="mt-4 break-all text-xs text-ink-500">{site.url}</p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
