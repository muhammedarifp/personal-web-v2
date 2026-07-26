"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed left-0 top-0 z-[9998] h-[5px] w-full origin-left bg-ink"
      style={{
        scaleX,
        backgroundImage:
          "repeating-linear-gradient(45deg, var(--red) 0 8px, var(--yellow) 8px 16px)",
      }}
    />
  );
}
