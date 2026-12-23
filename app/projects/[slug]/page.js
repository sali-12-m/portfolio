import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Code2, ExternalLink } from "lucide-react";
import ProjectCover from "@/components/projects/ProjectCover";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";

export const revalidate = 60;

export async function generateStaticParams() {
  try {
    const projects = await getAllProjects();
    return projects.map((project) => ({ slug: project.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const sections = [
    { heading: "Problem", body: project.problem },
    { heading: "Role", body: project.role },
    { heading: "Process", body: project.process },
    { heading: "Result", body: project.result },
    { heading: "What Was Learned", body: project.learned },
  ];

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-brand dark:text-slate-400 dark:hover:text-teal-400"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to projects
      </Link>

      <header className="mt-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand dark:text-teal-400">
          {project.category}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          {project.summary}
        </p>

        {(project.liveUrl || project.repoUrl) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Live demo
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                Source code
              </a>
            )}
          </div>
        )}
      </header>

      <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 shadow-xs dark:border-slate-800">
        <ProjectCover
          src={project.coverImage}
          alt={project.coverAlt}
          title={project.title}
          category={project.category}
          accent={project.accent}
          preload
        />
      </div>

      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
          Tech Stack
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-full bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-200"
            >
              {tech}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10 space-y-8">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              {section.heading}
            </h2>
            <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {section.body}
            </p>
          </section>
        ))}
      </div>

      {project.screenshots.length > 0 && (
        <section className="mt-10" aria-labelledby="screenshots-heading">
          <h2
            id="screenshots-heading"
            className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100"
          >
            Screenshots
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {project.screenshots.map((shot) => (
              <div
                key={shot.src}
                className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800"
              >
                <ProjectCover
                  src={shot.src}
                  alt={shot.alt}
                  title={project.title}
                  category={project.category}
                  accent={project.accent}
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}