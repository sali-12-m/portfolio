"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2, Save } from "lucide-react";

export default function ContactInfoForm({ initialContacts }) {
  const router = useRouter();
  const [form, setForm] = useState({
    email: initialContacts?.email || "",
    phone: initialContacts?.phone || "",
    whatsapp: initialContacts?.whatsappDisplay || "",
    whatsappUrl: initialContacts?.whatsappUrl || "",
    telegram: initialContacts?.telegramDisplay || "",
    telegramUrl: initialContacts?.telegramUrl || "",
    github: initialContacts?.github || "",
    linkedin: initialContacts?.linkedin || "",
    location: initialContacts?.location || "",
  });

  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: "idle", text: "" });

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status.type !== "idle") setStatus({ type: "idle", text: "" });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setStatus({ type: "idle", text: "" });

    try {
      const response = await fetch("/api/contact-info", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email.trim(),
          phone: form.phone.trim(),
          whatsapp: form.whatsapp.trim(),
          whatsappUrl: form.whatsappUrl.trim(),
          telegram: form.telegram.trim(),
          telegramUrl: form.telegramUrl.trim(),
          github: form.github.trim(),
          linkedin: form.linkedin.trim(),
          location: form.location.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setStatus({ type: "error", text: data.error || "Could not update contact details." });
        return;
      }

      setForm({
        email: data.contacts.email || "",
        phone: data.contacts.phone || "",
        whatsapp: data.contacts.whatsappDisplay || "",
        whatsappUrl: data.contacts.whatsappUrl || "",
        telegram: data.contacts.telegramDisplay || "",
        telegramUrl: data.contacts.telegramUrl || "",
        github: data.contacts.github || "",
        linkedin: data.contacts.linkedin || "",
        location: data.contacts.location || "",
      });
      setStatus({ type: "success", text: "Contact details saved and updated across the site." });
      router.refresh();
    } catch {
      setStatus({ type: "error", text: "Network error while saving contact details." });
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
          <label htmlFor="email" className="block text-sm font-medium text-slate-900 dark:text-slate-100">
            Email address
          </label>
          <input
            id="email"
            type="email"
            required
            maxLength={254}
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-900 dark:text-slate-100">
            Phone number
          </label>
          <input
            id="phone"
            type="text"
            maxLength={40}
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="0990246504"
            className={`${inputClass} font-mono`}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="whatsapp" className="block text-sm font-medium text-slate-900 dark:text-slate-100">
            WhatsApp number
          </label>
          <input
            id="whatsapp"
            type="text"
            maxLength={40}
            value={form.whatsapp}
            onChange={(e) => updateField("whatsapp", e.target.value)}
            placeholder="0974185463"
            className={`${inputClass} font-mono`}
          />
        </div>

        <div>
          <label htmlFor="whatsappUrl" className="block text-sm font-medium text-slate-900 dark:text-slate-100">
            WhatsApp link (optional override)
          </label>
          <input
            id="whatsappUrl"
            type="text"
            maxLength={300}
            value={form.whatsappUrl}
            onChange={(e) => updateField("whatsappUrl", e.target.value)}
            placeholder="https://wa.me/251974185463"
            className={`${inputClass} font-mono`}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="telegram" className="block text-sm font-medium text-slate-900 dark:text-slate-100">
            Telegram handle
          </label>
          <input
            id="telegram"
            type="text"
            maxLength={60}
            value={form.telegram}
            onChange={(e) => updateField("telegram", e.target.value)}
            placeholder="@Sa_lim_moh"
            className={`${inputClass} font-mono`}
          />
        </div>

        <div>
          <label htmlFor="telegramUrl" className="block text-sm font-medium text-slate-900 dark:text-slate-100">
            Telegram link (optional override)
          </label>
          <input
            id="telegramUrl"
            type="text"
            maxLength={300}
            value={form.telegramUrl}
            onChange={(e) => updateField("telegramUrl", e.target.value)}
            placeholder="https://t.me/Sa_lim_moh"
            className={`${inputClass} font-mono`}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="github" className="block text-sm font-medium text-slate-900 dark:text-slate-100">
            GitHub URL
          </label>
          <input
            id="github"
            type="text"
            maxLength={300}
            value={form.github}
            onChange={(e) => updateField("github", e.target.value)}
            placeholder="https://github.com/username"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="linkedin" className="block text-sm font-medium text-slate-900 dark:text-slate-100">
            LinkedIn URL
          </label>
          <input
            id="linkedin"
            type="text"
            maxLength={300}
            value={form.linkedin}
            onChange={(e) => updateField("linkedin", e.target.value)}
            placeholder="https://www.linkedin.com/in/..."
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="location" className="block text-sm font-medium text-slate-900 dark:text-slate-100">
          Availability / Location text
        </label>
        <input
          id="location"
          type="text"
          maxLength={120}
          value={form.location}
          onChange={(e) => updateField("location", e.target.value)}
          placeholder="Available remotely"
          className={inputClass}
        />
      </div>

      {status.type === "success" && (
        <p
          role="status"
          className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{status.text}</span>
        </p>
      )}

      {status.type === "error" && (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-900 dark:border-red-900 dark:bg-red-950/60 dark:text-red-200"
        >
          {status.text}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover disabled:opacity-60"
      >
        {saving ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Saving...</span>
          </>
        ) : (
          <>
            <Save className="h-4 w-4" aria-hidden="true" />
            <span>Save contact details</span>
          </>
        )}
      </button>
    </form>
  );
}
