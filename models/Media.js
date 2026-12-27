import mongoose from "mongoose";

const MediaSchema = new mongoose.Schema({
  filename: { type: String, required: true, trim: true },
  contentType: { type: String, required: true },
  size: { type: Number, required: true },
  data: { type: Buffer, required: true },
  createdAt: { type: Date, default: Date.now },
});

export const Media =
  mongoose.models.Media || mongoose.model("Media", MediaSchema);
