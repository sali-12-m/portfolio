import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import { Post } from "@/models/Post";

export function estimateReadingTime(content = "") {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

export function serializePost(doc) {
  return {
    id: String(doc._id),
    slug: doc.slug,
    title: doc.title,
    excerpt: doc.excerpt,
    content: doc.content,
    coverImage: doc.coverImage ?? null,
    coverAlt: doc.coverAlt || `${doc.title} cover`,
    readingTime: estimateReadingTime(doc.content),
    tags: Array.isArray(doc.tags) ? doc.tags : [],
    published: Boolean(doc.published),
    publishedAt: doc.publishedAt ? new Date(doc.publishedAt).toISOString() : null,
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : null,
  };
}

export async function getPublishedPosts() {
  try {
    await connectDB();
    const docs = await Post.find({ published: true })
      .sort({ publishedAt: -1, createdAt: -1 })
      .lean();
    return docs.map(serializePost);
  } catch (err) {
    console.error("Failed to fetch published posts:", err);
    return [];
  }
}

export async function getPostBySlug(slug) {
  try {
    await connectDB();
    const doc = await Post.findOne({ slug, published: true }).lean();
    return doc ? serializePost(doc) : null;
  } catch (err) {
    console.error("Failed to fetch post by slug:", err);
    return null;
  }
}

export async function getAllPostsAdmin() {
  await connectDB();
  const docs = await Post.find({}).sort({ createdAt: -1 }).lean();
  return docs.map(serializePost);
}

export async function getPostById(id) {
  if (!mongoose.isValidObjectId(id)) return null;
  await connectDB();
  const doc = await Post.findById(id).lean();
  return doc ? serializePost(doc) : null;
}
