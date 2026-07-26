"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";
import { Squiggle } from "./Doodles";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", bounce: 0.3, delay: 0.1 }}
      className="fixed top-0 z-50 w-full px-4 py-4 sm:px-8"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between border-b-[2.5px] border-ink/80 bg-paper/90 px-1 py-2.5 backdrop-blur">
        <a href="#top" className="font-hand text-2xl font-bold text-ink">
          {siteConfig.shortName}
          <span className="text-red">*</span>
        </a>

        <div className="hidden items-center gap-7 sm:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="squiggle-underline group text-sm font-semibold text-ink-soft transition hover:text-ink"
            >
              {link.label}
              <Squiggle className="text-red opacity-0 transition group-hover:opacity-100" />
            </a>
          ))}
          <a
            href="#contact"
            className="hover-wiggle border-2 border-ink bg-yellow px-4 py-1.5 text-sm font-bold text-ink shadow-[3px_3px_0_var(--ink)] transition hover:-translate-y-0.5"
          >
            Say Hi
          </a>
        </div>

        <button
          className="flex h-9 w-9 items-center justify-center border-2 border-ink text-lg sm:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="paper-card mx-auto mt-2 flex max-w-5xl flex-col gap-1 p-4 sm:hidden"
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-3 py-2 font-semibold text-ink-soft hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-1 border-2 border-ink bg-yellow px-3 py-2 text-center font-bold text-ink"
          >
            Say Hi
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}
