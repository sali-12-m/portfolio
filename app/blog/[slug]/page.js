import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import ReactMarkdown from "react-markdown";
import BlogCover from "@/components/blog/BlogCover";
import { getPostBySlug, getPublishedPosts } from "@/lib/posts";

export const revalidate = 60;

export async function generateStaticParams() {
  try {
    const posts = await getPublishedPosts();
    return posts.map((post) => ({ slug: post.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return { title: "Post not found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
    },
  };
}

function formatDate(iso) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(iso));
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-[820px] px-5 py-12 sm:px-8 sm:py-16">
      <Link
        href="/blog"
        className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-[#2D3562] dark:text-zinc-400 dark:hover:text-[#A5B4FC]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to all articles</span>
      </Link>

      <header className="border-b border-[#D5DCEB] pb-8 dark:border-[#1D2742]">
        <div className="mb-4 flex flex-wrap items-center gap-2.5 text-xs text-zinc-500 dark:text-zinc-400">
          <time dateTime={post.publishedAt || undefined} className="font-mono tabular-nums">
            {formatDate(post.publishedAt)}
          </time>
          <span aria-hidden="true">&middot;</span>
          <span className="inline-flex items-center gap-1 font-mono">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {post.readingTime}
          </span>
        </div>

        <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#14192B] dark:text-[#EEF2FF] sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          {post.excerpt}
        </p>

        {post.tags.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-[#D5DCEB] bg-[#ECEEF7] px-2.5 py-1 font-mono text-xs font-medium text-[#2D3562] dark:border-[#1D2742] dark:bg-[#1E2447] dark:text-[#A5B4FC]"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </header>

      {post.coverImage && (
        <div className="mt-8 h-[260px] overflow-hidden rounded-2xl border border-[#D5DCEB] dark:border-[#1D2742] sm:h-[380px]">
          <BlogCover
            src={post.coverImage}
            alt={post.coverAlt}
            title={post.title}
            tags={post.tags}
            className="h-full w-full"
          />
        </div>
      )}

      <div className="markdown-body mt-10 text-[16px]">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>

      <footer className="mt-14 border-t border-[#D5DCEB] pt-8 dark:border-[#1D2742]">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2D3562] transition-colors hover:text-[#572153] dark:text-[#A5B4FC] dark:hover:text-[#E0A3D8]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Explore more articles</span>
        </Link>
      </footer>
    </article>
  );
}
