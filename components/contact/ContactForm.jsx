"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import Magnetic from "@/components/ui/Magnetic";

const initialValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initialValues);
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status.type !== "idle") {
      setStatus({ type: "idle", text: "" });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2) {
      setStatus({ type: "error", text: "Please enter at least 2 characters for your name." });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    if (trimmedSubject.length < 2) {
      setStatus({
        type: "error",
        text: "Please enter a subject of at least 2 characters.",
      });
      return;
    }

    if (trimmedMessage.length < 10) {
      setStatus({
        type: "error",
        text: "Please write a message of at least 10 characters.",
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "idle", text: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
          website: form.website,
        }),
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        setStatus({
          type: "error",
          text: payload.error || "Could not send your message. Please try again.",
        });
        return;
      }

      setForm(initialValues);
      setStatus({
        type: "success",
        text: "Thanks for reaching out — your message has been sent.",
      });
    } catch {
      setStatus({
        type: "error",
        text: "Network error. Please check your connection or email me directly.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#0E1015] sm:p-8"
    >
      <div
        aria-hidden="true"
        className="fixed -left-[9999px] top-0 h-px w-px overflow-hidden opacity-0"
      >
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
          >
            Your name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            disabled={submitting}
            placeholder="Your name"
            className="w-full rounded-lg border border-zinc-300 bg-[#FAFAFB] px-3.5 py-2.5 text-sm text-[#0B0D12] transition-colors placeholder:text-zinc-400 focus:border-[#1D4ED8] focus:outline-none disabled:opacity-60 dark:border-zinc-700 dark:bg-[#07080A] dark:text-[#F4F5F7] dark:placeholder:text-zinc-600 dark:focus:border-[#3B82F6]"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
          >
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            disabled={submitting}
            placeholder="you@example.com"
            className="w-full rounded-lg border border-zinc-300 bg-[#FAFAFB] px-3.5 py-2.5 text-sm text-[#0B0D12] transition-colors placeholder:text-zinc-400 focus:border-[#1D4ED8] focus:outline-none disabled:opacity-60 dark:border-zinc-700 dark:bg-[#07080A] dark:text-[#F4F5F7] dark:placeholder:text-zinc-600 dark:focus:border-[#3B82F6]"
          />
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <label
            htmlFor="subject"
            className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
          >
            Subject
          </label>
          <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
            {form.subject.length}/150
          </span>
        </div>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          maxLength={150}
          value={form.subject}
          onChange={handleChange}
          disabled={submitting}
          placeholder="Internship opportunity, collaboration, or question"
          className="w-full rounded-lg border border-zinc-300 bg-[#FAFAFB] px-3.5 py-2.5 text-sm text-[#0B0D12] transition-colors placeholder:text-zinc-400 focus:border-[#1D4ED8] focus:outline-none disabled:opacity-60 dark:border-zinc-700 dark:bg-[#07080A] dark:text-[#F4F5F7] dark:placeholder:text-zinc-600 dark:focus:border-[#3B82F6]"
        />
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <label
            htmlFor="message"
            className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
          >
            Message
          </label>
          <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
            {form.message.length}/2000
          </span>
        </div>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          maxLength={2000}
          value={form.message}
          onChange={handleChange}
          disabled={submitting}
          placeholder="Tell me about the role, project, or question..."
          className="w-full resize-y rounded-lg border border-zinc-300 bg-[#FAFAFB] px-3.5 py-2.5 text-sm text-[#0B0D12] transition-colors placeholder:text-zinc-400 focus:border-[#1D4ED8] focus:outline-none disabled:opacity-60 dark:border-zinc-700 dark:bg-[#07080A] dark:text-[#F4F5F7] dark:placeholder:text-zinc-600 dark:focus:border-[#3B82F6]"
        />
      </div>

      <AnimatePresence mode="wait">
        {status.type === "success" && (
          <motion.div
            key="contact-success"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className="flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <p>{status.text}</p>
          </motion.div>
        )}

        {status.type === "error" && (
          <motion.div
            key="contact-error"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            role="alert"
            className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900 dark:border-red-900 dark:bg-red-950/60 dark:text-red-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />
            <p>{status.text}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          Validated with Zod &middot; rate-limited via Redis
        </span>

        <Magnetic strength={0.2} className="w-full sm:w-auto">
          <button
            type="submit"
            disabled={submitting}
            className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#2D3562] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#572153] hover:shadow-[0_12px_26px_-10px_rgba(87,33,83,0.55)] disabled:cursor-not-allowed disabled:opacity-60 dark:hover:bg-[#36407A] sm:w-auto"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                <span>Send message</span>
              </>
            )}
          </button>
        </Magnetic>
      </div>
    </form>
  );
}
