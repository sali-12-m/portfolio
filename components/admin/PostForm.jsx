"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, Loader2, PenLine, Upload } from "lucide-react";
import ReactMarkdown from "react-markdown";

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function PostForm({ initialPost = null }) {
  const router = useRouter();
  const isEditing = Boolean(initialPost);

  const [form, setForm] = useState({
    title: initialPost?.title || "",
    slug: initialPost?.slug || "",
    excerpt: initialPost?.excerpt || "",
    coverImage: initialPost?.coverImage || "",
    coverAlt: initialPost?.coverAlt || "",
    tagsText: (initialPost?.tags || []).join(", "),
    content: initialPost?.content || "",
    published: Boolean(initialPost?.published ?? true),
  });

  const [slugEdited, setSlugEdited] = useState(Boolean(initialPost));
  const [preview, setPreview] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function updateField(name, value) {
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      if (!isEditing && name === "title" && !slugEdited) {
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
        setError(data.error || "Cover image upload failed.");
        return;
      }

      setForm((prev) => ({ ...prev, coverImage: data.url }));
    } catch {
      setError("Network error while uploading cover image.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");

    const tags = form.tagsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const body = {
      title: form.title.trim(),
      slug: form.slug.trim().toLowerCase(),
      excerpt: form.excerpt.trim(),
      coverImage: form.coverImage.trim(),
      coverAlt: form.coverAlt.trim(),
      content: form.content.trim(),
      tags,
      published: form.published,
    };

    try {
      const endpoint = isEditing ? `/api/posts/${initialPost.id}` : "/api/posts";
      const method = isEditing ? "PUT" : "POST";

      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error || "Could not save blog post.");
        return;
      }

      router.push("/admin/blog");
      router.refresh();
    } catch {
      setError("Network error while saving blog post.");
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-[#A5B4FC]";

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
            maxLength={160}
            value={form.title}
            onChange={(e) => updateField("title", e.target.value)}
            placeholder="Hardening a Next.js Contact API"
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
            maxLength={100}
            value={form.slug}
            onChange={(e) => {
              setSlugEdited(true);
              updateField("slug", e.target.value);
            }}
            placeholder="hardening-nextjs-contact-api"
            className={`${inputClass} font-mono`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="excerpt" className="block text-sm font-medium text-slate-900 dark:text-slate-100">
          Excerpt / short summary
        </label>
        <input
          id="excerpt"
          type="text"
          required
          maxLength={320}
          value={form.excerpt}
          onChange={(e) => updateField("excerpt", e.target.value)}
          placeholder="One-line summary shown on the blog card."
          className={inputClass}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="coverImage" className="block text-sm font-medium text-slate-900 dark:text-slate-100">
            Cover image (optional)
          </label>
          <div className="mt-1.5 flex gap-2">
            <input
              id="coverImage"
              type="text"
              value={form.coverImage}
              onChange={(e) => updateField("coverImage", e.target.value)}
              placeholder="/api/media/... or https://..."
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
                alt={form.coverAlt || "Blog cover preview"}
                className="h-36 w-full object-cover"
              />
            </div>
          )}
        </div>

        <div>
          <label htmlFor="tagsText" className="block text-sm font-medium text-slate-900 dark:text-slate-100">
            Tags (comma-separated)
          </label>
          <input
            id="tagsText"
            type="text"
            value={form.tagsText}
            onChange={(e) => updateField("tagsText", e.target.value)}
            placeholder="Next.js, Security, MongoDB"
            className={inputClass}
          />
          <label htmlFor="coverAlt" className="mt-4 block text-sm font-medium text-slate-900 dark:text-slate-100">
            Cover image alt text
          </label>
          <input
            id="coverAlt"
            type="text"
            value={form.coverAlt}
            onChange={(e) => updateField("coverAlt", e.target.value)}
            placeholder="Diagram of the article architecture"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label htmlFor="content" className="block text-sm font-medium text-slate-900 dark:text-slate-100">
            Article Content (Markdown)
          </label>
          <div className="inline-flex rounded-lg border border-slate-200 p-0.5 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setPreview(false)}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${
                !preview
                  ? "bg-brand text-white"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
              }`}
            >
              <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
              Write
            </button>
            <button
              type="button"
              onClick={() => setPreview(true)}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${
                preview
                  ? "bg-brand text-white"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
              }`}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              Preview
            </button>
          </div>
        </div>

        {preview ? (
          <div className="markdown-body min-h-[260px] rounded-lg border border-slate-200 bg-slate-50 p-5 text-sm dark:border-slate-700 dark:bg-slate-950">
            {form.content.trim() ? (
              <ReactMarkdown>{form.content}</ReactMarkdown>
            ) : (
              <p className="text-slate-400">Nothing to preview yet.</p>
            )}
          </div>
        ) : (
          <textarea
            id="content"
            rows={12}
            required
            value={form.content}
            onChange={(e) => updateField("content", e.target.value)}
            placeholder={"## Overview\n\nWrite your technical note in Markdown..."}
            className={`${inputClass} font-mono`}
          />
        )}
      </div>

      <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-900 dark:text-slate-100">
        <input
          type="checkbox"
          checked={form.published}
          onChange={(e) => updateField("published", e.target.checked)}
          className="h-4 w-4 rounded border-slate-300 text-brand focus:ring-brand"
        />
        Publish immediately (visible on /blog)
      </label>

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
          {isEditing ? "Save changes" : "Publish post"}
        </button>

        <button
          type="button"
          onClick={() => router.push("/admin/blog")}
          className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
