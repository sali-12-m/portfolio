"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Pencil, Trash2 } from "lucide-react";

export default function AdminProjectList({ initialProjects }) {
  const router = useRouter();
  const [projects, setProjects] = useState(initialProjects);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");

  async function move(index, delta) {
    const target = index + delta;
    if (target < 0 || target >= projects.length) return;

    const previous = projects;
    const updated = [...projects];
    const [item] = updated.splice(index, 1);
    updated.splice(target, 0, item);

    setProjects(updated);
    setBusyId(item.id);
    setError("");

    try {
      const response = await fetch("/api/projects/reorder", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: updated.map((p) => p.id) }),
      });

      if (!response.ok) {
        setProjects(previous);
        const data = await response.json().catch(() => ({}));
        setError(data.error || "Could not save project order.");
        return;
      }

      router.refresh();
    } catch {
      setProjects(previous);
      setError("Network error while reordering.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(project) {
    if (!window.confirm(`Delete "${project.title}" permanently?`)) return;

    setBusyId(project.id);
    setError("");

    try {
      const response = await fetch(`/api/projects/${project.id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        setError(data.error || "Could not delete project.");
        return;
      }

      setProjects((prev) => prev.filter((item) => item.id !== project.id));
      router.refresh();
    } catch {
      setError("Network error while deleting.");
    } finally {
      setBusyId(null);
    }
  }

  if (projects.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
        No projects yet. Create your first project above.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {error && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900 dark:border-red-900 dark:bg-red-950/60 dark:text-red-200">
          {error}
        </p>
      )}

      {projects.map((project, index) => (
        <div
          key={project.id || project.slug}
          className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="truncate font-semibold text-slate-900 dark:text-slate-100">
                {project.title}
              </h2>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {project.category}
              </span>
              {project.featured && (
                <span className="rounded-full bg-teal-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-brand dark:bg-teal-950 dark:text-teal-300">
                  Featured
                </span>
              )}
            </div>
            <p className="mt-1 truncate font-mono text-xs text-slate-500 dark:text-slate-400">
              /projects/{project.slug}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={index === 0 || busyId !== null}
              onClick={() => move(index, -1)}
              aria-label={`Move ${project.title} up`}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              disabled={index === projects.length - 1 || busyId !== null}
              onClick={() => move(index, 1)}
              aria-label={`Move ${project.title} down`}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link
              href={`/admin/projects/${project.id}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:border-brand hover:text-brand dark:border-slate-700 dark:text-slate-200 dark:hover:border-teal-400 dark:hover:text-teal-300"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              Edit
            </Link>
            <button
              type="button"
              disabled={busyId === project.id}
              onClick={() => handleDelete(project)}
              aria-label={`Delete ${project.title}`}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:border-red-400 hover:text-red-700 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:border-red-500 dark:hover:text-red-300"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}