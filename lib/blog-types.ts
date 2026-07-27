// Types and pure constants only — no `fs`/`path` imports — so client
// components (like BlogList) can import from here without accidentally
// pulling Node built-ins into the browser bundle. Server code should
// still import from `lib/blog.ts`, which re-exports these.
export type BlogMetadata = {
  title: string;
  date: string; // ISO date, e.g. "2026-06-01"
  tags: string[];
  summary: string;
  level: "Basic" | "Intermediate";
  coverImage?: string; // path under /public, e.g. "/blog/my-post.png"
};

export type BlogPostSummary = BlogMetadata & {
  slug: string;
  readTime: string;
};

export type Heading = { id: string; text: string; level: 2 | 3 };

export const LEVEL_STYLES: Record<string, string> = {
  Basic: "bg-green text-paper",
  Intermediate: "bg-yellow text-ink",
  Advanced: "bg-red text-paper",
};
