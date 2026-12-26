import Link from "next/link";
import { Mail, User } from "lucide-react";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto max-w-[1120px] px-6 pb-16 pt-14 md:pb-20 md:pt-20"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-6 lg:col-span-7">
          <span
            role="status"
            className="inline-flex items-center gap-2 rounded-sm border border-[#d5dceb] bg-white/90 px-2.5 py-1 font-mono text-[12px] uppercase tracking-[0.06em] text-[#14192b] dark:border-[#1d2742] dark:bg-[#0c1222]/90 dark:text-[#eef2ff]"
          >
            <span className="text-[#4a5470] dark:text-[#96a3c2]">[</span>
            <span className="telemetry-pulse h-2 w-2 rounded-full bg-[#10b981]" aria-hidden="true" />
            <span>STATUS: AVAILABLE_FOR_WORK</span>
            <span className="text-[#4a5470] dark:text-[#96a3c2]">]</span>
          </span>

          <div className="flex flex-col gap-2">
            <p className="font-mono text-[13px] font-medium text-[#0d395c] dark:text-[#7cc4fa]">
              ~/portfolio/sm // full-stack &amp; security
            </p>
            <h1 className="text-[38px] font-bold leading-[1.06] tracking-[-0.02em] text-[#14192b] dark:text-[#eef2ff] md:text-[52px]">
              {site.name}
            </h1>
            <p className="mt-1 max-w-prose text-[18px] leading-[1.65] text-[#4a5470] dark:text-[#96a3c2]">
              {site.pitch}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link
              href="/projects"
              className="cyber-btn-glow inline-flex items-center justify-center rounded-sm border border-[#2d3562] bg-[#2d3562] px-6 py-3 font-mono text-[13px] font-medium uppercase tracking-[0.05em] text-white transition-all hover:bg-[#232a4f] dark:border-[#a5b4fc]/40 dark:hover:bg-[#36407a]"
            >
              VIEW_PROJECTS -&gt;
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-sm border border-[#d5dceb] bg-white/90 px-6 py-3 font-mono text-[13px] font-medium uppercase tracking-[0.05em] text-[#14192b] transition-colors hover:border-[#0d395c] dark:border-[#1d2742] dark:bg-[#0c1222]/90 dark:text-[#eef2ff] dark:hover:border-[#7cc4fa]"
            >
              CONTACT_ME
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 lg:justify-self-end">
          <article className="cyber-corners w-full max-w-[360px] overflow-hidden rounded-md border border-[#d5dceb] bg-white/95 backdrop-blur-md dark:border-[#1d2742] dark:bg-[#0c1222]/95">
            <div className="jewel-gradient h-[2px] w-full" aria-hidden="true" />

            <div className="flex items-center justify-between border-b border-[#d5dceb] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.06em] dark:border-[#1d2742]">
              <span className="text-[#4a5470] dark:text-[#96a3c2]">OPERATOR_ID // SM_01</span>
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#0d395c]/25 bg-[#e6f0f7] px-2 py-0.5 text-[10px] text-[#0d395c] dark:border-[#7cc4fa]/30 dark:bg-[#0e2942] dark:text-[#7cc4fa]">
                <span className="telemetry-pulse h-1.5 w-1.5 rounded-full bg-[#10b981]" aria-hidden="true" />
                AVAILABLE
              </span>
            </div>

            <div className="relative p-3">
              <div className="cyber-corners relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-[#d5dceb] bg-[#e9edf7] dark:border-[#1d2742] dark:bg-[#070b16]">
                <div
                  className="flex h-full w-full flex-col items-center justify-center gap-3 text-[#4a5470]/60 dark:text-[#96a3c2]/40"
                  aria-hidden="true"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#d5dceb] bg-[#dce3f2] dark:border-[#1d2742] dark:bg-[#0f172b]">
                    <User className="h-10 w-10" />
                  </div>
                </div>
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050811]/75 via-[#050811]/25 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.06em] text-[#eef2ff]/90">
                  <span>SALIM_M.WEBP</span>
                  <span>4:5</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-[#d5dceb] px-4 py-2.5 font-mono text-[11px] dark:border-[#1d2742]">
              <span className="uppercase tracking-[0.04em] text-[#4a5470] dark:text-[#96a3c2]">
                ID: <strong className="text-[#14192b] dark:text-[#eef2ff]">SM</strong> // DEV_SEC
              </span>
              <div className="flex items-center gap-1.5">
                <a
                  href={site.github || "https://github.com/sali-12-m"}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-sm border border-[#d5dceb] bg-[#f4f6fb] text-[#4a5470] transition-colors hover:border-[#0d395c] hover:text-[#14192b] dark:border-[#1d2742] dark:bg-[#050811] dark:text-[#96a3c2] dark:hover:border-[#7cc4fa] dark:hover:text-[#eef2ff]"
                >
                  <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                </a>
                <a
                  href={site.linkedin || "https://www.linkedin.com/in/salim-mohammed-a4a159377/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-sm border border-[#d5dceb] bg-[#f4f6fb] text-[#4a5470] transition-colors hover:border-[#0d395c] hover:text-[#14192b] dark:border-[#1d2742] dark:bg-[#050811] dark:text-[#96a3c2] dark:hover:border-[#7cc4fa] dark:hover:text-[#eef2ff]"
                >
                  <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a
                  href={`mailto:${site.email}`}
                  aria-label="Send email"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-sm border border-[#d5dceb] bg-[#f4f6fb] text-[#4a5470] transition-colors hover:border-[#0d395c] hover:text-[#14192b] dark:border-[#1d2742] dark:bg-[#050811] dark:text-[#96a3c2] dark:hover:border-[#7cc4fa] dark:hover:text-[#eef2ff]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#d5dceb] bg-[#f4f6fb] px-4 py-2 font-mono text-[10px] dark:border-[#1d2742] dark:bg-[#050811]">
              <span className="truncate text-[#4a5470] dark:text-[#96a3c2]">
                <strong className="text-[#14192b] dark:text-[#eef2ff]">STACK:</strong> Next.js 16 &middot; MongoDB &middot; Python
              </span>
              <span className="shrink-0 pl-2 text-[#0d395c] dark:text-[#7cc4fa]">201 / 429</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
