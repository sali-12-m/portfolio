import mongoose from "mongoose";

const ProfilePhotoSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true, default: "owner_avatar" },
  filename: { type: String, required: true, trim: true },
  contentType: { type: String, required: true },
  size: { type: Number, required: true },
  data: { type: Buffer, required: true },
  updatedAt: { type: Date, default: Date.now },
});

export const ProfilePhoto =
  mongoose.models.ProfilePhoto || mongoose.model("ProfilePhoto", ProfilePhotoSchema);
