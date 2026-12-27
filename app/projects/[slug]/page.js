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
    { num: "01", heading: "The problem", body: project.problem },
    { num: "02", heading: "Role & scope", body: project.role },
    { num: "03", heading: "Process & engineering", body: project.process },
    { num: "04", heading: "Result", body: project.result },
    { num: "05", heading: "What was learned", body: project.learned },
  ].filter((sec) => Boolean(sec.body && sec.body.trim()));

  return (
    <article className="mx-auto max-w-[1120px] px-5 py-10 sm:px-8 sm:py-14">
      <Link
        href="/projects"
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-[#0B0D12] dark:text-zinc-400 dark:hover:text-[#F4F5F7]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to projects</span>
      </Link>

      <header>
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
          <span>{project.category}</span>
          <span aria-hidden="true">&middot;</span>
          <span className="font-mono">Case Study</span>
        </div>

        <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#0B0D12] dark:text-[#F4F5F7] sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          {project.summary}
        </p>

        {(project.liveUrl || project.repoUrl) && (
          <div className="mt-7 flex flex-wrap items-center gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#2D3562] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#572153] dark:hover:bg-[#36407A]"
              >
                <span>Live demo</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-[#0B0D12] transition-colors hover:border-[#0B0D12] dark:border-zinc-700 dark:text-[#F4F5F7] dark:hover:border-[#F4F5F7]"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>Source code</span>
              </a>
            )}
          </div>
        )}
      </header>

      <div className="mt-10 grid grid-cols-1 gap-6 border-y border-zinc-200 py-6 text-sm dark:border-zinc-800 md:grid-cols-4">
        <div>
          <div className="mb-1 text-xs text-zinc-500 dark:text-zinc-400">Category</div>
          <div className="font-medium text-[#0B0D12] dark:text-[#F4F5F7]">{project.category}</div>
        </div>
        <div className="md:col-span-3">
          <div className="mb-1 text-xs text-zinc-500 dark:text-zinc-400">Tech stack</div>
          <div className="font-medium text-[#0B0D12] dark:text-[#F4F5F7]">
            {project.techStack.join(" · ")}
          </div>
        </div>
      </div>

      <div className="mt-10 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#0E1015]">
        <div className="h-[280px] sm:h-[380px]">
          <ProjectCover
            src={project.coverImage}
            alt={project.coverAlt}
            title={project.title}
            category={project.category}
            slug={project.slug}
            accent={project.accent}
            preload
            className="h-full w-full"
          />
        </div>
      </div>

      <div className="mt-14 max-w-[72ch] space-y-12">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="mb-3 font-display text-2xl font-bold text-[#0B0D12] dark:text-[#F4F5F7]">
              <span className="mr-2 font-mono text-sm text-[#572153] dark:text-[#E0A3D8]">
                {section.num}.
              </span>
              {section.heading}
            </h2>
            <p className="text-[15px] leading-[1.72] text-zinc-600 dark:text-zinc-400">
              {section.body}
            </p>
          </section>
        ))}
      </div>

      {project.screenshots.length > 0 && (
        <section className="mt-14 border-t border-zinc-200 pt-10 dark:border-zinc-800" aria-labelledby="screenshots-heading">
          <h2
            id="screenshots-heading"
            className="mb-6 font-display text-2xl font-bold text-[#0B0D12] dark:text-[#F4F5F7]"
          >
            Screenshots
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {project.screenshots.map((shot) => (
              <div
                key={shot.src}
                className="h-[240px] overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800"
              >
                <ProjectCover
                  src={shot.src}
                  alt={shot.alt}
                  title={project.title}
                  category={project.category}
                  accent={project.accent}
                  className="h-full w-full"
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
