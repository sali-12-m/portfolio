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
    <section className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16">
      <p className="mb-3 text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
        All projects
      </p>
      <h1 className="font-display text-3xl font-bold tracking-tight text-[#0B0D12] dark:text-[#F4F5F7] sm:text-4xl">
        Explore the complete archive.
      </h1>
      <p className="mt-3 max-w-xl text-[15px] text-zinc-600 dark:text-zinc-400">
        Each case study documents the problem, my role, engineering process, stack, result, and takeaways.
      </p>

      <ProjectFilter projects={projects} />
    </section>
  );
}
