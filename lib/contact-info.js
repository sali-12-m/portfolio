import { connectDB } from "@/lib/mongodb";
import { ContactInfo } from "@/models/ContactInfo";
import { site } from "@/data/site";

function deriveWhatsappUrl(whatsapp, explicitUrl) {
  if (explicitUrl && explicitUrl.trim()) return explicitUrl.trim();
  const digits = (whatsapp || "").replace(/[^\d+]/g, "");
  if (!digits) return "";
  if (digits.startsWith("+")) return `https://wa.me/${digits.slice(1)}`;
  if (digits.startsWith("0") && digits.length === 10) {
    return `https://wa.me/251${digits.slice(1)}`;
  }
  return `https://wa.me/${digits}`;
}

function derivePhoneHref(phone) {
  const clean = (phone || "").replace(/[^\d+]/g, "");
  return clean ? `tel:${clean}` : "";
}

export async function getContactInfo() {
  const fallback = {
    email: site.email,
    phone: site.phone || "",
    phoneHref: site.phoneHref || derivePhoneHref(site.phone),
    whatsappDisplay: site.whatsappDisplay || "",
    whatsappUrl: site.whatsappUrl || "",
    github: site.github || "",
    linkedin: site.linkedin || "",
    location: site.location || "",
  };

  try {
    await connectDB();
    const doc = await ContactInfo.findOne({ key: "primary_contacts" }).lean();
    if (!doc) return fallback;

    const phone = doc.phone ?? "";
    const whatsapp = doc.whatsapp ?? "";

    return {
      email: doc.email || fallback.email,
      phone,
      phoneHref: derivePhoneHref(phone),
      whatsappDisplay: whatsapp,
      whatsappUrl: deriveWhatsappUrl(whatsapp, doc.whatsappUrl),
      github: doc.github || "",
      linkedin: doc.linkedin || "",
      location: doc.location || "",
    };
  } catch (err) {
    console.error("Falling back to static contact info:", err);
    return fallback;
  }
}
