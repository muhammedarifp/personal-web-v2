"use client";

import { motion, useScroll, useSpring } from "framer-motion";

// Tracks scroll progress across just the article body (via `target`), not
// the whole page — so it hits 100% when the post ends, not when the footer
// scrolls into view.
export default function ReadingProgress({
  target,
}: {
  target: React.RefObject<HTMLElement | null>;
}) {
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start start", "end end"],
  });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed left-0 top-0 z-[9998] h-[5px] w-full origin-left bg-blue"
      style={{ scaleX }}
    />
  );
}
