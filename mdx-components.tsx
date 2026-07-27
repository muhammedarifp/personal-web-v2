import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import CodeBlock from "@/components/mdx/CodeBlock";
import { WavyDivider } from "@/components/Doodles";
import { slugify } from "@/lib/slugify";

function textOf(node: React.ReactNode): string {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node) {
    return textOf((node as { props?: { children?: React.ReactNode } }).props?.children);
  }
  return "";
}

function heading(level: 2 | 3 | 4) {
  const Tag = `h${level}` as const;
  const sizes = {
    2: "mt-12 mb-4 text-3xl sm:text-4xl",
    3: "mt-9 mb-3 text-2xl sm:text-3xl",
    4: "mt-7 mb-2 text-xl sm:text-2xl",
  };

  return function Heading({ children }: { children: React.ReactNode }) {
    const id = slugify(textOf(children));
    return (
      <Tag
        id={id}
        className={`font-display group scroll-mt-28 font-semibold text-ink ${sizes[level]}`}
      >
        <a href={`#${id}`} className="no-underline">
          {children}
          <span className="ml-2 text-red opacity-0 transition group-hover:opacity-100">
            #
          </span>
        </a>
      </Tag>
    );
  };
}

const components: MDXComponents = {
  h1: heading(2),
  h2: heading(2),
  h3: heading(3),
  h4: heading(4),

  p: ({ children }) => (
    <p className="my-5 text-lg leading-relaxed text-ink-soft">{children}</p>
  ),

  ul: ({ children }) => (
    <ul className="my-5 ml-5 list-disc space-y-2 text-lg leading-relaxed text-ink-soft marker:text-red">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="my-5 ml-5 list-decimal space-y-2 text-lg leading-relaxed text-ink-soft marker:text-red marker:font-semibold">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-1">{children}</li>,

  blockquote: ({ children }) => (
    <blockquote className="my-7 border-l-4 border-red bg-paper-dark/40 py-3 pl-5 pr-4 italic text-ink-soft">
      {children}
    </blockquote>
  ),

  a: ({ href = "", children }) => {
    const isExternal = /^https?:\/\//.test(href);
    return (
      <Link
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="squiggle-underline font-semibold text-blue"
      >
        {children}
      </Link>
    );
  },

  img: ({ src, alt }) => (
    <span className="my-8 block">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={typeof src === "string" ? src : undefined}
        alt={alt ?? ""}
        className="w-full border-2 border-ink shadow-[4px_4px_0_var(--ink)]"
      />
      {alt && (
        <span className="font-hand mt-2 block text-center text-base text-ink-soft/70">
          {alt}
        </span>
      )}
    </span>
  ),

  hr: () => <WavyDivider className="my-10" />,

  code: ({ children }) => (
    <code className="rounded-none border border-ink/30 bg-paper-dark/50 px-1.5 py-0.5 font-mono text-[0.9em] text-ink">
      {children}
    </code>
  ),
  pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,

  table: ({ children }) => (
    <div className="my-7 overflow-x-auto border-2 border-ink">
      <table className="w-full border-collapse text-left text-base">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-ink text-paper">{children}</thead>
  ),
  th: ({ children }) => (
    <th className="border border-paper/20 px-4 py-2 font-semibold">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border border-ink/15 px-4 py-2 text-ink-soft">
      {children}
    </td>
  ),

  strong: ({ children }) => (
    <strong className="font-semibold text-ink">{children}</strong>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
