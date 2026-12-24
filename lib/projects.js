import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import { Project } from "@/models/Project";

export function serializeProject(doc) {
  return {
    id: String(doc._id),
    slug: doc.slug,
    title: doc.title,
    summary: doc.summary,
    category: doc.category,
    techStack: Array.isArray(doc.techStack) ? doc.techStack : [],
    coverImage: doc.coverImage ?? null,
    coverAlt: doc.coverAlt || `${doc.title} preview`,
    accent: doc.accent || "from-teal-700 via-teal-800 to-slate-900",
    screenshots: Array.isArray(doc.screenshots)
      ? doc.screenshots.map(({ src, alt }) => ({ src, alt }))
      : [],
    problem: doc.problem || "",
    role: doc.role || "",
    process: doc.process || "",
    result: doc.result || "",
    learned: doc.learned || "",
    liveUrl: doc.liveUrl ?? null,
    repoUrl: doc.repoUrl ?? null,
    featured: Boolean(doc.featured),
    order: doc.order ?? 0,
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : null,
  };
}

export async function getAllProjects() {
  await connectDB();
  const docs = await Project.find({}).sort({ order: 1, createdAt: -1 }).lean();
  return docs.map(serializeProject);
}

export async function getFeaturedProjects() {
  await connectDB();
  const docs = await Project.find({ featured: true })
    .sort({ order: 1, createdAt: -1 })
    .lean();
  return docs.map(serializeProject);
}

export async function getProjectBySlug(slug) {
  await connectDB();
  const doc = await Project.findOne({ slug }).lean();
  return doc ? serializeProject(doc) : null;
}

export async function getProjectById(id) {
  if (!mongoose.isValidObjectId(id)) return null;
  await connectDB();
  const doc = await Project.findById(id).lean();
  return doc ? serializeProject(doc) : null;
}