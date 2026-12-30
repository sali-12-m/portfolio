import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { sendContactEmail } from "@/lib/email";
import { getContactRateLimit } from "@/lib/rate-limit";
import { contactSchema } from "@/lib/validators";
import { Message } from "@/models/Message";

export async function POST(request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "anonymous";

  try {
    const { success, limit, remaining, reset } = await getContactRateLimit().limit(ip);

    if (!success) {
      const retryAfter = Math.max(1, Math.ceil((reset - Date.now()) / 1000));
      return NextResponse.json(
        { error: "Too many messages sent. Please try again later." },
        {
          status: 429,
          headers: {
            "X-RateLimit-Limit": String(limit),
            "X-RateLimit-Remaining": String(remaining),
            "Retry-After": String(retryAfter),
          },
        }
      );
    }
  } catch (error) {
    console.error("Rate limit check failed:", error);
    return NextResponse.json(
      { error: "Service temporarily unavailable. Please try again." },
      { status: 503 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || "Invalid form data.";
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  const { name, email, subject, message, website } = parsed.data;

  if (website && website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  try {
    await connectDB();
    const created = await Message.create({ name, email, subject, message });
    await sendContactEmail({ name, email, subject, message });

    return NextResponse.json({ ok: true, id: String(created._id) }, { status: 201 });
  } catch (error) {
    console.error("Contact submission failed:", error);
    return NextResponse.json(
      { error: "Could not deliver your message right now. Please try emailing directly." },
      { status: 500 }
    );
  }
}