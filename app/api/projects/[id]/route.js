import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { serializeProject } from "@/lib/projects";
import { requireAdminApi } from "@/lib/require-admin";
import { projectSchema } from "@/lib/validators";
import { Project } from "@/models/Project";

export async function PUT(request, { params }) {
  const { error: authError } = await requireAdminApi();
  if (authError) return authError;

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = projectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid project data." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const existing = await Project.findById(id).lean();
    if (!existing) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    const updated = await Project.findByIdAndUpdate(
      id,
      {
        $set: {
          ...parsed.data,
          coverAlt: parsed.data.coverAlt || `${parsed.data.title} preview`,
        },
      },
      { new: true, runValidators: true }
    ).lean();

    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath(`/projects/${existing.slug}`);
    revalidatePath(`/projects/${updated.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ project: serializeProject(updated) });
  } catch (error) {
    if (error?.code === 11000) {
      return NextResponse.json(
        { error: "A project with that slug already exists." },
        { status: 409 }
      );
    }
    console.error("Failed to update project:", error);
    return NextResponse.json({ error: "Failed to update project." }, { status: 500 });
  }
}

export async function DELETE(_request, { params }) {
  const { error: authError } = await requireAdminApi();
  if (authError) return authError;

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await Project.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath(`/projects/${deleted.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to delete project:", error);
    return NextResponse.json({ error: "Failed to delete project." }, { status: 500 });
  }
}