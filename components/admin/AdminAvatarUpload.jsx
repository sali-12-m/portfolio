"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2, Trash2, Upload, User } from "lucide-react";

function formatBytes(bytes) {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function AdminAvatarUpload({ initialAvatar }) {
  const router = useRouter();
  const [avatar, setAvatar] = useState(initialAvatar);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState({ type: "idle", text: "" });

  async function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setBusy(true);
    setStatus({ type: "idle", text: "" });

    try {
      const payload = new FormData();
      payload.append("file", file);

      const response = await fetch("/api/avatar", {
        method: "POST",
        body: payload,
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setStatus({ type: "error", text: data.error || "Could not upload profile photo." });
        return;
      }

      setAvatar(data.avatar);
      setStatus({ type: "success", text: "Profile picture updated." });
      router.refresh();
    } catch {
      setStatus({ type: "error", text: "Network error while uploading photo." });
    } finally {
      setBusy(false);
      event.target.value = "";
    }
  }

  async function handleRemove() {
    if (!window.confirm("Remove your profile picture and revert to initials?")) return;

    setBusy(true);
    setStatus({ type: "idle", text: "" });

    try {
      const response = await fetch("/api/avatar", { method: "DELETE" });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        setStatus({ type: "error", text: data.error || "Could not remove profile photo." });
        return;
      }

      setAvatar(null);
      setStatus({ type: "success", text: "Profile picture removed." });
      router.refresh();
    } catch {
      setStatus({ type: "error", text: "Network error while removing photo." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
            {avatar?.url ? (
              <img
                src={avatar.url}
                alt="Profile preview"
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <User className="h-7 w-7 text-slate-400" aria-hidden="true" />
            )}
          </div>

          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Profile Picture
            </h2>
            <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
              Displayed in the Hero portrait frame on your homepage (JPG, PNG, WebP, or AVIF, max 5 MB).
            </p>
            <p className="mt-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
              {avatar ? (
                <span>
                  Active: <strong className="text-slate-800 dark:text-slate-200">{avatar.filename}</strong>{" "}
                  ({formatBytes(avatar.size)})
                </span>
              ) : (
                <span>Active: Default initials (SM)</span>
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {avatar && (
            <button
              type="button"
              disabled={busy}
              onClick={handleRemove}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-red-400 hover:text-red-700 disabled:opacity-50 dark:border-slate-700 dark:text-slate-200 dark:hover:border-red-500 dark:hover:text-red-300"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              Remove
            </button>
          )}

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-hover">
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Upload className="h-4 w-4" aria-hidden="true" />
                <span>{avatar ? "Change photo" : "Upload photo"}</span>
              </>
            )}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              onChange={handleFileChange}
              disabled={busy}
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
