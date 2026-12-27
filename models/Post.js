import mongoose from "mongoose";

const PostSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
  title: { type: String, required: true, trim: true },
  excerpt: { type: String, required: true, trim: true },
  content: { type: String, required: true },
  coverImage: { type: String, default: null },
  coverAlt: { type: String, default: "" },
  tags: { type: [String], default: [] },
  published: { type: Boolean, default: false },
  publishedAt: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now },
});

export const Post = mongoose.models.Post || mongoose.model("Post", PostSchema);
