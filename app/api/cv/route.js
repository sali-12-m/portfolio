import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { requireAdminApi } from "@/lib/require-admin";
import { Cv } from "@/models/Cv";
import { Stat } from "@/models/Stat";

const MAX_CV_BYTES = 8 * 1024 * 1024; // 8 MB

export async function GET(request) {
  try {
    await connectDB();
    await Stat.updateOne(
      { key: "cv_downloads" },
      { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
      { upsert: true }
    );

    const customCv = await Cv.findOne({ key: "primary_cv" }).lean();
    if (customCv?.data) {
      const bytes = Buffer.isBuffer(customCv.data)
        ? customCv.data
        : Buffer.from(customCv.data.buffer || customCv.data);
      const safeName = (customCv.filename || "Salim_Mohammed_CV.pdf").replace(/["\r\n]/g, "");

      return new NextResponse(bytes, {
        status: 200,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `inline; filename="${safeName}"`,
          "Cache-Control": "no-store",
        },
      });
    }
  } catch (error) {
    console.error("CV route failed:", error);
  }

  return NextResponse.redirect(new URL("/cv.pdf", request.url), 302);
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
    return NextResponse.json({ error: "No PDF file provided." }, { status: 400 });
  }

  const isPdf =
    file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  if (!isPdf) {
    return NextResponse.json({ error: "Only PDF files are allowed." }, { status: 400 });
  }

  if (file.size === 0 || file.size > MAX_CV_BYTES) {
    return NextResponse.json(
      { error: "PDF must be between 1 byte and 8 MB." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const buffer = Buffer.from(await file.arrayBuffer());
    const now = new Date();

    const saved = await Cv.findOneAndUpdate(
      { key: "primary_cv" },
      {
        $set: {
          filename: file.name || "cv.pdf",
          contentType: "application/pdf",
          size: file.size,
          data: buffer,
          updatedAt: now,
        },
      },
      { upsert: true, new: true }
    )
      .select("filename size updatedAt")
      .lean();

    return NextResponse.json(
      {
        cv: {
          filename: saved.filename,
          size: saved.size,
          updatedAt: saved.updatedAt ? new Date(saved.updatedAt).toISOString() : null,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to save CV:", error);
    return NextResponse.json({ error: "Could not upload CV right now." }, { status: 500 });
  }
}
