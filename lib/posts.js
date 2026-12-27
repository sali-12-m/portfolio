import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import { Post } from "@/models/Post";

export function serializePost(doc) {
  return {
    id: String(doc._id),
    slug: doc.slug,
    title: doc.title,
    excerpt: doc.excerpt,
    content: doc.content,
    tags: Array.isArray(doc.tags) ? doc.tags : [],
    published: Boolean(doc.published),
    publishedAt: doc.publishedAt ? new Date(doc.publishedAt).toISOString() : null,
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : null,
  };
}

export async function getPublishedPosts() {
  await connectDB();
  const docs = await Post.find({ published: true })
    .sort({ publishedAt: -1, createdAt: -1 })
    .lean();
  return docs.map(serializePost);
}

export async function getPostBySlug(slug) {
  await connectDB();
  const doc = await Post.findOne({ slug, published: true }).lean();
  return doc ? serializePost(doc) : null;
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
