import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import ToolsLearned from "@/components/home/ToolsLearned";
import Experience from "@/components/home/Experience";
import CollaboratorNotes from "@/components/home/CollaboratorNotes";
import ContactSection from "@/components/home/ContactSection";
import ProjectShowcase from "@/components/projects/ProjectShowcase";
import { getFeaturedProjects } from "@/lib/projects";
import { site } from "@/data/site";

export const revalidate = 60;

export const metadata = {
  title: `${site.brand} — ${site.role}`,
  description: site.pitch,
};

export default async function HomePage() {
  const featured = await getFeaturedProjects();

  return (
    <>
      <Hero />
      <About />

      <section
        className="mx-auto max-w-[1120px] px-6 pb-16"
        aria-label="Tools learned gallery"
      >
        <ToolsLearned />
      </section>

      <ProjectShowcase projects={featured} />

      <Experience />
      <CollaboratorNotes />
      <ContactSection />
    </>
  );
}
