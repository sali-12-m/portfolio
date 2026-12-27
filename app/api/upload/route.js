import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { requireAdminApi } from "@/lib/require-admin";
import { Media } from "@/models/Media";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const MAX_BYTES = 5 * 1024 * 1024;

function parseCloudinaryUrl(rawUrl) {
  if (!rawUrl || rawUrl.includes("<") || rawUrl.includes(">")) {
    return null;
  }
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "cloudinary:") return null;
    const apiKey = decodeURIComponent(parsed.username);
    const apiSecret = decodeURIComponent(parsed.password);
    const cloudName = parsed.hostname;
    if (!apiKey || !apiSecret || !cloudName) return null;
    return { apiKey, apiSecret, cloudName };
  } catch {
    return null;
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

  const creds = parseCloudinaryUrl(process.env.CLOUDINARY_URL?.trim());

  if (creds) {
    const timestamp = String(Math.floor(Date.now() / 1000));
    const folder = "portfolio";
    const signature = crypto
      .createHash("sha1")
      .update(`folder=${folder}&timestamp=${timestamp}${creds.apiSecret}`)
      .digest("hex");

    const payload = new FormData();
    payload.append("file", file);
    payload.append("api_key", creds.apiKey);
    payload.append("timestamp", timestamp);
    payload.append("folder", folder);
    payload.append("signature", signature);

    try {
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${encodeURIComponent(creds.cloudName)}/image/upload`,
        { method: "POST", body: payload }
      );

      const data = await response.json();
      if (response.ok && data?.secure_url) {
        return NextResponse.json({ url: data.secure_url }, { status: 201 });
      }
      console.error("Cloudinary upload failed, falling back to MongoDB:", data);
    } catch (error) {
      console.error("Cloudinary request failed, falling back to MongoDB:", error);
    }
  }

  try {
    await connectDB();
    const buffer = Buffer.from(await file.arrayBuffer());
    const created = await Media.create({
      filename: file.name || "project-cover",
      contentType: file.type,
      size: file.size,
      data: buffer,
    });

    return NextResponse.json({ url: `/api/media/${created._id}` }, { status: 201 });
  } catch (error) {
    console.error("MongoDB image upload failed:", error);
    return NextResponse.json({ error: "Image upload failed." }, { status: 500 });
  }
}
