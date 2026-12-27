import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import ToolsLearned from "@/components/home/ToolsLearned";
import Experience from "@/components/home/Experience";
import ContactSection from "@/components/home/ContactSection";
import ProjectShowcase from "@/components/projects/ProjectShowcase";
import { getAllProjects } from "@/lib/projects";
import { site } from "@/data/site";

export const revalidate = 60;

export const metadata = {
  title: `${site.name} — ${site.role}`,
  description: site.pitch,
};

export default async function HomePage() {
  const projects = await getAllProjects();

  return (
    <>
      <Hero />
      <About />
      <ToolsLearned />
      <ProjectShowcase projects={projects} />
      <Experience />
      <ContactSection mode="home" />
    </>
  );
}
