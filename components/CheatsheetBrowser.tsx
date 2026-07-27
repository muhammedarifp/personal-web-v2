"use client";

import { useMemo, useState } from "react";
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
  CandlestickIcon,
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
  CandlestickIcon,
];
const ACCENTS = ["text-red", "text-blue", "text-green", "text-yellow"];
const ACCENT_BG = ["bg-red text-paper", "bg-blue text-paper", "bg-green text-paper", "bg-yellow text-ink"];
const TILTS = [-1.5, 1, -1, 1.5, -1.5, 1, -1, 1.5];

export default function CheatsheetBrowser({
  sections,
}: {
  sections: CheatsheetSection[];
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("All");

  const q = query.trim().toLowerCase();
  const isSearching = q.length > 0;

  const visibleSections = useMemo(() => {
    return sections
      .filter((section) => isSearching || active === "All" || section.title === active)
      .map((section) => ({
        ...section,
        items: isSearching
          ? section.items.filter(
              (item) =>
                item.term.toLowerCase().includes(q) ||
                item.note.toLowerCase().includes(q)
            )
          : section.items,
      }))
      .filter((section) => section.items.length > 0);
  }, [sections, active, isSearching, q]);

  return (
    <div>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="search a term, e.g. 'idempotency' or 'theta'"
        className="w-full border-2 border-ink bg-paper px-4 py-3 text-ink placeholder:text-ink-soft/50 focus:outline-none"
      />

      {!isSearching && (
        <div className="mt-5 flex flex-wrap gap-2">
          {["All", ...sections.map((s) => s.title)].map((title) => (
            <button
              key={title}
              onClick={() => setActive(title)}
              className={`border-2 border-ink px-3.5 py-1.5 text-sm font-semibold transition ${
                active === title
                  ? "bg-ink text-paper"
                  : "bg-paper text-ink hover:-translate-y-0.5"
              }`}
            >
              {title}
            </button>
          ))}
        </div>
      )}

      <div className="mt-8 flex flex-col gap-10">
        {visibleSections.length === 0 && (
          <p className="font-hand text-xl text-ink-soft">
            Nothing matches &ldquo;{query}&rdquo; — try another term.
          </p>
        )}

        {visibleSections.map((section) => {
          const originalIndex = sections.findIndex((s) => s.title === section.title);
          const Icon = ICONS[originalIndex % ICONS.length];
          const accent = ACCENTS[originalIndex % ACCENTS.length];
          const accentBg = ACCENT_BG[originalIndex % ACCENT_BG.length];

          return (
            <div
              key={section.title}
              className="[content-visibility:auto] [contain-intrinsic-size:auto_500px]"
            >
              <h3 className="font-display flex items-center gap-2.5 text-2xl font-semibold text-ink">
                <Icon className={`h-7 w-7 shrink-0 ${accent}`} />
                {section.title}
              </h3>
              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                {section.items.map((item, i) => (
                  <div
                    key={item.term}
                    style={{ rotate: `${TILTS[i % TILTS.length]}deg` }}
                    className="paper-card p-0 transition hover:-translate-y-1 hover:rotate-0"
                  >
                    <p
                      className={`font-display inline-block border-b-2 border-r-2 border-ink px-3 py-1.5 text-sm font-bold ${accentBg}`}
                    >
                      {item.term}
                    </p>
                    <p className="font-hand px-4 py-3 text-lg leading-snug text-ink-soft">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
