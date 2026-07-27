"use client";

import { useEffect, useState } from "react";
import type { Heading } from "@/lib/blog";

function useActiveHeadingId(headings: Heading[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(headings[0]?.id ?? null);

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-90px 0px -70% 0px", threshold: 0 }
    );

    headings.forEach((heading) => {
      const el = document.getElementById(heading.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  return activeId;
}

function List({
  headings,
  activeId,
  onNavigate,
}: {
  headings: Heading[];
  activeId: string | null;
  onNavigate?: () => void;
}) {
  return (
    <ul className="flex flex-col gap-2 text-sm">
      {headings.map((heading) => (
        <li
          key={heading.id}
          style={{ paddingLeft: heading.level === 3 ? "0.9rem" : 0 }}
        >
          <a
            href={`#${heading.id}`}
            onClick={onNavigate}
            className={`block border-l-2 py-0.5 pl-3 transition ${
              activeId === heading.id
                ? "border-red font-semibold text-ink"
                : "border-ink/15 text-ink-soft hover:border-ink/40 hover:text-ink"
            }`}
          >
            {heading.text}
          </a>
        </li>
      ))}
    </ul>
  );
}

// Sticky sidebar version — render inside the desktop-only aside column.
export function TableOfContentsSidebar({ headings }: { headings: Heading[] }) {
  const activeId = useActiveHeadingId(headings);
  if (headings.length === 0) return null;

  return (
    <div className="sticky top-28 border-l-2 border-dashed border-ink/20 pl-4">
      <p className="font-display mb-3 text-xs font-bold uppercase tracking-wide text-ink-soft">
        Contents
      </p>
      <List headings={headings} activeId={activeId} />
    </div>
  );
}

// Collapsible version — render inline above the article body on mobile.
export function TableOfContentsMobile({ headings }: { headings: Heading[] }) {
  const activeId = useActiveHeadingId(headings);
  const [open, setOpen] = useState(false);
  if (headings.length === 0) return null;

  return (
    <div className="paper-card mb-8 lg:hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-4 py-3 text-left font-semibold text-ink"
      >
        Jump to a section
        <span className="font-display text-xl text-red">{open ? "−" : "+"}</span>
      </button>
      {open && (
        <div className="border-t-2 border-dashed border-ink/30 px-4 py-3">
          <List headings={headings} activeId={activeId} onNavigate={() => setOpen(false)} />
        </div>
      )}
    </div>
  );
}
