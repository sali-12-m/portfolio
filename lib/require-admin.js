import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";

export async function getAdminSession() {
  const adminEmail = process.env.ADMIN_EMAIL?.trim()
    .replace(/^["']|["']$/g, "")
    .toLowerCase();
  if (!adminEmail) return null;

  const session = await getAuth().api.getSession({
    headers: await headers(),
  });

  if (!session?.user?.email) return null;
  if (session.user.email.toLowerCase() !== adminEmail) return null;

  return session;
}

export async function requireAdminApi() {
  try {
    const session = await getAdminSession();
    if (!session) {
      return {
        error: NextResponse.json({ error: "Unauthorized." }, { status: 401 }),
        session: null,
      };
    }
    return { error: null, session };
  } catch (err) {
    console.error("Auth check failed:", err);
    return {
      error: NextResponse.json(
        { error: "Authentication service unavailable." },
        { status: 503 }
      ),
      session: null,
    };
  }
}