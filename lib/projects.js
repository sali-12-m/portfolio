import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import { Project } from "@/models/Project";
import {
  getAllProjects as getStaticProjects,
  getFeaturedProjects as getStaticFeaturedProjects,
  getProjectBySlug as getStaticProjectBySlug,
} from "@/data/projects";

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

export async function getAdminProjects() {
  await connectDB();
  const docs = await Project.find({}).sort({ order: 1, createdAt: -1 }).lean();
  return docs.map(serializeProject);
}

export async function getAllProjects() {
  try {
    await connectDB();
    const docs = await Project.find({}).sort({ order: 1, createdAt: -1 }).lean();
    if (docs.length > 0) {
      return docs.map(serializeProject);
    }
  } catch (err) {
    console.error("Falling back to local projects:", err);
  }
  return getStaticProjects();
}

export async function getFeaturedProjects() {
  try {
    await connectDB();
    const docs = await Project.find({ featured: true })
      .sort({ order: 1, createdAt: -1 })
      .lean();
    if (docs.length > 0) {
      return docs.map(serializeProject);
    }
  } catch (err) {
    console.error("Falling back to local featured projects:", err);
  }
  return getStaticFeaturedProjects();
}

export async function getProjectBySlug(slug) {
  try {
    await connectDB();
    const doc = await Project.findOne({ slug }).lean();
    if (doc) {
      return serializeProject(doc);
    }
  } catch (err) {
    console.error("Falling back to local project lookup:", err);
  }
  return getStaticProjectBySlug(slug);
}

export async function getProjectById(id) {
  if (!mongoose.isValidObjectId(id)) return null;
  await connectDB();
  const doc = await Project.findById(id).lean();
  return doc ? serializeProject(doc) : null;
}
