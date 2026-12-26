import Link from "next/link";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="cyber-footer-line w-full border-t border-[#d5dceb] bg-[#f4f6fb]/80 dark:border-[#1d2742] dark:bg-[#050811]/80">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-4 px-6 py-7 font-mono text-[12px] uppercase tracking-[0.06em] text-[#4a5470] dark:text-[#96a3c2] sm:flex-row sm:items-center sm:justify-between">
        <p className="flex flex-wrap items-center gap-2">
          <span>&copy; 2026 SM // BUILT_WITH_NEXT.JS</span>
          <span className="inline-flex items-center gap-1.5 text-[#10b981]">
            <span className="telemetry-pulse h-1.5 w-1.5 rounded-full bg-[#10b981]" aria-hidden="true" />
            SYSTEM: ONLINE
          </span>
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <Link href="/projects" className="transition-colors hover:text-[#14192b] dark:hover:text-[#eef2ff]">
            PROJECTS
          </Link>
          <Link href="/blog" className="transition-colors hover:text-[#14192b] dark:hover:text-[#eef2ff]">
            BLOG
          </Link>
          <Link href="/contact" className="transition-colors hover:text-[#14192b] dark:hover:text-[#eef2ff]">
            CONTACT
          </Link>
          <a
            href={`mailto:${site.email}`}
            className="transition-colors hover:text-[#14192b] dark:hover:text-[#eef2ff]"
          >
            EMAIL
          </a>
        </div>
      </div>
    </footer>
  );
}
