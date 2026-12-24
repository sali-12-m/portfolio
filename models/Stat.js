import mongoose from "mongoose";

const StatSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  count: { type: Number, default: 0 },
  updatedAt: { type: Date, default: Date.now },
});

export const Stat = mongoose.models.Stat || mongoose.model("Stat", StatSchema);