"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";
import { Squiggle } from "./Doodles";
import { StarDoodle } from "./icons";

const LINKS = [
  { label: "About", href: "/#about", accent: "text-red" },
  { label: "Skills", href: "/#skills", accent: "text-blue" },
  { label: "Blog", href: "/blog", accent: "text-green" },
  { label: "Cheatsheet", href: "/cheatsheet", accent: "text-yellow" },
  { label: "FAQ", href: "/#faq", accent: "text-red" },
];

const TILTS = [-4, 3, -3, 4, -4];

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
        <Link href="/" className="flex items-center gap-1 font-hand text-2xl font-bold text-ink">
          {siteConfig.shortName}
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
            className="inline-block text-red"
          >
            <StarDoodle className="h-4 w-4" />
          </motion.span>
        </Link>

        <div className="hidden items-center gap-6 sm:flex">
          {LINKS.map((link, i) => (
            <motion.div key={link.href} whileHover={{ rotate: TILTS[i % TILTS.length], scale: 1.06 }}>
              <Link
                href={link.href}
                className="squiggle-underline group text-sm font-semibold text-ink-soft transition hover:text-ink"
              >
                {link.label}
                <Squiggle className={`${link.accent} opacity-0 transition group-hover:opacity-100`} />
              </Link>
            </motion.div>
          ))}
          <motion.div
            animate={{ y: [0, -3, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          >
            <Link
              href="/#contact"
              className="hover-wiggle inline-block border-2 border-ink bg-yellow px-4 py-1.5 text-sm font-bold text-ink shadow-[3px_3px_0_var(--ink)] transition hover:-translate-y-0.5"
            >
              Say Hi
            </Link>
          </motion.div>
        </div>

        <motion.button
          animate={{ rotate: open ? 90 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="flex h-9 w-9 items-center justify-center border-2 border-ink text-lg sm:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </motion.button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="paper-card mx-auto mt-2 flex max-w-5xl flex-col gap-1 p-4 sm:hidden"
        >
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-3 py-2 font-semibold text-ink-soft hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
            className="mt-1 border-2 border-ink bg-yellow px-3 py-2 text-center font-bold text-ink"
          >
            Say Hi
          </Link>
        </motion.div>
      )}
    </motion.nav>
  );
}
