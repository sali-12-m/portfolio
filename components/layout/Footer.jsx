import Link from "next/link";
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
        <span>
          &copy; {new Date().getFullYear()} {site.name}. Built with Next.js &amp; Tailwind CSS.
        </span>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
          {info.linkedin && (
            <a
              href={info.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-600 transition-colors hover:text-[#0B0D12] dark:text-zinc-400 dark:hover:text-[#F4F5F7]"
            >
              LinkedIn
            </a>
          )}
          {info.github && (
            <a
              href={info.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-600 transition-colors hover:text-[#0B0D12] dark:text-zinc-400 dark:hover:text-[#F4F5F7]"
            >
              GitHub
            </a>
          )}
          {site.codeforces && (
            <a
              href={site.codeforces}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-600 transition-colors hover:text-[#0B0D12] dark:text-zinc-400 dark:hover:text-[#F4F5F7]"
            >
              Codeforces
            </a>
          )}
          {info.email && (
            <a
              href={`mailto:${info.email}`}
              className="text-zinc-600 transition-colors hover:text-[#0B0D12] dark:text-zinc-400 dark:hover:text-[#F4F5F7]"
            >
              Email
            </a>
          )}
          {info.phone && (
            <a
              href={info.phoneHref || `tel:${info.phone}`}
              className="text-zinc-600 transition-colors hover:text-[#0B0D12] dark:text-zinc-400 dark:hover:text-[#F4F5F7]"
            >
              Phone ({info.phone})
            </a>
          )}
          {info.whatsappUrl && (
            <a
              href={info.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-600 transition-colors hover:text-[#0B0D12] dark:text-zinc-400 dark:hover:text-[#F4F5F7]"
            >
              WhatsApp
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
