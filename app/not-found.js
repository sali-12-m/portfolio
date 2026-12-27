import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-[900px] flex-col items-center px-5 py-24 text-center sm:px-8 sm:py-32">
      <div className="mb-4 font-mono text-xs text-[#572153] dark:text-[#E0A3D8]">
        Error 404
      </div>

      <svg
        width="120"
        height="52"
        viewBox="0 0 120 52"
        fill="none"
        aria-hidden="true"
        className="mb-6 text-[#0B0D12] dark:text-[#F4F5F7]"
      >
        <circle cx="28" cy="26" r="16" stroke="currentColor" strokeWidth="1.5" />
        <line
          x1="48"
          y1="26"
          x2="72"
          y2="26"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <rect x="76" y="10" width="32" height="32" rx="6" stroke="#2D3562" strokeWidth="1.5" />
      </svg>

      <h1 className="font-display text-4xl font-bold tracking-tight text-[#0B0D12] dark:text-[#F4F5F7] sm:text-5xl">
        This page stepped out of frame.
      </h1>
      <p className="mt-4 max-w-md text-base text-zinc-600 dark:text-zinc-400">
        The link you followed may have moved or no longer exists. Head back home or browse the
        projects archive.
      </p>

      <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-[#2D3562] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#572153] dark:hover:bg-[#36407A]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return home</span>
        </Link>
        <Link
          href="/projects"
          className="rounded-lg border border-zinc-300 px-6 py-3 text-sm font-semibold text-[#0B0D12] transition-colors hover:border-[#0B0D12] dark:border-zinc-700 dark:text-[#F4F5F7] dark:hover:border-[#F4F5F7]"
        >
          Browse projects
        </Link>
      </div>
    </section>
  );
}
