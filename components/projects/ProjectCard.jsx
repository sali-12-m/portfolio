"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";
import ProjectCover from "./ProjectCover";

const settle = [0.16, 1, 0.3, 1];

export default function ProjectCard({
  project,
  index = 0,
  preload = false,
  className = "",
  tallCover = false,
}) {
  const visibleTags = project.techStack.slice(0, 4);
  const extraCount = Math.max(0, project.techStack.length - visibleTags.length);

  return (
    <motion.article
      layout
      initial={{ opacity: 0.9, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.38, delay: index * 0.04, ease: settle }}
      className={className}
    >
      <TiltCard
        maxTilt={3.5}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#D5DCEB] bg-white transition-[border-color,box-shadow] duration-200 hover:border-[#2D3562] hover:shadow-[0_18px_38px_-22px_rgba(45,53,98,0.32)] dark:border-[#1D2742] dark:bg-[#0C1222] dark:hover:border-[#A5B4FC] dark:hover:shadow-[0_18px_38px_-22px_rgba(124,196,250,0.22)]"
      >
        <Link
          href={`/projects/${project.slug}`}
          className="relative z-20 flex h-full flex-col focus-visible:outline-offset-[-2px]"
        >
          <div
            className={`overflow-hidden border-b border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 ${
              tallCover ? "h-[270px] sm:h-[300px]" : "h-[250px] sm:h-[280px]"
            }`}
          >
            <ProjectCover
              src={project.coverImage}
              alt={project.coverAlt}
              title={project.title}
              category={project.category}
              slug={project.slug}
              accent={project.accent}
              preload={preload}
              className="h-full w-full"
            />
          </div>

          <div className="flex flex-1 flex-col justify-between gap-4 p-6">
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <span className="font-medium text-[#0D395C] dark:text-[#7CC4FA]">
                  {project.category}
                </span>
                <span aria-hidden="true">&middot;</span>
                <span className="font-mono tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-xl font-bold tracking-tight text-[#14192B] transition-colors group-hover:text-[#2D3562] dark:text-[#EEF2FF] dark:group-hover:text-[#A5B4FC] sm:text-2xl">
                  {project.title}
                </h3>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#572153] dark:group-hover:text-[#E0A3D8]"
                  aria-hidden="true"
                />
              </div>

              <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
              {visibleTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[#D5DCEB] bg-[#F4F6FB] px-2 py-0.5 font-mono text-[11px] font-medium text-[#4A5470] transition-colors duration-150 group-hover:border-[#2D3562]/40 group-hover:text-[#2D3562] dark:border-[#1D2742] dark:bg-[#050811] dark:text-[#96A3C2] dark:group-hover:border-[#A5B4FC]/40 dark:group-hover:text-[#A5B4FC]"
                >
                  {tag}
                </span>
              ))}
              {extraCount > 0 && (
                <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                  +{extraCount}
                </span>
              )}
            </div>
          </div>
        </Link>
      </TiltCard>
    </motion.article>
  );
}
