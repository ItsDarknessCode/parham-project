"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Info, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastTone = "success" | "info" | "error";

type Toast = {
  id: number;
  message: string;
  tone: ToastTone;
};

type ToastContextValue = (message: string, tone?: ToastTone) => void;

const ToastContext = React.createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}

const TONE_STYLES: Record<ToastTone, { ring: string; icon: React.ElementType }> =
  {
    success: { ring: "ring-emerald-400/40 text-emerald-300", icon: Check },
    info: { ring: "ring-brand-400/40 text-brand-300", icon: Info },
    error: { ring: "ring-rose-400/40 text-rose-300", icon: TriangleAlert },
  };

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<Toast[]>([]);
  const idRef = React.useRef(0);
  const timers = React.useRef(new Map<number, ReturnType<typeof setTimeout>>());

  const dismiss = React.useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    const timer = timers.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timers.current.delete(id);
    }
  }, []);

  const push = React.useCallback<ToastContextValue>(
    (message, tone = "success") => {
      const id = ++idRef.current;
      // Cap the stack so rapid taps can't bury the screen.
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      timers.current.set(
        id,
        setTimeout(() => dismiss(id), 3200)
      );
    },
    [dismiss]
  );

  // Clear every pending timer if the provider unmounts mid-flight.
  React.useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach(clearTimeout);
      pending.clear();
    };
  }, []);

  return (
    <ToastContext.Provider value={push}>
      {children}

      {/*
        Sits above the safe area so it never lands under the home indicator.
        aria-live announces it without stealing focus from whatever the user
        was doing (WCAG: toasts must not trap focus).
      */}
      <div
        className="pointer-events-none fixed inset-x-0 bottom-safe z-100 flex flex-col items-center gap-2 px-4"
        role="status"
        aria-live="polite"
        aria-atomic="false"
      >
        <AnimatePresence initial={false}>
          {toasts.map((toast) => {
            const { ring, icon: Icon } = TONE_STYLES[toast.tone];
            return (
              <motion.div
                key={toast.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className={cn(
                  "glass-strong pointer-events-auto flex w-full max-w-sm items-center gap-3",
                  "rounded-pill px-4 py-3 text-sm font-medium text-ink-50 shadow-card ring-1",
                  ring
                )}
              >
                <Icon className="size-4.5 shrink-0" aria-hidden="true" />
                <span className="flex-1">{toast.message}</span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
