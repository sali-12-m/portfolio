import Link from "next/link";
import { Plus } from "lucide-react";
import AdminPostList from "@/components/admin/AdminPostList";
import { getAllPostsAdmin } from "@/lib/posts";

export default async function AdminBlogPage() {
  const posts = await getAllPostsAdmin();

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Blog &amp; Writing
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Write, publish, edit, and delete technical articles shown on /blog.
          </p>
        </div>

        <Link
          href="/admin/blog/new"
          className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          New post
        </Link>
      </div>

      <AdminPostList initialPosts={posts} />
    </section>
  );
}
