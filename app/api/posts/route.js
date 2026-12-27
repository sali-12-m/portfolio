import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { getPublishedPosts, serializePost } from "@/lib/posts";
import { requireAdminApi } from "@/lib/require-admin";
import { postSchema } from "@/lib/validators";
import { Post } from "@/models/Post";

export async function GET() {
  try {
    const posts = await getPublishedPosts();
    return NextResponse.json({ posts });
  } catch (error) {
    console.error("Failed to fetch posts:", error);
    return NextResponse.json({ error: "Failed to load posts." }, { status: 500 });
  }
}

export async function POST(request) {
  const { error: authError } = await requireAdminApi();
  if (authError) return authError;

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
    const created = await Post.create({
      ...parsed.data,
      publishedAt: parsed.data.published ? new Date() : null,
    });

    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/blog/${created.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ post: serializePost(created) }, { status: 201 });
  } catch (error) {
    if (error?.code === 11000) {
      return NextResponse.json(
        { error: "A post with that slug already exists." },
        { status: 409 }
      );
    }
    console.error("Failed to create post:", error);
    return NextResponse.json({ error: "Failed to create post." }, { status: 500 });
  }
}
