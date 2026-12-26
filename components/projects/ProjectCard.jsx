"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import ProjectCover from "./ProjectCover";

export default function ProjectCard({ project, index = 0, preload = false }) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      initial={{ opacity: 0.9, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="cyber-corners group flex h-full flex-col overflow-hidden rounded-lg border border-[#d5dceb] bg-white transition-colors duration-200 hover:border-[#2d3562]/60 dark:border-[#1d2742] dark:bg-[#0c1222] dark:hover:border-[#a5b4fc]/50"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="flex h-full flex-col focus-visible:outline-offset-[-2px]"
      >
        <div className="relative overflow-hidden">
          <span
            className="absolute left-3 top-3 z-10 rounded-sm bg-[#050811]/65 px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-[#eef2ff] backdrop-blur-sm"
            aria-hidden="true"
          >
            {num}
          </span>
          <div className="transition-transform duration-500 ease-out group-hover:scale-105">
            <ProjectCover
              src={project.coverImage}
              alt={project.coverAlt}
              title={project.title}
              category={project.category}
              accent={project.accent}
              preload={preload}
            />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="text-[18px] font-bold tracking-tight text-[#14192b] transition-colors group-hover:text-[#2d3562] dark:text-[#eef2ff] dark:group-hover:text-[#a5b4fc]">
            {project.title}
          </h3>

          <p className="mt-2 flex-1 text-[14px] leading-relaxed text-[#4a5470] dark:text-[#96a3c2]">
            {project.summary}
          </p>

          <div className="mt-5 flex items-center justify-end">
            <span className="inline-flex items-center gap-1 font-mono text-[12px] font-medium text-[#2d3562] transition-colors group-hover:text-[#0d395c] dark:text-[#a5b4fc] dark:group-hover:text-[#7cc4fa]">
              View Project
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
