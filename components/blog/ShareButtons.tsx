"use client";

import { useState } from "react";

export default function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  // Derived lazily (once, on mount) so this works on whatever domain the
  // site is actually deployed to, without hardcoding one. Empty on the
  // server render, filled in as soon as the client renders — same value
  // both times client-side, so no hydration mismatch.
  const [url] = useState(() =>
    typeof window !== "undefined" ? window.location.href : ""
  );

  const tweetHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    title
  )}&url=${encodeURIComponent(url)}`;
  const linkedInHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    url
  )}`;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="font-hand text-lg text-ink-soft">share this:</span>
      <button
        onClick={async () => {
          await navigator.clipboard.writeText(url);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        }}
        className="border-2 border-ink bg-paper px-4 py-1.5 text-sm font-semibold text-ink transition hover:-translate-y-0.5"
      >
        {copied ? "link copied!" : "copy link"}
      </button>
      <a
        href={tweetHref}
        target="_blank"
        rel="noopener noreferrer"
        className="border-2 border-ink bg-paper px-4 py-1.5 text-sm font-semibold text-ink transition hover:-translate-y-0.5"
      >
        X / Twitter
      </a>
      <a
        href={linkedInHref}
        target="_blank"
        rel="noopener noreferrer"
        className="border-2 border-ink bg-paper px-4 py-1.5 text-sm font-semibold text-ink transition hover:-translate-y-0.5"
      >
        LinkedIn
      </a>
    </div>
  );
}
