import mongoose from "mongoose";

const CvSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true, default: "primary_cv" },
  filename: { type: String, required: true, trim: true },
  contentType: { type: String, required: true, default: "application/pdf" },
  size: { type: Number, required: true },
  data: { type: Buffer, required: true },
  updatedAt: { type: Date, default: Date.now },
});

export const Cv = mongoose.models.Cv || mongoose.model("Cv", CvSchema);
