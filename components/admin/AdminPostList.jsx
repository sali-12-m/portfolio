"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ExternalLink, Pencil, Trash2 } from "lucide-react";

function formatDate(iso) {
  if (!iso) return "Draft";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(iso));
}

export default function AdminPostList({ initialPosts }) {
  const router = useRouter();
  const [posts, setPosts] = useState(initialPosts);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");

  async function handleDelete(post) {
    if (!window.confirm(`Delete "${post.title}" permanently?`)) return;

    setBusyId(post.id);
    setError("");

    try {
      const response = await fetch(`/api/posts/${post.id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        setError(data.error || "Could not delete post.");
        return;
      }

      setPosts((prev) => prev.filter((item) => item.id !== post.id));
      router.refresh();
    } catch {
      setError("Network error while deleting post.");
    } finally {
      setBusyId(null);
    }
  }

  if (posts.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
        No blog posts yet. Click &ldquo;New post&rdquo; above to write your first article.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {error && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900 dark:border-red-900 dark:bg-red-950/60 dark:text-red-200">
          {error}
        </p>
      )}

      {posts.map((post) => (
        <div
          key={post.id || post.slug}
          className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="truncate font-semibold text-slate-900 dark:text-slate-100">
                {post.title}
              </h2>
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                  post.published
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                    : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                }`}
              >
                {post.published ? "Published" : "Draft"}
              </span>
            </div>
            <p className="mt-1 truncate font-mono text-xs text-slate-500 dark:text-slate-400">
              /blog/{post.slug} &middot; {formatDate(post.published ? post.publishedAt : null)}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {post.published && (
              <Link
                href={`/blog/${post.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${post.title}`}
                className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:border-brand hover:text-brand dark:border-slate-700 dark:text-slate-300 dark:hover:border-[#A5B4FC] dark:hover:text-[#A5B4FC]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            <Link
              href={`/admin/blog/${post.id}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:border-brand hover:text-brand dark:border-slate-700 dark:text-slate-200 dark:hover:border-[#A5B4FC] dark:hover:text-[#A5B4FC]"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              Edit
            </Link>
            <button
              type="button"
              disabled={busyId === post.id}
              onClick={() => handleDelete(post)}
              aria-label={`Delete ${post.title}`}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:border-red-400 hover:text-red-700 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:border-red-500 dark:hover:text-red-300"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
