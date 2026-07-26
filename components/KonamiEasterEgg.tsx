"use client";

import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export default function KonamiEasterEgg() {
  const [, setProgress] = useState<string[]>([]);
  const [active, setActive] = useState(false);

  const trigger = useCallback(() => {
    setActive(true);

    const duration = 3200;
    const end = Date.now() + duration;
    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 60,
        origin: { x: 0 },
        shapes: ["square"],
        colors: ["#c1401f", "#e8b93d", "#2b5b73", "#4f6b3a", "#232016"],
        scalar: 0.9,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 60,
        origin: { x: 1 },
        shapes: ["square"],
        colors: ["#c1401f", "#e8b93d", "#2b5b73", "#4f6b3a", "#232016"],
        scalar: 0.9,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();

    setTimeout(() => setActive(false), duration);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      setProgress((prev) => {
        const next = [...prev, e.key].slice(-KONAMI.length);
        if (next.join(",") === KONAMI.join(",")) {
          trigger();
          return [];
        }
        return next;
      });
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [trigger]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: -4 }}
          animate={{ opacity: 1, y: 0, rotate: -2 }}
          exit={{ opacity: 0, y: 40, rotate: -4 }}
          transition={{ type: "spring", bounce: 0.5 }}
          className="paper-card fixed bottom-6 left-1/2 z-[9999] -translate-x-1/2 px-6 py-3 font-hand text-lg font-bold text-ink"
        >
          You found the secret code, you absolute legend.
        </motion.div>
      )}
    </AnimatePresence>
  );
}
