import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { serializePost } from "@/lib/posts";
import { requireAdminApi } from "@/lib/require-admin";
import { postSchema } from "@/lib/validators";
import { Post } from "@/models/Post";

export async function PUT(request, { params }) {
  const { error: authError } = await requireAdminApi();
  if (authError) return authError;

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid post ID." }, { status: 400 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = postSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid post data." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const existing = await Post.findById(id).lean();
    if (!existing) {
      return NextResponse.json({ error: "Post not found." }, { status: 404 });
    }

    const publishedAt = parsed.data.published
      ? existing.publishedAt || new Date()
      : existing.publishedAt || null;

    const updated = await Post.findByIdAndUpdate(
      id,
      {
        $set: {
          ...parsed.data,
          publishedAt,
        },
      },
      { new: true, runValidators: true }
    ).lean();

    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/blog/${existing.slug}`);
    revalidatePath(`/blog/${updated.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ post: serializePost(updated) });
  } catch (error) {
    if (error?.code === 11000) {
      return NextResponse.json(
        { error: "A post with that slug already exists." },
        { status: 409 }
      );
    }
    console.error("Failed to update post:", error);
    return NextResponse.json({ error: "Failed to update post." }, { status: 500 });
  }
}

export async function DELETE(_request, { params }) {
  const { error: authError } = await requireAdminApi();
  if (authError) return authError;

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid post ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await Post.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Post not found." }, { status: 404 });
    }

    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/blog/${deleted.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to delete post:", error);
    return NextResponse.json({ error: "Failed to delete post." }, { status: 500 });
  }
}
