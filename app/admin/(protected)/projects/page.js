import Link from "next/link";
import { Plus } from "lucide-react";
import AdminProjectList from "@/components/admin/AdminProjectList";
import { getAdminProjects } from "@/lib/projects";

export default async function AdminProjectsPage() {
  const projects = await getAdminProjects();

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Projects
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Create, edit, delete, and reorder projects shown on the public site.
          </p>
        </div>

        <Link
          href="/admin/projects/new"
          className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          New project
        </Link>
      </div>

      <AdminProjectList initialProjects={projects} />
    </section>
  );
}