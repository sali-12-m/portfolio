"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Upload } from "lucide-react";

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function ProjectForm({ initialProject = null }) {
  const router = useRouter();
  const isEditing = Boolean(initialProject);

  const [form, setForm] = useState({
    title: initialProject?.title || "",
    slug: initialProject?.slug || "",
    summary: initialProject?.summary || "",
    category: initialProject?.category || "Web",
    techStackText: (initialProject?.techStack || []).join(", "),
    coverImage: initialProject?.coverImage || "",
    coverAlt: initialProject?.coverAlt || "",
    problem: initialProject?.problem || "",
    role: initialProject?.role || "",
    process: initialProject?.process || "",
    result: initialProject?.result || "",
    learned: initialProject?.learned || "",
    liveUrl: initialProject?.liveUrl || "",
    repoUrl: initialProject?.repoUrl || "",
    featured: Boolean(initialProject?.featured),
    order: initialProject?.order ?? 0,
  });

  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  function updateField(name, value) {
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      if (!isEditing && name === "title" && !prev.slug) {
        next.slug = slugify(value);
      }
      return next;
    });
    if (error) setError("");
  }

  async function handleFileUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError("");

    try {
      const payload = new FormData();
      payload.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: payload,
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error || "Image upload failed.");
        return;
      }

      setForm((prev) => ({ ...prev, coverImage: data.url }));
    } catch {
      setError("Network error while uploading image.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");

    const techStack = form.techStackText
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    const body = {
      title: form.title.trim(),
      slug: form.slug.trim().toLowerCase(),
      summary: form.summary.trim(),
      category: form.category,
      techStack,
      coverImage: form.coverImage.trim(),
      coverAlt: form.coverAlt.trim(),
      problem: form.problem.trim(),
      role: form.role.trim(),
      process: form.process.trim(),
      result: form.result.trim(),
      learned: form.learned.trim(),
      liveUrl: form.liveUrl.trim(),
      repoUrl: form.repoUrl.trim(),
      featured: form.featured,
      order: Number(form.order) || 0,
    };

    try {
      const endpoint = isEditing
        ? `/api/projects/${initialProject.id}`
        : "/api/projects";
      const method = isEditing ? "PUT" : "POST";

      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error || "Could not save project.");
        return;
      }

      router.push("/admin/projects");
      router.refresh();
    } catch {
      setError("Network error while saving project.");
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-teal-400";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-slate-900 dark:text-slate-100">
            Title
          </label>
          <input
            id="title"
            type="text"
            required
            value={form.title}
            onChange={(e) => updateField("title", e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="slug" className="block text-sm font-medium text-slate-900 dark:text-slate-100">
            Slug
          </label>
          <input
            id="slug"
            type="text"
            required
            value={form.slug}
            onChange={(e) => updateField("slug", e.target.value)}
            placeholder="my-project"
            className={`${inputClass} font-mono`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="summary" className="block text-sm font-medium text-slate-900 dark:text-slate-100">
          One-line summary
        </label>
        <input
          id="summary"
          type="text"
          required
          maxLength={280}
          value={form.summary}
          onChange={(e) => updateField("summary", e.target.value)}
          className={inputClass}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-slate-900 dark:text-slate-100">
            Category
          </label>
          <select
            id="category"
            value={form.category}
            onChange={(e) => updateField("category", e.target.value)}
            className={inputClass}
          >
            <option value="Web">Web</option>
            <option value="Mobile">Mobile</option>
            <option value="Design">Design</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="techStackText" className="block text-sm font-medium text-slate-900 dark:text-slate-100">
            Tech stack (comma-separated)
          </label>
          <input
            id="techStackText"
            type="text"
            value={form.techStackText}
            onChange={(e) => updateField("techStackText", e.target.value)}
            placeholder="Next.js, Tailwind CSS, MongoDB"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="coverImage" className="block text-sm font-medium text-slate-900 dark:text-slate-100">
            Cover image URL
          </label>
          <div className="mt-1.5 flex gap-2">
            <input
              id="coverImage"
              type="text"
              value={form.coverImage}
              onChange={(e) => updateField("coverImage", e.target.value)}
              placeholder="https://res.cloudinary.com/... or /images/..."
              className="block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-brand dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-brand hover:text-brand dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
              {uploading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Upload className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{uploading ? "..." : "Upload"}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                onChange={handleFileUpload}
                disabled={uploading}
                className="sr-only"
              />
            </label>
          </div>
          {form.coverImage && (
            <div className="mt-3 overflow-hidden rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-950">
              <img
                src={form.coverImage}
                alt={form.coverAlt || "Cover preview"}
                className="h-36 w-full object-cover"
              />
            </div>
          )}
        </div>

        <div>
          <label htmlFor="coverAlt" className="block text-sm font-medium text-slate-900 dark:text-slate-100">
            Cover image alt text
          </label>
          <input
            id="coverAlt"
            type="text"
            value={form.coverAlt}
            onChange={(e) => updateField("coverAlt", e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="liveUrl" className="block text-sm font-medium text-slate-900 dark:text-slate-100">
            Live demo URL
          </label>
          <input
            id="liveUrl"
            type="text"
            value={form.liveUrl}
            onChange={(e) => updateField("liveUrl", e.target.value)}
            placeholder="https://..."
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="repoUrl" className="block text-sm font-medium text-slate-900 dark:text-slate-100">
            Source code URL
          </label>
          <input
            id="repoUrl"
            type="text"
            value={form.repoUrl}
            onChange={(e) => updateField("repoUrl", e.target.value)}
            placeholder="https://github.com/..."
            className={inputClass}
          />
        </div>
      </div>

      {[
        { key: "problem", label: "Problem" },
        { key: "role", label: "Role" },
        { key: "process", label: "Process" },
        { key: "result", label: "Result" },
        { key: "learned", label: "What Was Learned" },
      ].map((field) => (
        <div key={field.key}>
          <label
            htmlFor={field.key}
            className="block text-sm font-medium text-slate-900 dark:text-slate-100"
          >
            {field.label}
          </label>
          <textarea
            id={field.key}
            rows={3}
            value={form[field.key]}
            onChange={(e) => updateField(field.key, e.target.value)}
            className={inputClass}
          />
        </div>
      ))}

      <div className="flex flex-wrap items-center gap-6">
        <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-900 dark:text-slate-100">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => updateField("featured", e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-brand focus:ring-brand"
          />
          Featured on home page
        </label>

        <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-900 dark:text-slate-100">
          <span>Order</span>
          <input
            type="number"
            min={0}
            max={9999}
            value={form.order}
            onChange={(e) => updateField("order", e.target.value)}
            className="w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </label>
      </div>

      {error && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900 dark:border-red-900 dark:bg-red-950/60 dark:text-red-200">
          {error}
        </p>
      )}

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={saving || uploading}
          className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover disabled:opacity-60"
        >
          {saving && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          {isEditing ? "Save changes" : "Create project"}
        </button>

        <button
          type="button"
          onClick={() => router.push("/admin/projects")}
          className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}