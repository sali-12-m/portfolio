import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPublishedPosts } from "@/lib/posts";

export const revalidate = 60;

export const metadata = {
  title: "Writing & Notes",
  description: "Technical write-ups and engineering case studies.",
};

function formatDate(iso) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(iso));
}

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <section className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-10">
        <p className="mb-3 text-xs font-medium text-[#0D395C] dark:text-[#7CC4FA]">
          Writing &amp; notes
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#0B0D12] dark:text-[#F4F5F7] sm:text-4xl">
          Notes on engineering &amp; architecture.
        </h1>
      </div>

      {posts.length === 0 ? (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          No posts published yet.
        </p>
      ) : (
        <div className="divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group -mx-3 grid grid-cols-1 items-baseline gap-3 rounded-xl px-3 py-7 transition-colors hover:bg-zinc-100/60 dark:hover:bg-zinc-900/40 md:grid-cols-12 md:gap-8"
            >
              <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 md:col-span-3">
                <time dateTime={post.publishedAt || undefined} className="font-mono tabular-nums">
                  {formatDate(post.publishedAt)}
                </time>
              </div>

              <div className="md:col-span-8">
                <h2 className="font-display text-xl font-bold text-[#14192B] transition-colors group-hover:text-[#2D3562] dark:text-[#EEF2FF] dark:group-hover:text-[#A5B4FC]">
                  {post.title}
                </h2>
                <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {post.excerpt}
                </p>
                {post.tags.length > 0 && (
                  <p className="mt-2 text-xs text-zinc-500">
                    {post.tags.join(" · ")}
                  </p>
                )}
              </div>

              <div className="hidden justify-end md:col-span-1 md:flex">
                <ArrowUpRight
                  className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#572153] dark:group-hover:text-[#E0A3D8]"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
