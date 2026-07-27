import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getPostBySlug } from "@/lib/blog-data";
import Subscribe from "@/components/Subscribe";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(
  props: PageProps<"/blog/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return { title: post.title, description: post.summary };
}

export default async function BlogPostPage(
  props: PageProps<"/blog/[slug]">
) {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="relative mx-auto max-w-2xl px-6 pb-24 pt-32 sm:px-10 sm:pt-36">
      <Link
        href="/blog"
        className="font-hand text-lg text-ink-soft transition hover:text-red"
      >
        ← back to all posts
      </Link>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wide text-ink-soft">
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

      <h1 className="font-display mt-2 text-4xl font-semibold leading-tight sm:text-5xl">
        {post.title}
      </h1>

      <div className="mt-3 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="border border-ink/40 bg-paper-dark/40 px-2.5 py-1 text-xs font-semibold text-ink-soft"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-5">
        {post.content.map((paragraph, i) => (
          <p key={i} className="text-lg leading-relaxed text-ink-soft">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-14">
        <Subscribe />
      </div>
    </article>
  );
}
