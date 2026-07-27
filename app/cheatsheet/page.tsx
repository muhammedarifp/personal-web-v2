import type { Metadata } from "next";
import { cheatsheetSections } from "@/lib/cheatsheet-data";
import CheatsheetBrowser from "@/components/CheatsheetBrowser";
import { StarDoodle } from "@/components/icons";

const description =
  "Quick-reference notes on Go, Python, Java, system design, microservices, ELK, DSA, and options trading.";

export const metadata: Metadata = {
  title: "Cheatsheet",
  description,
  openGraph: { title: "Cheatsheet", description },
  twitter: { card: "summary_large_image", title: "Cheatsheet", description },
};

export default function CheatsheetPage() {
  return (
    <section className="relative mx-auto max-w-5xl px-6 pb-24 pt-32 sm:px-10 sm:pt-36">
      <p className="font-hand mb-2 flex items-center gap-2 text-xl text-ink-soft">
        <StarDoodle className="h-5 w-5 text-yellow" />
        the notes I wish I had before I needed them
      </p>
      <h1 className="font-display text-5xl font-semibold sm:text-6xl">
        Cheatsheet
      </h1>
      <p className="mt-4 max-w-xl text-lg text-ink-soft">
        Quick-reference notes across the stack I actually work in. Pick a
        topic, or search for a term across all of them.
      </p>

      <div className="mt-10">
        <CheatsheetBrowser sections={cheatsheetSections} />
      </div>
    </section>
  );
}
