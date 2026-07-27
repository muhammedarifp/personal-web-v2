"use client";

import { useRef } from "react";
import ReadingProgress from "./ReadingProgress";

// Holds the ref ReadingProgress measures against — a client wrapper around
// the (server-rendered) article body, so the bar completes exactly when the
// actual content ends rather than the whole page (footer included).
export default function ArticleScrollArea({
  children,
}: {
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <>
      <ReadingProgress target={ref} />
      <div ref={ref}>{children}</div>
    </>
  );
}
