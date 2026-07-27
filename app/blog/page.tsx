import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import Subscribe from "@/components/Subscribe";
import BlogList from "@/components/BlogList";
import { StarDoodle } from "@/components/icons";

const description =
  "Write-ups on Go, system design, microservices, and whatever else broke recently.";

export const metadata: Metadata = {
  title: "Blog",
  description,
  openGraph: { title: "Blog", description },
  twitter: { card: "summary_large_image", title: "Blog", description },
};

export default async function BlogIndexPage() {
  const posts = await getAllPosts();

  return (
    <section className="relative mx-auto max-w-3xl px-6 pb-24 pt-32 sm:px-10 sm:pt-36">
      <p className="font-hand mb-2 flex items-center gap-2 text-xl text-ink-soft">
        <StarDoodle className="h-5 w-5 text-yellow" />
        posted whenever I actually have time
      </p>
      <h1 className="font-display text-5xl font-semibold sm:text-6xl">
        Blog
      </h1>
      <p className="mt-4 max-w-xl text-lg text-ink-soft">
        Notes on things I built, broke, and eventually understood. No content
        calendar, no pressure — just posts when there&apos;s something worth
        writing down.
      </p>

      <div className="mt-10">
        <Subscribe />
      </div>

      <div className="mt-12">
        <BlogList posts={posts} />
      </div>
    </section>
  );
}
