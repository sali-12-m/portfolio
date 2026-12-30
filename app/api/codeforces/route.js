import { NextResponse } from "next/server";
import { getCodeforcesStats } from "@/lib/codeforces";

export async function GET() {
  const stats = await getCodeforcesStats();

  if (stats.solvedCount === null && stats.rating === null) {
    return NextResponse.json(
      { error: "Could not load Codeforces stats right now.", stats },
      { status: 502 }
    );
  }

  return NextResponse.json({ stats });
}
