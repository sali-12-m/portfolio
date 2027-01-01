import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import LocalTimeBadge from "@/components/ui/LocalTimeBadge";
import { site } from "@/data/site";
import ThemeToggle from "./ThemeToggle";

export default function Footer({ contacts = null }) {
  const info = contacts || site;

  return (
    <footer className="border-t border-[#D5DCEB] bg-[#F4F6FB] transition-colors duration-300 dark:border-[#1D2742] dark:bg-[#050811]">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center">
        <div>
          <Link
            href="/"
            className="font-display text-base font-bold tracking-tight text-[#0B0D12] dark:text-[#F4F5F7]"
          >
            {site.name}
          </Link>
          <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
            {site.role} &middot; {info.location || site.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-zinc-600 dark:text-zinc-400">
          <Link
            href="/projects"
            className="transition-colors hover:text-[#0B0D12] dark:hover:text-[#F4F5F7]"
          >
            Projects
          </Link>
          <Link
            href="/blog"
            className="transition-colors hover:text-[#0B0D12] dark:hover:text-[#F4F5F7]"
          >
            Writing
          </Link>
          <Link
            href="/contact"
            className="transition-colors hover:text-[#0B0D12] dark:hover:text-[#F4F5F7]"
          >
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle showLabel />
        </div>
      </div>

      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-4 px-5 pb-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <span>
            &copy; {new Date().getFullYear()} {site.name}. Built with Next.js &amp; Tailwind CSS.
          </span>
          <span aria-hidden="true" className="hidden text-zinc-300 dark:text-zinc-700 sm:inline">
            &middot;
          </span>
          <LocalTimeBadge />
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
          {info.linkedin && (
            <a
              href={info.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-600 transition-colors hover:text-[#0B0D12] dark:text-zinc-400 dark:hover:text-[#F4F5F7]"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 shrink-0" aria-hidden="true">
                <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#0A66C2" />
                <circle cx="8" cy="8.2" r="1.35" fill="white" />
                <path d="M8 11V17" stroke="white" strokeWidth="1.9" strokeLinecap="round" />
                <path d="M12.2 17V11M12.2 13.1C12.2 11.7 13.3 10.8 14.6 10.8C16 10.8 16.8 11.7 16.8 13.2V17" stroke="white" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>LinkedIn</span>
            </a>
          )}
          {info.github && (
            <a
              href={info.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-600 transition-colors hover:text-[#0B0D12] dark:text-zinc-400 dark:hover:text-[#F4F5F7]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-current" aria-hidden="true">
                <path d="M12 2.4C6.7 2.4 2.4 6.7 2.4 12C2.4 16.25 5.15 19.85 8.95 21.1C9.45 21.2 9.65 20.9 9.65 20.6V18.75C6.95 19.35 6.4 17.5 6.4 17.5C5.95 16.35 5.3 16.05 5.3 16.05C4.4 15.45 5.35 15.45 5.35 15.45C6.35 15.5 6.85 16.45 6.85 16.45C7.75 17.95 9.15 17.5 9.7 17.25C9.8 16.6 10.05 16.15 10.35 15.9C8.2 15.65 5.95 14.85 5.95 11.15C5.95 10.1 6.35 9.25 6.95 8.55C6.85 8.3 6.5 7.3 7.05 5.95C7.05 5.95 7.9 5.7 9.7 6.9C10.45 6.7 11.2 6.6 12 6.6C12.8 6.6 13.55 6.7 14.3 6.9C16.1 5.7 16.95 5.95 16.95 5.95C17.5 7.3 17.15 8.3 17.05 8.55C17.65 9.25 18.05 10.1 18.05 11.15C18.05 14.85 15.8 15.65 13.65 15.9C14 16.2 14.3 16.8 14.3 17.75V20.6C14.3 20.9 14.5 21.2 15 21.1C18.85 19.85 21.6 16.25 21.6 12C21.6 6.7 17.3 2.4 12 2.4Z" />
              </svg>
              <span>GitHub</span>
            </a>
          )}
          {info.email && (
            <a
              href={`mailto:${info.email}`}
              className="inline-flex items-center gap-1.5 text-zinc-600 transition-colors hover:text-[#0B0D12] dark:text-zinc-400 dark:hover:text-[#F4F5F7]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#2D3562] dark:text-[#A5B4FC]" aria-hidden="true" />
              <span>Email</span>
            </a>
          )}
          {info.phone && (
            <a
              href={info.phoneHref || `tel:${info.phone}`}
              className="inline-flex items-center gap-1.5 text-zinc-600 transition-colors hover:text-[#0B0D12] dark:text-zinc-400 dark:hover:text-[#F4F5F7]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#0D395C] dark:text-[#7CC4FA]" aria-hidden="true" />
              <span>Phone ({info.phone})</span>
            </a>
          )}
          {info.whatsappUrl && (
            <a
              href={info.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-600 transition-colors hover:text-[#0B0D12] dark:text-zinc-400 dark:hover:text-[#F4F5F7]"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 shrink-0" aria-hidden="true">
                <path
                  d="M12 3C7.05 3 3.05 6.95 3.05 11.85C3.05 13.5 3.5 15.05 4.3 16.4L3 21L7.8 19.75C9.05 20.45 10.5 20.8 12 20.8C16.95 20.8 20.95 16.8 20.95 11.9C20.95 7 16.95 3 12 3Z"
                  fill="#25D366"
                />
                <path
                  d="M9.15 7.95C9 7.6 8.8 7.6 8.6 7.6H8.15C7.95 7.6 7.65 7.7 7.4 8C7.15 8.3 6.5 8.9 6.5 10.15C6.5 11.4 7.4 12.6 7.55 12.8C7.7 13 9.35 15.65 11.95 16.7C14.1 17.55 14.55 17.4 15.05 17.35C15.55 17.3 16.65 16.7 16.85 16.05C17.05 15.4 17.05 14.85 17 14.75C16.95 14.65 16.75 14.55 16.45 14.4C16.15 14.25 14.7 13.55 14.45 13.45C14.2 13.35 14 13.3 13.8 13.6C13.6 13.9 13.05 14.55 12.85 14.75C12.65 14.95 12.5 14.95 12.2 14.8C11.9 14.65 10.95 14.35 9.85 13.35C8.95 12.55 8.35 11.6 8.2 11.3C8.05 11 8.2 10.85 8.35 10.7C8.5 10.55 8.65 10.35 8.8 10.2C8.95 10.05 9 9.9 9.1 9.7C9.2 9.5 9.15 9.35 9.05 9.2C8.95 9.05 8.4 7.6 8.15 7.05"
                  fill="white"
                />
              </svg>
              <span>WhatsApp</span>
            </a>
          )}
          {info.telegramUrl && (
            <a
              href={info.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-600 transition-colors hover:text-[#0B0D12] dark:text-zinc-400 dark:hover:text-[#F4F5F7]"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 shrink-0" aria-hidden="true">
                <circle cx="12" cy="12" r="9.5" fill="#229ED9" />
                <path
                  d="M16.9 7.6L6.4 11.7C5.7 12 5.7 12.4 6.3 12.6L9 13.4L15.2 9.5C15.5 9.3 15.8 9.4 15.5 9.7L10.5 14.2L10.3 17C10.6 17 10.7 16.9 10.9 16.7L12.3 15.3L15.1 17.4C15.6 17.7 16 17.5 16.1 16.9L17.9 8.5C18.1 7.7 17.6 7.3 16.9 7.6Z"
                  fill="white"
                />
              </svg>
              <span>Telegram</span>
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
