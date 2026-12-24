import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Stat } from "@/models/Stat";

export async function GET(request) {
  try {
    await connectDB();
    await Stat.updateOne(
      { key: "cv_downloads" },
      { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
      { upsert: true }
    );
  } catch (error) {
    console.error("CV counter update failed:", error);
  }

  return NextResponse.redirect(new URL("/cv.pdf", request.url), 302);
}