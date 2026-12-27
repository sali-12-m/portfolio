import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Media } from "@/models/Media";

export async function GET(_request, { params }) {
  const { id } = await params;

  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid media ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const doc = await Media.findById(id).lean();
    if (!doc?.data) {
      return NextResponse.json({ error: "Image not found." }, { status: 404 });
    }

    const bytes = Buffer.isBuffer(doc.data)
      ? doc.data
      : Buffer.from(doc.data.buffer || doc.data);

    return new NextResponse(bytes, {
      status: 200,
      headers: {
        "Content-Type": doc.contentType || "image/png",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error) {
    console.error("Failed to serve media:", error);
    return NextResponse.json({ error: "Could not load image." }, { status: 500 });
  }
}
