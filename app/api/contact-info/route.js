import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getContactInfo } from "@/lib/contact-info";
import { connectDB } from "@/lib/mongodb";
import { requireAdminApi } from "@/lib/require-admin";
import { contactInfoSchema } from "@/lib/validators";
import { ContactInfo } from "@/models/ContactInfo";

export async function GET() {
  try {
    const contacts = await getContactInfo();
    return NextResponse.json({ contacts });
  } catch (error) {
    console.error("Failed to fetch contact info:", error);
    return NextResponse.json({ error: "Failed to load contact info." }, { status: 500 });
  }
}

export async function PUT(request) {
  const { error: authError } = await requireAdminApi();
  if (authError) return authError;

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = contactInfoSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid contact info." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    await ContactInfo.findOneAndUpdate(
      { key: "primary_contacts" },
      {
        $set: {
          email: parsed.data.email,
          phone: parsed.data.phone,
          whatsapp: parsed.data.whatsapp,
          whatsappUrl: parsed.data.whatsappUrl || "",
          telegram: parsed.data.telegram,
          telegramUrl: parsed.data.telegramUrl || "",
          github: parsed.data.github || "",
          linkedin: parsed.data.linkedin || "",
          location: parsed.data.location,
          updatedAt: new Date(),
        },
      },
      { upsert: true, new: true }
    );

    revalidatePath("/");
    revalidatePath("/contact");
    revalidatePath("/projects");
    revalidatePath("/blog");

    const contacts = await getContactInfo();
    return NextResponse.json({ contacts });
  } catch (error) {
    console.error("Failed to save contact info:", error);
    return NextResponse.json({ error: "Could not save contact info." }, { status: 500 });
  }
}
