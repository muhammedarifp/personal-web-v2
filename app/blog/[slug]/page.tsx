import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { listSlugs, getAllPosts, getHeadings, LEVEL_STYLES } from "@/lib/blog";
import Subscribe from "@/components/Subscribe";
import ArticleScrollArea from "@/components/blog/ArticleScrollArea";
import {
  TableOfContentsSidebar,
  TableOfContentsMobile,
} from "@/components/blog/TableOfContents";
import ShareButtons from "@/components/blog/ShareButtons";
import PostNav from "@/components/blog/PostNav";

export function generateStaticParams() {
  return listSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(
  props: PageProps<"/blog/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const posts = await getAllPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.summary,
    },
  };
}

export default async function BlogPostPage(
  props: PageProps<"/blog/[slug]">
) {
  const { slug } = await props.params;
  const posts = await getAllPosts();
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const post = posts[index];
  const prev = index < posts.length - 1 ? posts[index + 1] : null;
  const next = index > 0 ? posts[index - 1] : null;
  const headings = getHeadings(slug);

  const { default: PostContent } = await import(`@/content/blog/${slug}.mdx`);

  return (
    <article className="relative mx-auto max-w-5xl px-6 pb-24 pt-32 sm:px-10 sm:pt-36">
      <Link
        href="/blog"
        className="font-hand text-lg text-ink-soft transition hover:text-red"
      >
        ← back to all posts
      </Link>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wide text-ink-soft">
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

      <div className="mt-6">
        <ShareButtons title={post.title} />
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_220px]">
        <div className="min-w-0">
          <TableOfContentsMobile headings={headings} />
          <ArticleScrollArea>
            <div>
              <PostContent />
            </div>
          </ArticleScrollArea>
        </div>
        <aside className="hidden lg:block">
          <TableOfContentsSidebar headings={headings} />
        </aside>
      </div>

      <PostNav prev={prev} next={next} />

      <div className="mt-14">
        <Subscribe />
      </div>
    </article>
  );
}
