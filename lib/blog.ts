import fs from "node:fs";
import path from "node:path";
import { slugify } from "./slugify";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

// Each content/blog/*.mdx file exports this shape as `metadata`.
export type BlogMetadata = {
  title: string;
  date: string; // ISO date, e.g. "2026-06-01"
  tags: string[];
  summary: string;
};

export type BlogPostSummary = BlogMetadata & {
  slug: string;
  readTime: string;
};

export type Heading = { id: string; text: string; level: 2 | 3 };

export function listSlugs(): string[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

function readRaw(slug: string): string {
  return fs.readFileSync(path.join(BLOG_DIR, `${slug}.mdx`), "utf-8");
}

// ~200 wpm reading speed, computed from the source so it never goes stale.
function estimateReadTime(raw: string): string {
  const words = raw.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

export async function getAllPosts(): Promise<BlogPostSummary[]> {
  const slugs = listSlugs();
  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const mod = await import(`@/content/blog/${slug}.mdx`);
      const raw = readRaw(slug);
      return {
        slug,
        ...(mod.metadata as BlogMetadata),
        readTime: estimateReadTime(raw),
      };
    })
  );
  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export async function getPostSummary(
  slug: string
): Promise<BlogPostSummary | null> {
  const posts = await getAllPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}

// Extracted from the raw source (not a remark plugin) so headings stay in
// sync with the same slugify() used by mdx-components.tsx, and so we skip
// the Turbopack "no functions across the Rust/JS boundary" restriction.
export function getHeadings(slug: string): Heading[] {
  const lines = readRaw(slug).split("\n");
  const headings: Heading[] = [];
  let inFence = false;

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim());
    if (match) {
      const level = match[1].length as 2 | 3;
      const text = match[2].trim();
      headings.push({ id: slugify(text), text, level });
    }
  }

  return headings;
}

export async function getAdjacentPosts(slug: string) {
  const posts = await getAllPosts();
  const index = posts.findIndex((post) => post.slug === slug);
  return {
    prev: index >= 0 && index < posts.length - 1 ? posts[index + 1] : null,
    next: index > 0 ? posts[index - 1] : null,
  };
}
