"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import ProjectCard from "./ProjectCard";

const CATEGORIES = ["All", "Web", "Mobile", "Design"];
const settle = [0.16, 1, 0.3, 1];

export default function ProjectShowcase({ projects }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="mx-auto max-w-[1200px] border-b border-zinc-200 px-5 py-20 dark:border-zinc-800 sm:px-8 sm:py-24"
      aria-labelledby="featured-heading"
    >
      <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-12 md:flex-row md:items-end">
        <div>
          <p className="mb-3 text-xs font-medium text-[#0D395C] dark:text-[#7CC4FA]">
            Selected work
          </p>
          <h2
            id="featured-heading"
            className="font-display text-3xl font-bold tracking-tight text-[#14192B] dark:text-[#EEF2FF] sm:text-4xl"
          >
            Built products &amp; engineering studies.
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex items-center gap-1 self-start rounded-lg border border-zinc-200/80 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-zinc-900 md:self-auto"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "text-[#0B0D12] dark:text-[#F4F5F7]"
                    : "text-zinc-600 hover:text-[#0B0D12] dark:text-zinc-400 dark:hover:text-[#F4F5F7]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-active-home"
                    transition={{ type: "spring", stiffness: 460, damping: 36 }}
                    className="shadow-xs absolute inset-0 rounded-md bg-white dark:bg-zinc-800"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 lg:grid-cols-12">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, index) => {
            const isWide = selectedCategory === "All" && index === 0;
            const colSpan = isWide
              ? "lg:col-span-7"
              : index === 1 && selectedCategory === "All"
                ? "lg:col-span-5"
                : "lg:col-span-6";

            return (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                preload={index === 0}
                className={colSpan}
                tallCover={isWide}
              />
            );
          })}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-zinc-300 py-14 text-center dark:border-zinc-800">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            No {selectedCategory.toLowerCase()} projects published yet.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className="mt-4 cursor-pointer rounded-lg border border-zinc-300 px-4 py-2 text-xs font-medium text-[#0B0D12] transition-colors hover:border-[#1D4ED8] dark:border-zinc-700 dark:text-[#F4F5F7]"
          >
            Show all
          </button>
        </div>
      )}

      <div className="mt-10 flex justify-end">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2D3562] transition-colors hover:text-[#572153] dark:text-[#A5B4FC] dark:hover:text-[#E0A3D8]"
        >
          <span>Browse all projects</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
