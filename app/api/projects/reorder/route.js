import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { requireAdminApi } from "@/lib/require-admin";
import { reorderSchema } from "@/lib/validators";
import { Project } from "@/models/Project";

export async function PATCH(request) {
  const { error: authError } = await requireAdminApi();
  if (authError) return authError;

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = reorderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid project order payload." }, { status: 400 });
  }

  const { ids } = parsed.data;
  if (new Set(ids).size !== ids.length || ids.some((id) => !mongoose.isValidObjectId(id))) {
    return NextResponse.json({ error: "Project IDs must be unique and valid." }, { status: 400 });
  }

  try {
    await connectDB();
    await Project.bulkWrite(
      ids.map((id, index) => ({
        updateOne: {
          filter: { _id: new mongoose.Types.ObjectId(id) },
          update: { $set: { order: index + 1 } },
        },
      }))
    );

    revalidatePath("/");
    revalidatePath("/projects");

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to reorder projects:", error);
    return NextResponse.json({ error: "Failed to reorder projects." }, { status: 500 });
  }
}