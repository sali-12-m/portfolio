"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Layers, ShieldCheck } from "lucide-react";
import { site } from "@/data/site";

const settle = [0.16, 1, 0.3, 1];

const HERO_TABS = {
  interface: {
    label: "NCC_WEB · App Router",
    meta: "Web Application · Next.js",
    title: "Modular Component Architecture",
    note: "Clean App Router structure built with React, JavaScript, HTML5, and CSS3.",
    rows: [
      { left: "app/layout.js", right: "SSR + Metadata", tag: "Core" },
      { left: "components/*", right: "Modular UI", tag: "React" },
      { left: "Lulu Health BS5", right: "Responsive Grid", tag: "HTML/CSS" },
    ],
  },
  security: {
    label: "POST /api/contact",
    meta: "Backend & Security · Zod + Redis",
    title: "Hardened Contact Pipeline",
    note: "Rate-limited, Zod-validated endpoint backed by MongoDB persistence and Resend.",
    rows: [
      { left: "valid_payload", right: "201 Created", tag: "MongoDB" },
      { left: "invalid_schema", right: "400 Bad Request", tag: "Zod" },
      { left: "rate_limit_hit", right: "429 Limited", tag: "Upstash" },
    ],
  },
  systems: {
    label: "Databases & Linux",
    meta: "Coursework & Lab · SQL + Python",
    title: "Systems & Data Foundations",
    note: "Normalized 3NF Microsoft SQL Server schemas, Java JDBC, Python, and Kali Linux.",
    rows: [
      { left: "Microsoft SQL Server", right: "3NF Relational", tag: "T-SQL" },
      { left: "Java JDBC", right: "PreparedStmt", tag: "Core" },
      { left: "Python & Kali Linux", right: "CLI / CTF", tag: "Practice" },
    ],
  },
};

const HERO_METRICS = [
  { value: "3", label: "Featured engineering case studies" },
  { value: "201 / 429", label: "Zod & Redis guarded contact API" },
  { value: "4", label: "Core engineering & security disciplines" },
  { value: "Next.js 16", label: "App Router & MongoDB stack" },
];

export default function Hero({ avatarUrl = null }) {
  const [activeTab, setActiveTab] = useState("interface");
  const [photoFailed, setPhotoFailed] = useState(false);
  const current = HERO_TABS[activeTab];

  useEffect(() => {
    setPhotoFailed(false);
  }, [avatarUrl]);

  return (
    <section id="home" className="relative overflow-x-clip">
      <div className="mx-auto max-w-[1200px] px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: portrait monogram, identity, editorial headline, CTAs */}
          <div className="flex flex-col justify-between py-2 lg:col-span-7">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: settle }}
                className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-6 dark:border-zinc-800"
              >
                <div className="flex items-center gap-2 text-xs text-[#4A5470] dark:text-[#96A3C2]">
                  <span>{site.location}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span className="font-medium text-[#2D3562] dark:text-[#A5B4FC]">
                    Available for internships &amp; projects
                  </span>
                </div>
                <span className="font-mono text-xs text-[#0D395C] dark:text-[#7CC4FA]">
                  AI &middot; Full-Stack &middot; Security
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.04, ease: settle }}
                className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-7"
              >
                <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-full border border-[#D5DCEB] bg-white ring-1 ring-[#2D3562]/25 ring-offset-4 ring-offset-[#F4F6FB] dark:border-[#1D2742] dark:bg-[#0C1222] dark:ring-[#A5B4FC]/25 dark:ring-offset-[#050811] sm:h-48 sm:w-48 md:h-52 md:w-52">
                  {avatarUrl && !photoFailed ? (
                    <img
                      src={avatarUrl}
                      alt={`Portrait of ${site.name}`}
                      onError={() => setPhotoFailed(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="bg-subtle-grid flex h-full w-full select-none flex-col items-center justify-center text-center">
                      <span className="font-display text-4xl font-bold tracking-tight text-[#2D3562] dark:text-[#EEF2FF] sm:text-5xl md:text-6xl">
                        {site.shortName}
                      </span>
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <div className="font-display text-2xl font-bold tracking-tight text-[#14192B] dark:text-[#EEF2FF] sm:text-3xl">
                    {site.name}
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#0D395C] dark:text-[#7CC4FA] sm:text-base">
                    {site.role}
                  </p>
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1, ease: settle }}
                className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#14192B] dark:text-[#EEF2FF]"
              >
                Building software that feels{" "}
                <span className="font-serif font-normal italic text-[#572153] dark:text-[#E0A3D8]">
                  clean, reliable
                </span>{" "}
                and engineered to last.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16, ease: settle }}
                className="mt-6 max-w-[56ch] text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg"
              >
                {site.pitch}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: settle }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/#projects"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#2D3562] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#232A4F] dark:hover:bg-[#36407A]"
              >
                <span>Explore my work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/#contact"
                className="inline-flex shrink-0 items-center whitespace-nowrap rounded-lg border border-[#D5DCEB] bg-white px-6 py-3 text-sm font-semibold text-[#14192B] transition-colors duration-200 hover:border-[#0D395C] hover:text-[#0D395C] dark:border-[#1D2742] dark:bg-[#0C1222] dark:text-[#EEF2FF] dark:hover:border-[#7CC4FA] dark:hover:text-[#7CC4FA]"
              >
                Contact me
              </Link>
            </motion.div>
          </div>

          {/* Right column: matching-height interactive engineering preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: settle }}
            className="lg:col-span-5"
          >
            <div className="relative flex h-full min-h-[400px] flex-col justify-between overflow-hidden rounded-2xl border border-[#D5DCEB] bg-white p-6 dark:border-[#1D2742] dark:bg-[#0C1222] sm:p-8 lg:min-h-full">
              <div className="jewel-gradient absolute inset-x-0 top-0 h-[3px]" aria-hidden="true" />
              <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-55" />

              <div className="relative z-10 flex items-center justify-between gap-4 border-b border-zinc-200 pb-4 dark:border-zinc-800">
                <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="whitespace-nowrap font-mono">Engineering preview</span>
                </div>
                <div className="flex items-center gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900">
                  {["interface", "security", "systems"].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors ${
                        activeTab === tab
                          ? "text-[#0B0D12] dark:text-[#F4F5F7]"
                          : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                      }`}
                    >
                      {activeTab === tab && (
                        <motion.span
                          layoutId="hero-layer-pill"
                          transition={{ type: "spring", stiffness: 460, damping: 34 }}
                          className="shadow-xs absolute inset-0 rounded-md bg-white dark:bg-zinc-800"
                        />
                      )}
                      <span className="relative z-10">{tab}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative z-10 my-6 flex flex-1 flex-col justify-center">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, ease: settle }}
                  className="overflow-hidden rounded-xl border border-zinc-200 bg-[#F1F3F7] p-5 dark:border-zinc-800 dark:bg-[#12151C]"
                >
                  <div className="flex items-center justify-between border-b border-zinc-200/80 pb-3 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                    <span>{current.label}</span>
                    <span className="inline-flex items-center gap-1 text-[#0D395C] dark:text-[#7CC4FA]">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      Verified
                    </span>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {current.rows.map((row) => (
                      <div
                        key={row.left}
                        className="flex items-center justify-between gap-3 rounded-lg border border-[#D5DCEB]/80 bg-white px-3.5 py-2.5 text-xs dark:border-[#1D2742] dark:bg-[#050811]"
                      >
                        <span className="truncate font-mono text-[#14192B] dark:text-[#EEF2FF]">
                          {row.left}
                        </span>
                        <div className="flex shrink-0 items-center gap-2 font-mono text-[11px]">
                          <span className="text-[#4A5470] dark:text-[#96A3C2]">{row.right}</span>
                          <span className="rounded bg-[#ECEEF7] px-1.5 py-0.5 text-[#2D3562] dark:bg-[#1E2447] dark:text-[#A5B4FC]">
                            {row.tag}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              <div className="relative z-10 flex items-end justify-between gap-4 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                <div className="min-w-0">
                  <div className="mb-1 text-xs text-zinc-500 dark:text-zinc-400">
                    {current.meta}
                  </div>
                  <h3 className="truncate font-display text-base font-semibold text-[#0B0D12] dark:text-[#F4F5F7]">
                    {current.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 max-w-sm text-xs text-zinc-600 dark:text-zinc-400">
                    {current.note}
                  </p>
                </div>

                <Link
                  href="/projects"
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#572153] underline-offset-4 hover:underline dark:text-[#E0A3D8]"
                >
                  <span>Inspect studies</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4-column metrics strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: settle }}
          className="mt-12 grid grid-cols-2 gap-8 border-t border-zinc-200 pt-8 dark:border-zinc-800 sm:mt-16 md:grid-cols-4"
        >
          {HERO_METRICS.map((metric) => (
            <div key={metric.label}>
              <div className="font-display text-2xl font-bold tabular-nums tracking-tight text-[#0B0D12] dark:text-[#F4F5F7] sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 sm:text-sm">
                {metric.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Animated marquee divider ribbon */}
      <div className="overflow-hidden border-y border-zinc-200 bg-white py-3.5 dark:border-zinc-800 dark:bg-[#0E1015]">
        <div className="animate-marquee">
          {[...site.marqueeItems, ...site.marqueeItems, ...site.marqueeItems, ...site.marqueeItems].map(
            (item, index) => (
              <span
                key={`${item}-${index}`}
                className="flex items-center whitespace-nowrap px-6 text-xs font-medium text-zinc-500 dark:text-zinc-400 sm:text-sm"
              >
                <span>{item}</span>
                <span aria-hidden="true" className="ml-12 text-zinc-300 dark:text-zinc-700">
                  /
                </span>
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
