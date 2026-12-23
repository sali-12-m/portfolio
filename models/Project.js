import mongoose from "mongoose";

const ScreenshotSchema = new mongoose.Schema(
  {
    src: { type: String, required: true, trim: true },
    alt: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const ProjectSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
  title: { type: String, required: true, trim: true },
  summary: { type: String, required: true, trim: true },
  category: { type: String, enum: ["Web", "Mobile", "Design"], default: "Web" },
  techStack: { type: [String], default: [] },
  coverImage: { type: String, default: null },
  coverAlt: { type: String, default: "" },
  accent: { type: String, default: "from-teal-700 via-teal-800 to-slate-900" },
  screenshots: { type: [ScreenshotSchema], default: [] },
  problem: { type: String, default: "" },
  role: { type: String, default: "" },
  process: { type: String, default: "" },
  result: { type: String, default: "" },
  learned: { type: String, default: "" },
  liveUrl: { type: String, default: null },
  repoUrl: { type: String, default: null },
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

export const Project =
  mongoose.models.Project || mongoose.model("Project", ProjectSchema);