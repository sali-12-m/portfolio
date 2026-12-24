import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { getAllProjects, serializeProject } from "@/lib/projects";
import { requireAdminApi } from "@/lib/require-admin";
import { projectSchema } from "@/lib/validators";
import { Project } from "@/models/Project";

export async function GET() {
  try {
    const projects = await getAllProjects();
    return NextResponse.json({ projects });
  } catch (error) {
    console.error("Failed to fetch projects:", error);
    return NextResponse.json({ error: "Failed to load projects." }, { status: 500 });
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

  const parsed = projectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid project data." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const last = await Project.findOne({}).sort({ order: -1 }).select("order").lean();
    const order = parsed.data.order || (last?.order ?? 0) + 1;

    const created = await Project.create({
      ...parsed.data,
      coverAlt: parsed.data.coverAlt || `${parsed.data.title} preview`,
      order,
    });

    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath(`/projects/${created.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ project: serializeProject(created) }, { status: 201 });
  } catch (error) {
    if (error?.code === 11000) {
      return NextResponse.json(
        { error: "A project with that slug already exists." },
        { status: 409 }
      );
    }
    console.error("Failed to create project:", error);
    return NextResponse.json({ error: "Failed to create project." }, { status: 500 });
  }
}