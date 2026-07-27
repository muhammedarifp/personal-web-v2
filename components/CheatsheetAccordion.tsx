"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { CheatsheetSection } from "@/lib/cheatsheet-data";
import {
  CoffeeIcon,
  BugIcon,
  DuckIcon,
  MoonIcon,
  TargetIcon,
  DiceIcon,
  GhostFaceIcon,
  StarDoodle,
} from "./icons";

const ICONS = [
  CoffeeIcon,
  BugIcon,
  DuckIcon,
  MoonIcon,
  TargetIcon,
  DiceIcon,
  GhostFaceIcon,
  StarDoodle,
];

export default function CheatsheetAccordion({
  sections,
}: {
  sections: CheatsheetSection[];
}) {
  const [query, setQuery] = useState("");
  const [openTitles, setOpenTitles] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sections;
    return sections
      .map((section) => ({
        ...section,
        items: section.items.filter(
          (item) =>
            item.term.toLowerCase().includes(q) ||
            item.note.toLowerCase().includes(q)
        ),
      }))
      .filter((section) => section.items.length > 0);
  }, [sections, query]);

  const isSearching = query.trim().length > 0;

  function toggle(title: string) {
    setOpenTitles((prev) => {
      const next = new Set(prev);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });
  }

  return (
    <div>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="search a term, e.g. 'idempotency' or 'goroutine'"
        className="w-full border-2 border-ink bg-paper px-4 py-3 text-ink placeholder:text-ink-soft/50 focus:outline-none"
      />

      <div className="mt-8 flex flex-col gap-4">
        {filtered.length === 0 && (
          <p className="font-hand text-xl text-ink-soft">
            Nothing matches &ldquo;{query}&rdquo; — try another term.
          </p>
        )}

        {filtered.map((section) => {
          const originalIndex = sections.findIndex(
            (s) => s.title === section.title
          );
          const Icon = ICONS[originalIndex % ICONS.length];
          const isOpen = isSearching || openTitles.has(section.title);
          return (
            <div key={section.title} className="paper-card overflow-hidden">
              <button
                onClick={() => toggle(section.title)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-display flex items-center gap-2.5 text-xl font-semibold text-ink">
                  <Icon className="h-6 w-6 shrink-0 text-red" />
                  {section.title}
                  <span className="font-sans text-xs font-semibold text-ink-soft">
                    ({section.items.length})
                  </span>
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  className="font-display shrink-0 text-2xl text-red"
                >
                  +
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <dl className="flex flex-col gap-4 border-t-2 border-dashed border-ink/30 px-5 pb-5 pt-4">
                      {section.items.map((item) => (
                        <div key={item.term}>
                          <dt className="font-semibold text-ink">
                            {item.term}
                          </dt>
                          <dd className="mt-1 text-sm leading-relaxed text-ink-soft">
                            {item.note}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
