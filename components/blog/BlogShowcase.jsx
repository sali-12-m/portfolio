import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import BlogCard from "./BlogCard";

export default function BlogShowcase({ posts }) {
  if (!posts || posts.length === 0) {
    return null;
  }

  return (
    <section
      id="writing"
      className="mx-auto max-w-[1200px] border-b border-[#D5DCEB] px-5 py-20 dark:border-[#1D2742] sm:px-8 sm:py-24"
      aria-labelledby="writing-heading"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-3 text-xs font-medium text-[#0D395C] dark:text-[#7CC4FA]">
            Writing &amp; notes
          </p>
          <h2
            id="writing-heading"
            className="font-display text-3xl font-bold tracking-tight text-[#14192B] dark:text-[#EEF2FF] sm:text-4xl"
          >
            Latest articles &amp; technical notes.
          </h2>
        </div>

        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#2D3562] transition-colors hover:text-[#572153] dark:text-[#A5B4FC] dark:hover:text-[#E0A3D8] sm:self-auto"
        >
          <span>All articles</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.slice(0, 3).map((post, index) => (
          <BlogCard key={post.slug} post={post} index={index} />
        ))}
      </div>
    </section>
  );
}
