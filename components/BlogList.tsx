"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { LEVEL_STYLES, type BlogPostSummary } from "@/lib/blog-types";

const PAGE_SIZE = 6;
const TILTS = [-1, 1, -1.5, 1.5, -1, 1];

export default function BlogList({ posts }: { posts: BlogPostSummary[] }) {
  const [activeTag, setActiveTag] = useState<string>("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const tags = useMemo(() => {
    const all = new Set<string>();
    posts.forEach((post) => post.tags.forEach((tag) => all.add(tag)));
    return ["All", ...Array.from(all)];
  }, [posts]);

  const sorted = useMemo(
    () =>
      [...posts].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      ),
    [posts]
  );

  const filtered = useMemo(
    () =>
      activeTag === "All"
        ? sorted
        : sorted.filter((post) => post.tags.includes(activeTag)),
    [sorted, activeTag]
  );

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  function selectTag(tag: string) {
    setActiveTag(tag);
    setVisibleCount(PAGE_SIZE);
  }

  if (posts.length === 0) {
    return (
      <p className="font-hand text-xl text-ink-soft">
        Nothing here yet — check back soon.
      </p>
    );
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => selectTag(tag)}
            className={`border-2 border-ink px-3.5 py-1.5 text-sm font-semibold transition ${
              activeTag === tag
                ? "bg-ink text-paper"
                : "bg-paper text-ink hover:-translate-y-0.5"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="font-hand text-xl text-ink-soft">
          No posts tagged &ldquo;{activeTag}&rdquo; yet.
        </p>
      ) : (
        <div className="flex flex-col gap-6">
          {visible.map((post, i) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              style={{ rotate: `${TILTS[i % TILTS.length]}deg` }}
              className="paper-card block overflow-hidden transition hover:-translate-y-1 hover:rotate-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/blog/${post.slug}/opengraph-image`}
                alt=""
                loading="lazy"
                className="h-28 w-full border-b-2 border-ink object-cover sm:h-36"
              />
              <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wide text-ink-soft">
                <span className={`px-2 py-0.5 ${LEVEL_STYLES[post.level] ?? "bg-ink text-paper"}`}>
                  {post.level}
                </span>
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </time>
                <span>·</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="font-display mt-2 text-2xl font-semibold text-ink sm:text-3xl">
                {post.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-soft sm:text-lg">
                {post.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-ink/40 bg-paper-dark/40 px-2.5 py-1 text-xs font-semibold text-ink-soft"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="font-hand mt-4 text-lg text-red">
                Read the full thing →
              </p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {hasMore && (
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="hover-wiggle border-2 border-ink bg-yellow px-7 py-3 font-semibold text-ink shadow-[3px_3px_0_var(--ink)] transition hover:-translate-y-0.5"
          >
            Load more ({filtered.length - visibleCount} left)
          </button>
        </div>
      )}
    </div>
  );
}
