import mongoose from "mongoose";

const ContactInfoSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true, default: "primary_contacts" },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  phone: { type: String, default: "", trim: true, maxlength: 40 },
  whatsapp: { type: String, default: "", trim: true, maxlength: 40 },
  whatsappUrl: { type: String, default: "", trim: true, maxlength: 300 },
  telegram: { type: String, default: "", trim: true, maxlength: 60 },
  telegramUrl: { type: String, default: "", trim: true, maxlength: 300 },
  github: { type: String, default: "", trim: true, maxlength: 300 },
  linkedin: { type: String, default: "", trim: true, maxlength: 300 },
  location: { type: String, default: "", trim: true, maxlength: 120 },
  updatedAt: { type: Date, default: Date.now },
});

export const ContactInfo =
  mongoose.models.ContactInfo || mongoose.model("ContactInfo", ContactInfoSchema);
