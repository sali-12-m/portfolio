"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ProjectCard from "./ProjectCard";

const categories = ["All", "Web", "Mobile", "Design"];

export default function ProjectFilter({ projects }) {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((project) => project.category === active);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-lg border border-zinc-200/80 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-zinc-900"
      >
        {categories.map((category) => {
          const selected = active === category;
          const count =
            category === "All"
              ? projects.length
              : projects.filter((project) => project.category === category).length;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(category)}
              className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                selected
                  ? "text-[#0B0D12] dark:text-[#F4F5F7]"
                  : "text-zinc-600 hover:text-[#0B0D12] dark:text-zinc-400 dark:hover:text-[#F4F5F7]"
              }`}
            >
              {selected && (
                <motion.span
                  layoutId="projects-page-filter-pill"
                  transition={{ type: "spring", stiffness: 460, damping: 36 }}
                  className="shadow-xs absolute inset-0 rounded-md bg-white dark:bg-zinc-800"
                />
              )}
              <span className="relative z-10">{category}</span>
              <span className="relative z-10 font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {filtered.length > 0 ? (
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => {
              const isWide = active === "All" && (index === 0 || index === 3);
              const colSpan = isWide ? "lg:col-span-7" : index === 1 && active === "All" ? "lg:col-span-5" : "lg:col-span-6";
              return (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={index}
                  preload={index < 2}
                  className={colSpan}
                  tallCover={isWide}
                />
              );
            })}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-14 text-center dark:border-zinc-800 dark:bg-[#0E1015]">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            No {active.toLowerCase()} projects published yet.
          </p>
          <button
            type="button"
            onClick={() => setActive("All")}
            className="mt-4 cursor-pointer rounded-lg border border-zinc-300 px-4 py-2 text-xs font-medium text-[#0B0D12] transition-colors hover:border-[#1D4ED8] dark:border-zinc-700 dark:text-[#F4F5F7]"
          >
            Show all projects
          </button>
        </div>
      )}
    </div>
  );
}
