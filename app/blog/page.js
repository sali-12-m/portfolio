import BlogFilter from "@/components/blog/BlogFilter";
import { getPublishedPosts } from "@/lib/posts";

export const revalidate = 60;

export const metadata = {
  title: "Writing & Blog",
  description: "Technical write-ups, engineering case studies, and notes on web security.",
};

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <section className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16">
      <p className="mb-3 text-xs font-medium text-[#0D395C] dark:text-[#7CC4FA]">
        Writing &amp; notes
      </p>
      <h1 className="font-display text-3xl font-bold tracking-tight text-[#14192B] dark:text-[#EEF2FF] sm:text-4xl">
        Articles, case studies &amp; security notes.
      </h1>
      <p className="mt-3 max-w-2xl text-[15px] text-zinc-600 dark:text-zinc-400">
        Deep dives on Next.js architecture, relational &amp; NoSQL databases, and defensive engineering.
      </p>

      <BlogFilter posts={posts} />
    </section>
  );
}
