"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DocumentIcon } from "./icons";

export default function CVButton() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 border-2 border-ink bg-paper px-7 py-3 font-semibold text-ink transition hover:-translate-y-0.5"
      >
        <DocumentIcon className="h-5 w-5 text-blue" />
        Download CV
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9997] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 40, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 1 }}
              exit={{ opacity: 0, scale: 0.85, y: 30, rotate: 3 }}
              transition={{ type: "spring", bounce: 0.45, duration: 0.55 }}
              onClick={(e) => e.stopPropagation()}
              className="paper-card relative max-w-sm p-7 text-center"
            >
              <DocumentIcon className="mx-auto mb-3 h-10 w-10 text-blue" />
              <p className="font-display text-xl font-semibold text-ink">
                Plot twist: there&apos;s no CV.
              </p>
              <p className="font-hand mt-3 text-xl leading-snug text-ink-soft">
                I&apos;m genuinely flattered, but I&apos;m not on the job
                market right now. Consider this website my full-time side
                quest — and my code reviewers&apos; worst nightmare.
              </p>
              <p className="font-hand mt-3 text-lg text-ink-soft/80">
                Still want to talk? The contact section below doesn&apos;t
                bite. Recruiters, feel free to bookmark me for later though.
              </p>
              <button
                onClick={() => setOpen(false)}
                className="hover-wiggle mt-5 border-2 border-ink bg-yellow px-6 py-2 font-semibold text-ink shadow-[3px_3px_0_var(--ink)] transition hover:-translate-y-0.5"
              >
                Fair enough
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
