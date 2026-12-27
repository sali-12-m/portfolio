import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import ReactMarkdown from "react-markdown";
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
    <article className="mx-auto max-w-[780px] px-5 py-12 sm:px-8 sm:py-16">
      <Link
        href="/blog"
        className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-[#0B0D12] dark:text-zinc-400 dark:hover:text-[#F4F5F7]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to writing</span>
      </Link>

      <header className="border-b border-zinc-200 pb-8 dark:border-zinc-800">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
          <time dateTime={post.publishedAt || undefined} className="font-mono tabular-nums">
            {formatDate(post.publishedAt)}
          </time>
          {post.tags.length > 0 && (
            <>
              <span aria-hidden="true">&middot;</span>
              <span>{post.tags.join(" · ")}</span>
            </>
          )}
        </div>
        <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#0B0D12] dark:text-[#F4F5F7] sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          {post.excerpt}
        </p>
      </header>

      <div className="markdown-body mt-10 text-[16px]">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </article>
  );
}
