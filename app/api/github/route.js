import { NextResponse } from "next/server";
import { getLatestRepos } from "@/lib/github";

export async function GET() {
  try {
    const repos = await getLatestRepos(6);
    return NextResponse.json({ repos });
  } catch (error) {
    console.error("GitHub route error:", error);
    return NextResponse.json(
      { error: "Could not load GitHub repositories." },
      { status: 502 }
    );
  }
}
