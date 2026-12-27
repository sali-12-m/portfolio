import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { requireAdminApi } from "@/lib/require-admin";
import { ProfilePhoto } from "@/models/ProfilePhoto";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const MAX_BYTES = 5 * 1024 * 1024;

export async function GET() {
  try {
    await connectDB();
    const doc = await ProfilePhoto.findOne({ key: "owner_avatar" }).lean();
    if (!doc?.data) {
      return NextResponse.json({ error: "No profile photo set." }, { status: 404 });
    }

    const bytes = Buffer.isBuffer(doc.data)
      ? doc.data
      : Buffer.from(doc.data.buffer || doc.data);

    return new NextResponse(bytes, {
      status: 200,
      headers: {
        "Content-Type": doc.contentType || "image/jpeg",
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Failed to load profile photo:", error);
    return NextResponse.json({ error: "Could not load profile photo." }, { status: 500 });
  }
}

export async function POST(request) {
  const { error: authError } = await requireAdminApi();
  if (authError) return authError;

  let formData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Expected multipart form data." }, { status: 400 });
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No image file provided." }, { status: 400 });
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json(
      { error: "Allowed formats: JPG, PNG, WebP, or AVIF." },
      { status: 400 }
    );
  }

  if (file.size === 0 || file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "Image must be between 1 byte and 5 MB." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const buffer = Buffer.from(await file.arrayBuffer());
    const now = new Date();

    const saved = await ProfilePhoto.findOneAndUpdate(
      { key: "owner_avatar" },
      {
        $set: {
          filename: file.name || "avatar",
          contentType: file.type,
          size: file.size,
          data: buffer,
          updatedAt: now,
        },
      },
      { upsert: true, new: true }
    )
      .select("filename size updatedAt")
      .lean();

    revalidatePath("/");

    const version = saved.updatedAt ? new Date(saved.updatedAt).getTime() : Date.now();
    return NextResponse.json(
      {
        avatar: {
          filename: saved.filename,
          size: saved.size,
          updatedAt: saved.updatedAt ? new Date(saved.updatedAt).toISOString() : null,
          url: `/api/avatar?v=${version}`,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to upload profile photo:", error);
    return NextResponse.json({ error: "Could not upload profile photo." }, { status: 500 });
  }
}

export async function DELETE() {
  const { error: authError } = await requireAdminApi();
  if (authError) return authError;

  try {
    await connectDB();
    await ProfilePhoto.deleteOne({ key: "owner_avatar" });
    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to remove profile photo:", error);
    return NextResponse.json({ error: "Could not remove profile photo." }, { status: 500 });
  }
}
