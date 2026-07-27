import { siteConfig } from "@/lib/site-config";
import { BugIcon, StarDoodle } from "./icons";
import { Squiggle } from "./Doodles";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-2 border-dashed border-ink/40 px-6 py-10 text-center">
      <p className="font-hand flex flex-wrap items-center justify-center gap-2 text-xl text-ink-soft">
        <span
          style={{ "--dur": "2.4s", "--amt": "-15deg" } as React.CSSProperties}
          className="animate-wiggle-loop inline-block text-red"
        >
          <BugIcon className="h-6 w-6" />
        </span>
        If you found any bugs, just forget about it — I&apos;ll fix it when I
        get time.
      </p>
      <p className="mt-4 flex items-center justify-center gap-2 text-ink-soft/70">
        <span className="text-xs">© {new Date().getFullYear()} —</span>
        <span className="squiggle-underline font-hand text-xl text-blue">
          {siteConfig.name}
          <Squiggle className="text-blue" />
        </span>
      </p>
      <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-ink-soft/50">
        <span
          style={{ "--dur": "4s" } as React.CSSProperties}
          className="animate-spin-loop inline-block text-yellow"
        >
          <StarDoodle className="h-3.5 w-3.5" />
        </span>
        psst — try the Konami code (↑ ↑ ↓ ↓ ← → ← → B A)
      </p>
    </footer>
  );
}
