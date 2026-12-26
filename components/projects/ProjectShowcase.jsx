"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import ProjectCard from "./ProjectCard";

export default function ProjectShowcase({ projects }) {
  const [activeDot, setActiveDot] = useState(0);

  return (
    <section
      id="projects"
      className="mx-auto max-w-[1120px] border-t border-[#d5dceb] px-6 py-20 dark:border-[#1d2742]"
      aria-labelledby="featured-heading"
    >
      <motion.div
        initial={{ opacity: 0.9, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mb-12 flex flex-col items-center text-center"
      >
        <span className="font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-[#2d3562] dark:text-[#a5b4fc]">
          Featured Projects
        </span>
        <h2
          id="featured-heading"
          className="mt-2 text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#14192b] dark:text-[#eef2ff] md:text-[38px]"
        >
          Some of My Recent Work
        </h2>
        <span
          className="mt-4 h-[2px] w-14 rounded-full bg-gradient-to-r from-[#0d395c] via-[#2d3562] to-[#572153] dark:from-[#7cc4fa] dark:via-[#a5b4fc] dark:to-[#e0a3d8]"
          aria-hidden="true"
        />
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={index}
            preload={index === 0}
          />
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center gap-6">
        <div className="flex items-center gap-2" role="tablist" aria-label="Featured projects indicators">
          {projects.map((project, index) => (
            <button
              key={project.slug}
              type="button"
              role="tab"
              aria-selected={activeDot === index}
              aria-label={`Highlight project ${index + 1}`}
              onClick={() => setActiveDot(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeDot === index
                  ? "w-6 bg-[#2d3562] dark:bg-[#a5b4fc]"
                  : "w-2 bg-[#d5dceb] hover:bg-[#4a5470] dark:bg-[#1d2742] dark:hover:bg-[#96a3c2]"
              }`}
            />
          ))}
        </div>

        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#2d3562] transition-colors hover:text-[#0d395c] dark:text-[#a5b4fc] dark:hover:text-[#7cc4fa]"
        >
          View all projects
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
