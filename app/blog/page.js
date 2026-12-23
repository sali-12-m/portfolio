import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPublishedPosts } from "@/lib/posts";

export const revalidate = 60;

export const metadata = {
  title: "Blog & Notes",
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
    <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
        Blog &amp; Case Studies
      </h1>
      <p className="mt-3 max-w-2xl text-base text-slate-600 dark:text-slate-400">
        Notes on backend hardening, database workflows, and frontend refactors.
      </p>

      {posts.length === 0 ? (
        <p className="mt-10 text-sm text-slate-600 dark:text-slate-400">
          No posts published yet.
        </p>
      ) : (
        <div className="mt-10 space-y-5">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-slate-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
            >
              <Link href={`/blog/${post.slug}`} className="block">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <time
                      dateTime={post.publishedAt || undefined}
                      className="font-mono text-xs font-medium text-brand dark:text-teal-400"
                    >
                      {formatDate(post.publishedAt)}
                    </time>
                    <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-brand dark:text-slate-100 dark:group-hover:text-teal-400">
                      {post.title}
                    </h2>
                  </div>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand dark:group-hover:text-teal-400"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {post.excerpt}
                </p>
                {post.tags.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}