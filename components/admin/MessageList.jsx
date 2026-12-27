"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Mail, MailOpen, Trash2 } from "lucide-react";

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

export default function MessageList({ initialMessages }) {
  const router = useRouter();
  const [messages, setMessages] = useState(initialMessages);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");

  async function toggleRead(msg) {
    setBusyId(msg.id);
    setError("");

    try {
      const response = await fetch(`/api/messages/${msg.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ read: !msg.read }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        setError(data.error || "Could not update message.");
        return;
      }

      setMessages((prev) =>
        prev.map((item) => (item.id === msg.id ? { ...item, read: !msg.read } : item))
      );
      router.refresh();
    } catch {
      setError("Network error while updating message.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(msg) {
    if (!window.confirm(`Delete message from "${msg.name}"?`)) return;

    setBusyId(msg.id);
    setError("");

    try {
      const response = await fetch(`/api/messages/${msg.id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        setError(data.error || "Could not delete message.");
        return;
      }

      setMessages((prev) => prev.filter((item) => item.id !== msg.id));
      router.refresh();
    } catch {
      setError("Network error while deleting message.");
    } finally {
      setBusyId(null);
    }
  }

  if (messages.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
        No contact messages yet.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {error && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900 dark:border-red-900 dark:bg-red-950/60 dark:text-red-200">
          {error}
        </p>
      )}

      {messages.map((msg) => (
        <article
          key={msg.id}
          className={`rounded-xl border p-5 ${
            msg.read
              ? "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
              : "border-teal-300 bg-teal-50/40 dark:border-teal-800 dark:bg-teal-950/20"
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-semibold text-slate-900 dark:text-slate-100">
                  {msg.name}
                </h2>
                {!msg.read && (
                  <span className="rounded-full bg-brand px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-white">
                    Unread
                  </span>
                )}
              </div>
              <a
                href={`mailto:${msg.email}`}
                className="text-sm text-brand hover:underline dark:text-teal-400"
              >
                {msg.email}
              </a>
              <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                {formatDate(msg.createdAt)}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={busyId === msg.id}
                onClick={() => toggleRead(msg)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-brand hover:text-brand disabled:opacity-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
              >
                {msg.read ? (
                  <>
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Mark unread
                  </>
                ) : (
                  <>
                    <MailOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Mark read
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={busyId === msg.id}
                onClick={() => handleDelete(msg)}
                aria-label={`Delete message from ${msg.name}`}
                className="rounded-lg border border-slate-300 bg-white p-1.5 text-slate-600 hover:border-red-400 hover:text-red-700 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <p className="mt-4 text-sm font-semibold text-slate-900 dark:text-slate-100">
            {msg.subject || "Portfolio inquiry"}
          </p>
          <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {msg.message}
          </p>
        </article>
      ))}
    </div>
  );
}