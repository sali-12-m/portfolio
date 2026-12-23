import ProjectCard from "@/components/projects/ProjectCard";
import { getAllProjects } from "@/data/projects";

export const metadata = {
  title: "Projects",
  description: "Full-stack web applications, responsive refactors, and backend engineering projects.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Projects
      </h1>
      <p className="mt-3 max-w-2xl text-base text-slate-600">
        Each case study documents the problem, my role, engineering process, stack, result, and takeaways.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} preload={index < 2} />
        ))}
      </div>
    </section>
  );
}