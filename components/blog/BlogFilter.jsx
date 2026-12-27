"use client";

import { useState } from "react";
import { motion } from "motion/react";
import BlogCard from "./BlogCard";

export default function BlogFilter({ posts }) {
  const [selectedTag, setSelectedTag] = useState("All");

  const allTags = [
    "All",
    ...Array.from(new Set(posts.flatMap((p) => p.tags || []))),
  ];

  const filtered =
    selectedTag === "All"
      ? posts
      : posts.filter((p) => p.tags?.includes(selectedTag));

  if (posts.length === 0) {
    return (
      <div className="mt-10 rounded-2xl border border-dashed border-[#D5DCEB] bg-white px-6 py-16 text-center dark:border-[#1D2742] dark:bg-[#0C1222]">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          No articles published yet. Publish your first post from <code className="font-mono">/admin/blog</code>.
        </p>
      </div>
    );
  }

  return (
    <div>
      {allTags.length > 1 && (
        <div
          role="tablist"
          aria-label="Filter articles by tag"
          className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#D5DCEB] bg-white p-1 dark:border-[#1D2742] dark:bg-[#0C1222]"
        >
          {allTags.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedTag(tag)}
                className={`relative cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "text-[#14192B] dark:text-[#EEF2FF]"
                    : "text-zinc-500 hover:text-[#14192B] dark:text-zinc-400 dark:hover:text-[#EEF2FF]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="blog-tag-filter"
                    transition={{ type: "spring", stiffness: 460, damping: 36 }}
                    className="shadow-xs absolute inset-0 rounded-md bg-[#ECEEF7] dark:bg-[#1E2447]"
                  />
                )}
                <span className="relative z-10">{tag}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post, index) => (
          <BlogCard
            key={post.slug}
            post={post}
            index={index}
            featured={selectedTag === "All" && index === 0 && filtered.length > 1}
          />
        ))}
      </div>
    </div>
  );
}
