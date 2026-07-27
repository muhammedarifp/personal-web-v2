"use client";

import { useState } from "react";

export default function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      onClick={async () => {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="border border-paper/30 px-2.5 py-1 text-xs font-semibold text-paper/70 transition hover:border-paper/60 hover:text-paper"
    >
      {copied ? "copied!" : "copy"}
    </button>
  );
}
