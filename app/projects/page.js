import ProjectFilter from "@/components/projects/ProjectFilter";
import { getAllProjects } from "@/lib/projects";

export const revalidate = 60;

export const metadata = {
  title: "Projects",
  description: "Full-stack web applications, responsive refactors, and backend engineering projects.",
};

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
        Projects
      </h1>
      <p className="mt-3 max-w-2xl text-base text-slate-600 dark:text-slate-400">
        Each case study documents the problem, my role, engineering process, stack, result, and takeaways.
      </p>

      <ProjectFilter projects={projects} />
    </section>
  );
}