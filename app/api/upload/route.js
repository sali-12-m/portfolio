import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/require-admin";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const MAX_BYTES = 5 * 1024 * 1024;

function parseCloudinaryUrl(rawUrl) {
  const parsed = new URL(rawUrl);
  if (parsed.protocol !== "cloudinary:") {
    throw new Error("CLOUDINARY_URL must start with cloudinary://");
  }
  const apiKey = decodeURIComponent(parsed.username);
  const apiSecret = decodeURIComponent(parsed.password);
  const cloudName = parsed.hostname;
  if (!apiKey || !apiSecret || !cloudName) {
    throw new Error("CLOUDINARY_URL is incomplete");
  }
  return { apiKey, apiSecret, cloudName };
}

export async function POST(request) {
  const { error: authError } = await requireAdminApi();
  if (authError) return authError;

  const rawUrl = process.env.CLOUDINARY_URL?.trim();
  if (!rawUrl) {
    return NextResponse.json(
      { error: "CLOUDINARY_URL is not configured." },
      { status: 503 }
    );
  }

  let creds;
  try {
    creds = parseCloudinaryUrl(rawUrl);
  } catch (error) {
    console.error("Invalid CLOUDINARY_URL:", error);
    return NextResponse.json(
      { error: "Image storage configuration is invalid." },
      { status: 500 }
    );
  }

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
    if (!response.ok || !data?.secure_url) {
      console.error("Cloudinary upload failed:", data);
      return NextResponse.json({ error: "Image upload failed." }, { status: 502 });
    }

    return NextResponse.json({ url: data.secure_url }, { status: 201 });
  } catch (error) {
    console.error("Upload request error:", error);
    return NextResponse.json({ error: "Image upload failed." }, { status: 500 });
  }
}