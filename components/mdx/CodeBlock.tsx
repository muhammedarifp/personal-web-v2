import { codeToHtml } from "shiki";
import CopyButton from "./CopyButton";

// MDX turns a fenced code block into <pre><code className="language-x">...
// </code></pre>. We intercept `pre` in mdx-components.tsx and render this
// instead, so we can syntax-highlight at build time (shiki, run in an async
// Server Component — no client bundle cost) and add a copy button.
type CodeElement = {
  props?: {
    className?: string;
    children?: unknown;
  };
};

function flattenText(node: unknown): string {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(flattenText).join("");
  if (node && typeof node === "object" && "props" in node) {
    return flattenText((node as CodeElement).props?.children);
  }
  return "";
}

export default async function CodeBlock({
  children,
}: {
  children: React.ReactNode;
}) {
  const codeEl = children as CodeElement;
  const className = codeEl?.props?.className ?? "";
  const match = /language-(\w+)/.exec(className);
  const lang = match?.[1] ?? "text";
  const code = flattenText(codeEl?.props?.children).replace(/\n$/, "");

  const html = await codeToHtml(code, {
    lang,
    theme: "github-dark-dimmed",
  });

  return (
    <div className="not-prose my-6 overflow-hidden border-2 border-ink shadow-[4px_4px_0_var(--ink)]">
      <div className="flex items-center justify-between border-b border-paper/10 bg-ink px-4 py-2">
        <span className="font-mono text-xs uppercase tracking-wide text-paper/50">
          {lang}
        </span>
        <CopyButton code={code} />
      </div>
      <div
        className="overflow-x-auto bg-ink text-sm leading-relaxed [&_pre]:!bg-ink [&_pre]:p-4"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
