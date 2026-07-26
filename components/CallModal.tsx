"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { siteConfig } from "@/lib/site-config";
import { PhoneIcon } from "./icons";

export default function CallModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;

    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      shapes: ["square"],
      scalar: 0.9,
      colors: ["#c1401f", "#e8b93d", "#2b5b73", "#4f6b3a"],
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9997] flex items-center justify-center bg-ink/60 p-2 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.75, y: 60, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: -1 }}
            exit={{ opacity: 0, scale: 0.8, y: 40, rotate: 3 }}
            transition={{ type: "spring", bounce: 0.4, duration: 0.6 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[96vh] w-full max-w-5xl flex-col overflow-hidden border-[3px] border-ink bg-paper shadow-[10px_10px_0_var(--ink)] sm:h-[92vh]"
          >
            <div className="flex items-center justify-between border-b-2 border-dashed border-ink/50 bg-yellow/40 px-6 py-4">
              <div className="flex items-center gap-3">
                <PhoneIcon className="h-7 w-7 shrink-0 text-red" />
                <div>
                  <p className="font-display text-lg font-semibold text-ink">
                    Let&apos;s find a time!
                  </p>
                  <p className="font-hand text-base text-ink-soft">
                    pick a slot below, no awkward &ldquo;what time works for
                    you?&rdquo; emails required
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close"
                className="hover-wiggle flex h-9 w-9 shrink-0 items-center justify-center border-2 border-ink bg-paper font-bold text-ink"
              >
                ✕
              </button>
            </div>

            <div className="relative flex-1 overflow-auto bg-white">
              <iframe
                src={siteConfig.calendarUrl}
                title="Schedule a call"
                className="h-full w-full min-w-[640px] border-0"
                loading="lazy"
              />
            </div>

            <div className="border-t-2 border-dashed border-ink/50 bg-paper-dark/40 px-6 py-3 text-center">
              <p className="text-xs text-ink-soft">
                Calendar not loading?{" "}
                <a
                  href={siteConfig.calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue underline"
                >
                  Open it in a new tab ↗
                </a>
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
