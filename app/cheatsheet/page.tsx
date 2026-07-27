import type { Metadata } from "next";
import { cheatsheetSections } from "@/lib/cheatsheet-data";
import CheatsheetAccordion from "@/components/CheatsheetAccordion";
import { StarDoodle } from "@/components/icons";

export const metadata: Metadata = {
  title: "Cheatsheet",
  description:
    "Quick-reference notes on Go, Python, Java, system design, microservices, ELK, and DSA.",
};

export default function CheatsheetPage() {
  return (
    <section className="relative mx-auto max-w-3xl px-6 pb-24 pt-32 sm:px-10 sm:pt-36">
      <p className="font-hand mb-2 flex items-center gap-2 text-xl text-ink-soft">
        <StarDoodle className="h-5 w-5 text-yellow" />
        the notes I wish I had before I needed them
      </p>
      <h1 className="font-display text-5xl font-semibold sm:text-6xl">
        Cheatsheet
      </h1>
      <p className="mt-4 max-w-xl text-lg text-ink-soft">
        Quick-reference notes across the stack I actually work in. Search a
        term, or tap a section to expand it.
      </p>

      <div className="mt-10">
        <CheatsheetAccordion sections={cheatsheetSections} />
      </div>
    </section>
  );
}
