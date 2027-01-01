"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { site } from "@/data/site";
import ContactForm from "@/components/contact/ContactForm";

export default function ContactSection({ mode = "home", contacts = null }) {
  const info = contacts || site;
  const [copiedField, setCopiedField] = useState(null);

  const githubHandle = info.github
    ? `@${info.github.replace(/\/$/, "").split("/").pop()}`
    : "@github";

  async function handleCopy(value, field) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  }

  return (
    <section
      id="contact"
      className={`mx-auto max-w-[1200px] px-5 sm:px-8 ${
        mode === "home" ? "py-20 sm:py-24" : "py-12 sm:py-16"
      }`}
      aria-labelledby="contact-heading"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="mb-3 text-xs font-medium text-[#0D395C] dark:text-[#7CC4FA]">
              Contact
            </p>
            <h2
              id="contact-heading"
              className="font-display text-3xl font-bold leading-[1.06] tracking-tight text-[#14192B] dark:text-[#EEF2FF] sm:text-5xl"
            >
              Let&apos;s build something worthwhile.
            </h2>
            <p className="mt-5 max-w-[44ch] text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              Open to software engineering internships, full-stack roles, and technical
              collaborations. Send a note using the form or reach out directly.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#D5DCEB] pt-8 dark:border-[#1D2742] sm:grid-cols-2 lg:grid-cols-1">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="group flex items-center justify-between gap-2 rounded-xl border border-[#D5DCEB] bg-white p-3.5 transition-colors hover:border-[#2D3562] dark:border-[#1D2742] dark:bg-[#0C1222] dark:hover:border-[#A5B4FC]"
              >
                <a href={`mailto:${info.email}`} className="flex min-w-0 flex-1 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ECEEF7] text-[#2D3562] transition-transform duration-200 group-hover:scale-105 dark:bg-[#1E2447] dark:text-[#A5B4FC]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1 text-xs font-semibold text-[#14192B] dark:text-[#EEF2FF]">
                      <span>Email</span>
                      <ArrowUpRight className="h-3 w-3 text-zinc-400 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                    </div>
                    <div className="truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                      {info.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(info.email, "email")}
                  aria-label="Copy email address"
                  className="shrink-0 cursor-pointer rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-[#14192B] dark:hover:bg-zinc-800 dark:hover:text-[#EEF2FF]"
                >
                  {copiedField === "email" ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </motion.div>

              {info.phone && (
                <motion.div
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex items-center justify-between gap-2 rounded-xl border border-[#D5DCEB] bg-white p-3.5 transition-colors hover:border-[#2D3562] dark:border-[#1D2742] dark:bg-[#0C1222] dark:hover:border-[#A5B4FC]"
                >
                  <a href={info.phoneHref || `tel:${info.phone}`} className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E6F0F7] text-[#0D395C] transition-transform duration-200 group-hover:scale-105 dark:bg-[#0E2942] dark:text-[#7CC4FA]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1 text-xs font-semibold text-[#14192B] dark:text-[#EEF2FF]">
                        <span>Phone</span>
                        <ArrowUpRight className="h-3 w-3 text-zinc-400 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                      </div>
                      <div className="truncate font-mono text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">
                        {info.phone}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(info.phone, "phone")}
                    aria-label="Copy phone number"
                    className="shrink-0 cursor-pointer rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-[#14192B] dark:hover:bg-zinc-800 dark:hover:text-[#EEF2FF]"
                  >
                    {copiedField === "phone" ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </motion.div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {info.whatsappUrl && (
                <motion.a
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  href={info.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-[#D5DCEB] bg-white p-3.5 transition-colors hover:border-[#2D3562] dark:border-[#1D2742] dark:bg-[#0C1222] dark:hover:border-[#A5B4FC]"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FAFAFB] transition-transform duration-200 group-hover:scale-105 dark:bg-[#14171F]">
                    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                      <path
                        d="M12 3C7.05 3 3.05 6.95 3.05 11.85C3.05 13.5 3.5 15.05 4.3 16.4L3 21L7.8 19.75C9.05 20.45 10.5 20.8 12 20.8C16.95 20.8 20.95 16.8 20.95 11.9C20.95 7 16.95 3 12 3Z"
                        fill="#25D366"
                      />
                      <path
                        d="M9.15 7.95C9 7.6 8.8 7.6 8.6 7.6H8.15C7.95 7.6 7.65 7.7 7.4 8C7.15 8.3 6.5 8.9 6.5 10.15C6.5 11.4 7.4 12.6 7.55 12.8C7.7 13 9.35 15.65 11.95 16.7C14.1 17.55 14.55 17.4 15.05 17.35C15.55 17.3 16.65 16.7 16.85 16.05C17.05 15.4 17.05 14.85 17 14.75C16.95 14.65 16.75 14.55 16.45 14.4C16.15 14.25 14.7 13.55 14.45 13.45C14.2 13.35 14 13.3 13.8 13.6C13.6 13.9 13.05 14.55 12.85 14.75C12.65 14.95 12.5 14.95 12.2 14.8C11.9 14.65 10.95 14.35 9.85 13.35C8.95 12.55 8.35 11.6 8.2 11.3C8.05 11 8.2 10.85 8.35 10.7C8.5 10.55 8.65 10.35 8.8 10.2C8.95 10.05 9 9.9 9.1 9.7C9.2 9.5 9.15 9.35 9.05 9.2C8.95 9.05 8.4 7.6 8.15 7.05"
                        fill="white"
                      />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1 text-xs font-semibold text-[#14192B] dark:text-[#EEF2FF]">
                      <span>WhatsApp</span>
                      <ArrowUpRight className="h-3 w-3 text-zinc-400 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                    </div>
                    <div className="truncate font-mono text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">
                      {info.whatsappDisplay}
                    </div>
                  </div>
                </motion.a>
              )}

              {info.telegramUrl && (
                <motion.a
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  href={info.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-[#D5DCEB] bg-white p-3.5 transition-colors hover:border-[#2D3562] dark:border-[#1D2742] dark:bg-[#0C1222] dark:hover:border-[#A5B4FC]"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FAFAFB] transition-transform duration-200 group-hover:scale-105 dark:bg-[#14171F]">
                    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                      <circle cx="12" cy="12" r="9.5" fill="#229ED9" />
                      <path
                        d="M16.9 7.6L6.4 11.7C5.7 12 5.7 12.4 6.3 12.6L9 13.4L15.2 9.5C15.5 9.3 15.8 9.4 15.5 9.7L10.5 14.2L10.3 17C10.6 17 10.7 16.9 10.9 16.7L12.3 15.3L15.1 17.4C15.6 17.7 16 17.5 16.1 16.9L17.9 8.5C18.1 7.7 17.6 7.3 16.9 7.6Z"
                        fill="white"
                      />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1 text-xs font-semibold text-[#14192B] dark:text-[#EEF2FF]">
                      <span>Telegram</span>
                      <ArrowUpRight className="h-3 w-3 text-zinc-400 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                    </div>
                    <div className="truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                      {info.telegramDisplay || "@Sa_lim_moh"}
                    </div>
                  </div>
                </motion.a>
              )}

              {info.github && (
                <motion.a
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  href={info.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-[#D5DCEB] bg-white p-3.5 transition-colors hover:border-[#2D3562] dark:border-[#1D2742] dark:bg-[#0C1222] dark:hover:border-[#A5B4FC]"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FAFAFB] transition-transform duration-200 group-hover:scale-105 dark:bg-[#14171F]">
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[#0B0D12] dark:fill-[#F4F5F7]" aria-hidden="true">
                      <path d="M12 2.4C6.7 2.4 2.4 6.7 2.4 12C2.4 16.25 5.15 19.85 8.95 21.1C9.45 21.2 9.65 20.9 9.65 20.6V18.75C6.95 19.35 6.4 17.5 6.4 17.5C5.95 16.35 5.3 16.05 5.3 16.05C4.4 15.45 5.35 15.45 5.35 15.45C6.35 15.5 6.85 16.45 6.85 16.45C7.75 17.95 9.15 17.5 9.7 17.25C9.8 16.6 10.05 16.15 10.35 15.9C8.2 15.65 5.95 14.85 5.95 11.15C5.95 10.1 6.35 9.25 6.95 8.55C6.85 8.3 6.5 7.3 7.05 5.95C7.05 5.95 7.9 5.7 9.7 6.9C10.45 6.7 11.2 6.6 12 6.6C12.8 6.6 13.55 6.7 14.3 6.9C16.1 5.7 16.95 5.95 16.95 5.95C17.5 7.3 17.15 8.3 17.05 8.55C17.65 9.25 18.05 10.1 18.05 11.15C18.05 14.85 15.8 15.65 13.65 15.9C14 16.2 14.3 16.8 14.3 17.75V20.6C14.3 20.9 14.5 21.2 15 21.1C18.85 19.85 21.6 16.25 21.6 12C21.6 6.7 17.3 2.4 12 2.4Z" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1 text-xs font-semibold text-[#14192B] dark:text-[#EEF2FF]">
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3 w-3 text-zinc-400 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                    </div>
                    <div className="truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                      {githubHandle}
                    </div>
                  </div>
                </motion.a>
              )}

              {info.linkedin && (
                <motion.a
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  href={info.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-[#D5DCEB] bg-white p-3.5 transition-colors hover:border-[#2D3562] dark:border-[#1D2742] dark:bg-[#0C1222] dark:hover:border-[#A5B4FC]"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FAFAFB] transition-transform duration-200 group-hover:scale-105 dark:bg-[#14171F]">
                    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                      <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#0A66C2" />
                      <circle cx="8" cy="8.2" r="1.35" fill="white" />
                      <path d="M8 11V17" stroke="white" strokeWidth="1.9" strokeLinecap="round" />
                      <path d="M12.2 17V11M12.2 13.1C12.2 11.7 13.3 10.8 14.6 10.8C16 10.8 16.8 11.7 16.8 13.2V17" stroke="white" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1 text-xs font-semibold text-[#14192B] dark:text-[#EEF2FF]">
                      <span>LinkedIn</span>
                      <ArrowUpRight className="h-3 w-3 text-zinc-400 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                    </div>
                    <div className="truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                      {site.name}
                    </div>
                  </div>
                </motion.a>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
