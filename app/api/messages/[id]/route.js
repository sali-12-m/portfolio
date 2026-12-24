import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { requireAdminApi } from "@/lib/require-admin";
import { messagePatchSchema } from "@/lib/validators";
import { Message } from "@/models/Message";

export async function PATCH(request, { params }) {
  const { error: authError } = await requireAdminApi();
  if (authError) return authError;

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid message ID." }, { status: 400 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = messagePatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid update payload." }, { status: 400 });
  }

  try {
    await connectDB();
    const updated = await Message.findByIdAndUpdate(
      id,
      { $set: { read: parsed.data.read } },
      { new: true }
    ).lean();

    if (!updated) {
      return NextResponse.json({ error: "Message not found." }, { status: 404 });
    }

    return NextResponse.json({ id: String(updated._id), read: Boolean(updated.read) });
  } catch (error) {
    console.error("Failed to update message:", error);
    return NextResponse.json({ error: "Failed to update message." }, { status: 500 });
  }
}

export async function DELETE(_request, { params }) {
  const { error: authError } = await requireAdminApi();
  if (authError) return authError;

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid message ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await Message.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Message not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to delete message:", error);
    return NextResponse.json({ error: "Failed to delete message." }, { status: 500 });
  }
}