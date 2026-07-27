import Link from "next/link";
import type { BlogPostSummary } from "@/lib/blog";

export default function PostNav({
  prev,
  next,
}: {
  prev: BlogPostSummary | null;
  next: BlogPostSummary | null;
}) {
  if (!prev && !next) return null;

  return (
    <div className="mt-14 grid gap-4 border-t-2 border-dashed border-ink/30 pt-8 sm:grid-cols-2">
      {next ? (
        <Link
          href={`/blog/${next.slug}`}
          className="paper-card group flex flex-col gap-1 p-5"
        >
          <span className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
            ← newer
          </span>
          <span className="font-display font-semibold text-ink group-hover:text-red">
            {next.title}
          </span>
        </Link>
      ) : (
        <div />
      )}
      {prev ? (
        <Link
          href={`/blog/${prev.slug}`}
          className="paper-card group flex flex-col gap-1 p-5 text-right sm:text-right"
        >
          <span className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
            older →
          </span>
          <span className="font-display font-semibold text-ink group-hover:text-red">
            {prev.title}
          </span>
        </Link>
      ) : (
        <div />
      )}
    </div>
  );
}
