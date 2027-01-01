import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import ToolsLearned from "@/components/home/ToolsLearned";
import Experience from "@/components/home/Experience";
import BlogShowcase from "@/components/blog/BlogShowcase";
import ContactSection from "@/components/home/ContactSection";
import ProjectShowcase from "@/components/projects/ProjectShowcase";
import { connectDB } from "@/lib/mongodb";
import { getCodeforcesStats } from "@/lib/codeforces";
import { getContactInfo } from "@/lib/contact-info";
import { getPublishedPosts } from "@/lib/posts";
import { getAllProjects } from "@/lib/projects";
import { ProfilePhoto } from "@/models/ProfilePhoto";
import { site } from "@/data/site";

export const revalidate = 60;

export const metadata = {
  title: `${site.name} — ${site.role}`,
  description: site.pitch,
};

async function getAvatarUrl() {
  try {
    await connectDB();
    const doc = await ProfilePhoto.findOne({ key: "owner_avatar" })
      .select("updatedAt")
      .lean();
    if (!doc) return null;
    const version = doc.updatedAt ? new Date(doc.updatedAt).getTime() : 1;
    return `/api/avatar?v=${version}`;
  } catch {
    return null;
  }
}

export default async function HomePage() {
  const [projects, posts, avatarUrl, contacts, codeforces] = await Promise.all([
    getAllProjects(),
    getPublishedPosts(),
    getAvatarUrl(),
    getContactInfo(),
    getCodeforcesStats(),
  ]);

  return (
    <>
      <Hero avatarUrl={avatarUrl} codeforces={codeforces} contacts={contacts} />
      <About codeforces={codeforces} />
      <ToolsLearned />
      <ProjectShowcase projects={projects} />
      <Experience />
      <BlogShowcase posts={posts} />
      <ContactSection mode="home" contacts={contacts} />
    </>
  );
}
