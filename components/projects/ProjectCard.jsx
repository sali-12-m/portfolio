import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProjectCover from "./ProjectCover";

export default function ProjectCard({ project, preload = false }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all hover:border-slate-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700">
      <Link
        href={`/projects/${project.slug}`}
        className="flex h-full flex-col focus-visible:outline-offset-[-2px]"
      >
        <ProjectCover
          src={project.coverImage}
          alt={project.coverAlt}
          title={project.title}
          category={project.category}
          accent={project.accent}
          preload={preload}
        />

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-brand dark:text-slate-100 dark:group-hover:text-teal-400">
              {project.title}
            </h3>
            <ArrowUpRight
              className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand dark:group-hover:text-teal-400"
              aria-hidden="true"
            />
          </div>

          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {project.summary}
          </p>

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
            {project.techStack.slice(0, 4).map((tech) => (
              <li
                key={tech}
                className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                {tech}
              </li>
            ))}
            {project.techStack.length > 4 && (
              <li className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                +{project.techStack.length - 4}
              </li>
            )}
          </ul>
        </div>
      </Link>
    </article>
  );
}