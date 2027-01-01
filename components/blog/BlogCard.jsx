"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Clock } from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";
import BlogCover from "./BlogCover";

function formatDate(iso) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(iso));
}

export default function BlogCard({ post, index = 0, featured = false }) {
  return (
    <motion.article
      initial={{ opacity: 0.9, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className={featured ? "lg:col-span-3" : ""}
    >
      <TiltCard
        maxTilt={3}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#D5DCEB] bg-white transition-[border-color,box-shadow] duration-200 hover:border-[#2D3562] hover:shadow-[0_18px_38px_-22px_rgba(45,53,98,0.28)] dark:border-[#1D2742] dark:bg-[#0C1222] dark:hover:border-[#A5B4FC] dark:hover:shadow-[0_18px_38px_-22px_rgba(124,196,250,0.2)]"
      >
        <Link
          href={`/blog/${post.slug}`}
          className={`relative z-20 flex h-full flex-col focus-visible:outline-offset-[-2px] ${
            featured ? "lg:grid lg:grid-cols-12" : ""
          }`}
        >
          <div
            className={`overflow-hidden border-b border-[#D5DCEB] dark:border-[#1D2742] ${
              featured
                ? "h-[240px] sm:h-[280px] lg:col-span-6 lg:h-full lg:min-h-[300px] lg:border-b-0 lg:border-r"
                : "h-[200px] sm:h-[220px]"
            }`}
          >
            <BlogCover
              src={post.coverImage}
              alt={post.coverAlt}
              title={post.title}
              tags={post.tags}
              className="h-full w-full"
            />
          </div>

          <div
            className={`flex flex-1 flex-col justify-between gap-4 p-6 ${
              featured ? "lg:col-span-6 lg:p-8" : ""
            }`}
          >
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2.5 text-xs text-zinc-500 dark:text-zinc-400">
                {featured && (
                  <span className="rounded-full bg-[#ECEEF7] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#2D3562] dark:bg-[#1E2447] dark:text-[#A5B4FC]">
                    Latest
                  </span>
                )}
                <time dateTime={post.publishedAt || undefined} className="font-mono tabular-nums">
                  {formatDate(post.publishedAt)}
                </time>
                <span aria-hidden="true">&middot;</span>
                <span className="inline-flex items-center gap-1 font-mono">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {post.readingTime || "3 min read"}
                </span>
              </div>

              <h2
                className={`font-display font-bold tracking-tight text-[#14192B] transition-colors group-hover:text-[#2D3562] dark:text-[#EEF2FF] dark:group-hover:text-[#A5B4FC] ${
                  featured ? "text-2xl sm:text-3xl" : "text-xl"
                }`}
              >
                {post.title}
              </h2>

              <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {post.excerpt}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D5DCEB]/70 pt-4 dark:border-[#1D2742]">
              <div className="flex flex-wrap gap-1.5">
                {post.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#D5DCEB] bg-[#F4F6FB] px-2 py-0.5 font-mono text-[11px] font-medium text-[#0D395C] dark:border-[#1D2742] dark:bg-[#050811] dark:text-[#7CC4FA]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#572153] transition-colors group-hover:text-[#2D3562] dark:text-[#E0A3D8] dark:group-hover:text-[#A5B4FC]">
                Read article
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </div>
        </Link>
      </TiltCard>
    </motion.article>
  );
}
