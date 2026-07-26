// Small hand-drawn accent pieces used throughout the page.
"use client";

import { motion } from "framer-motion";

// Place inside an element with the `squiggle-underline` class (which
// provides `position: relative; display: inline-block`) so this renders
// as an animated underline matching that element's width.
export function Squiggle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 20" preserveAspectRatio="none" className={className}>
      <path d="M2 14c20-10 40-10 60-4s40 8 60 2 40-10 76-4" />
    </svg>
  );
}

export function CircleScribble({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`relative inline-block ${className ?? ""}`}>
      <svg
        viewBox="0 0 220 90"
        className="pointer-events-none absolute -inset-x-4 -inset-y-3 h-[calc(100%+1.5rem)] w-[calc(100%+2rem)]"
        preserveAspectRatio="none"
      >
        <path
          d="M28 45C24 20 55 8 110 7c58-1 92 12 90 35 2 24-35 39-92 38-54-1-84-16-80-38Z"
          fill="none"
          stroke="var(--red)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
      <span className="relative">{children}</span>
    </span>
  );
}

export function Tape({
  rotate = -6,
  className,
}: {
  rotate?: number;
  className?: string;
}) {
  return (
    <span
      className={`tape absolute h-6 w-16 ${className ?? ""}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    />
  );
}

export function PushPin({ className }: { className?: string }) {
  return (
    <span
      className={`absolute h-4 w-4 rounded-full bg-red shadow-[0_2px_3px_rgba(0,0,0,0.4)] ${className ?? ""}`}
    >
      <span className="absolute inset-0.5 rounded-full bg-white/30" />
    </span>
  );
}

export function WavyDivider({ className }: { className?: string }) {
  return (
    <div className={`w-full text-ink/25 ${className ?? ""}`}>
      <svg viewBox="0 0 400 16" preserveAspectRatio="none" className="h-4 w-full">
        <path
          d="M0 8c16-8 32-8 48 0s32 8 48 0 32-8 48 0 32 8 48 0 32-8 48 0 32 8 48 0 32-8 48 0 32 8 48 0 16-8 16-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function DrawnBox({
  children,
  className,
  color = "var(--ink)",
}: {
  children: React.ReactNode;
  className?: string;
  color?: string;
}) {
  return (
    <motion.div
      initial={{ rotate: 0 }}
      whileHover={{ rotate: -1 }}
      className={`relative border-[2.5px] ${className ?? ""}`}
      style={{ borderColor: color }}
    >
      {children}
    </motion.div>
  );
}
