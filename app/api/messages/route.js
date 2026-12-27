import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { requireAdminApi } from "@/lib/require-admin";
import { Message } from "@/models/Message";

export async function GET() {
  const { error: authError } = await requireAdminApi();
  if (authError) return authError;

  try {
    await connectDB();
    const docs = await Message.find({}).sort({ createdAt: -1 }).lean();
    const messages = docs.map((doc) => ({
      id: String(doc._id),
      name: doc.name,
      email: doc.email,
      subject: doc.subject || "Portfolio inquiry",
      message: doc.message,
      read: Boolean(doc.read),
      createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : null,
    }));
    return NextResponse.json({ messages });
  } catch (error) {
    console.error("Failed to load messages:", error);
    return NextResponse.json({ error: "Failed to load messages." }, { status: 500 });
  }
}