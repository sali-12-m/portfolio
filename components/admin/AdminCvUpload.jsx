"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, ExternalLink, FileText, Loader2, Upload } from "lucide-react";

function formatBytes(bytes) {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatDate(iso) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export default function AdminCvUpload({ initialCv }) {
  const router = useRouter();
  const [cv, setCv] = useState(initialCv);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState({ type: "idle", text: "" });

  async function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setStatus({ type: "idle", text: "" });

    try {
      const payload = new FormData();
      payload.append("file", file);

      const response = await fetch("/api/cv", {
        method: "POST",
        body: payload,
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setStatus({ type: "error", text: data.error || "Could not upload CV." });
        return;
      }

      setCv(data.cv);
      setStatus({ type: "success", text: `Uploaded "${data.cv.filename}" successfully.` });
      router.refresh();
    } catch {
      setStatus({ type: "error", text: "Network error while uploading CV." });
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  return (
    <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand dark:bg-slate-800 dark:text-[#A5B4FC]">
            <FileText className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Resume / CV (PDF)
            </h2>
            <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
              Upload a new PDF to update the public &ldquo;Download CV&rdquo; link across your portfolio.
            </p>

            <div className="mt-3 font-mono text-xs text-slate-500 dark:text-slate-400">
              {cv ? (
                <span>
                  Active: <strong className="text-slate-800 dark:text-slate-200">{cv.filename}</strong>{" "}
                  ({formatBytes(cv.size)}) &middot; Updated {formatDate(cv.updatedAt)}
                </span>
              ) : (
                <span>
                  Active: <strong className="text-slate-800 dark:text-slate-200">Default (/cv.pdf)</strong>
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/api/cv"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-brand hover:text-brand dark:border-slate-700 dark:text-slate-200 dark:hover:border-[#A5B4FC] dark:hover:text-[#A5B4FC]"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            Preview CV
          </a>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-hover">
            {uploading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Uploading...</span>
              </>
            ) : (
              <>
                <Upload className="h-4 w-4" aria-hidden="true" />
                <span>Upload CV (PDF)</span>
              </>
            )}
            <input
              type="file"
              accept="application/pdf,.pdf"
              onChange={handleFileChange}
              disabled={uploading}
              className="sr-only"
            />
          </label>
        </div>
      </div>

      {status.type === "success" && (
        <p
          role="status"
          className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{status.text}</span>
        </p>
      )}

      {status.type === "error" && (
        <p
          role="alert"
          className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-900 dark:border-red-900 dark:bg-red-950/60 dark:text-red-200"
        >
          {status.text}
        </p>
      )}
    </div>
  );
}
