"use client";

import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  // Individual blog posts render their own article-scoped ReadingProgress
  // bar instead — showing both would double up at the same position.
  const isBlogPost = /^\/blog\/.+/.test(pathname);
  if (isBlogPost) return null;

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
