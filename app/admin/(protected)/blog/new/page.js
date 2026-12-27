import PostForm from "@/components/admin/PostForm";

export default function NewBlogPostPage() {
  return (
    <section>
      <h1 className="mb-6 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
        New blog post
      </h1>
      <PostForm />
    </section>
  );
}
