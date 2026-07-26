"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouch] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches
  );

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 26, stiffness: 400, mass: 0.4 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  useEffect(() => {
    if (isTouch) return;

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX - 14);
      cursorY.set(e.clientY - 14);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement;
      setIsPointer(!!target.closest("a, button, [data-cursor-pointer]"));
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVisible]);

  if (isTouch) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden sm:block"
      style={{ x, y, opacity: isVisible ? 1 : 0 }}
    >
      <motion.svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        animate={{ scale: isPointer ? 1.3 : 1, rotate: isPointer ? -18 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 16 }}
      >
        <circle
          cx="14"
          cy="14"
          r={isPointer ? 11 : 8}
          fill="none"
          stroke="#232016"
          strokeWidth="1.6"
          strokeDasharray={isPointer ? "3 3" : "0"}
        />
        <circle cx="14" cy="14" r="2" fill="#c1401f" />
      </motion.svg>
    </motion.div>
  );
}
