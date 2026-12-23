import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Experience from "@/components/home/Experience";
import ProjectCard from "@/components/projects/ProjectCard";
import { getFeaturedProjects } from "@/lib/projects";
import { site } from "@/data/site";

export const revalidate = 60;

export const metadata = {
  title: `${site.name} — ${site.role}`,
  description: site.pitch,
};

export default async function HomePage() {
  const featured = await getFeaturedProjects();

  return (
    <>
      <Hero />
      <About />

      <section
        className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        aria-labelledby="featured-heading"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="featured-heading"
              className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl"
            >
              Featured Projects
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 sm:text-base">
              Selected builds showing frontend polish, database work, and backend APIs.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-hover dark:text-teal-400 dark:hover:text-teal-300"
          >
            All projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => (
            <ProjectCard key={project.slug} project={project} preload={index === 0} />
          ))}
        </div>
      </section>

      <Experience />
    </>
  );
}