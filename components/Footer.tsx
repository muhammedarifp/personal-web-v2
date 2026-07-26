import { siteConfig } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="border-t-2 border-dashed border-ink/40 px-6 py-10 text-center">
      <p className="font-hand text-xl text-ink-soft">
        Built with Next.js, Three.js, and an unreasonable amount of coffee
      </p>
      <p className="mt-2 text-sm text-ink-soft/70">
        © {new Date().getFullYear()} {siteConfig.name} — no bugs were
        permanently harmed in the making of this site.
      </p>
      <p className="mt-4 text-xs text-ink-soft/50">
        psst — try the Konami code (↑ ↑ ↓ ↓ ← → ← → B A)
      </p>
    </footer>
  );
}
