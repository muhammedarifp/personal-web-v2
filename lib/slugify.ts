// Shared between mdx-components.tsx (heading ids) and lib/blog.ts (TOC
// extraction) so anchor links always line up with the heading that renders.
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
