"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

export default function ProjectCover({
  src,
  alt,
  title,
  category,
  slug = "",
  className = "",
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (src && !failed) {
    return (
      <div
        className={`relative flex h-full min-h-[220px] w-full flex-col overflow-hidden bg-[#ECEEF7] dark:bg-[#080D1A] ${className}`}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-[#D5DCEB]/80 bg-white/90 px-3.5 py-2 dark:border-[#1D2742] dark:bg-[#0C1222]/90">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          </div>
          <span className="truncate rounded bg-[#F4F6FB] px-2.5 py-0.5 font-mono text-[10px] text-[#4A5470] dark:bg-[#050811] dark:text-[#96A3C2]">
            {slug ? `/projects/${slug}` : category}
          </span>
          <span className="font-mono text-[10px] text-zinc-400">{category}</span>
        </div>
        <div className="relative flex-1 overflow-hidden bg-zinc-100 dark:bg-zinc-900">
          <img
            src={src}
            alt={alt}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        </div>
      </div>
    );
  }

  const lower = `${slug} ${title}`.toLowerCase();

  if (lower.includes("portfolio") || lower.includes("contact") || lower.includes("api")) {
    const bars = [42, 68, 54, 84, 72, 92, 78];
    const rows = [
      { label: "POST /api/contact · Valid", amt: "201 Created", state: "Zod OK" },
      { label: "Rate Limit · Upstash Redis", amt: "5 req / hr", state: "Active" },
      { label: "Email Delivery · Resend", amt: "MongoDB", state: "Stored" },
    ];

    return (
      <div
        className={`relative flex h-full min-h-[220px] w-full select-none flex-col justify-between overflow-hidden bg-[#ECEEF7] p-5 text-[#14192B] dark:bg-[#080D1A] dark:text-[#EEF2FF] sm:p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative z-10 flex items-center justify-between border-b border-[#D5DCEB] pb-3 dark:border-[#1D2742]">
          <div className="flex items-center gap-2 font-mono text-[11px] text-[#4A5470] dark:text-[#96A3C2]">
            <span>Contact Pipeline</span>
            <span>&middot;</span>
            <span>Telemetry</span>
          </div>
          <span className="font-mono text-[11px] tabular-nums text-[#0D395C] dark:text-[#7CC4FA]">
            Next.js 16
          </span>
        </div>

        <div className="relative z-10 my-4 flex h-24 items-end gap-2 px-1 sm:h-28">
          {bars.map((height, idx) => (
            <motion.div
              key={idx}
              initial={{ scaleY: 0.35, opacity: 0.5 }}
              whileInView={{ scaleY: 1, opacity: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              style={{ height: `${height}%`, transformOrigin: "bottom" }}
              className={`flex-1 rounded-t-sm transition-colors duration-200 ${
                idx === 5
                  ? "bg-[#2D3562] dark:bg-[#A5B4FC]"
                  : idx === 3
                    ? "bg-[#572153] dark:bg-[#E0A3D8]"
                    : "bg-[#0D395C]/35 group-hover:bg-[#0D395C]/60 dark:bg-[#1D2742] dark:group-hover:bg-[#0D395C]"
              }`}
            />
          ))}
        </div>

        <div className="relative z-10 space-y-2 border-t border-[#D5DCEB] pt-3 dark:border-[#1D2742]">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between text-[11px] sm:text-xs">
              <span className="truncate pr-3 text-zinc-600 dark:text-zinc-300">{row.label}</span>
              <div className="flex shrink-0 items-center gap-3 font-mono tabular-nums">
                <span className="font-medium text-[#0B0D12] dark:text-[#F4F5F7]">{row.amt}</span>
                <span className="w-14 text-right text-zinc-500 dark:text-zinc-400">{row.state}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (lower.includes("lulu") || lower.includes("health") || lower.includes("clinical")) {
    const sections = [
      { name: "Bootstrap 5 Grid", detail: "Responsive Breakpoints", badge: "320–1440px" },
      { name: "Mobile Navigation", detail: "Collapsible Drawer", badge: "Active" },
      { name: "Clinical Services", detail: "Preserved Visual Identity", badge: "HTML5/CSS3" },
    ];

    return (
      <div
        className={`relative flex h-full min-h-[220px] w-full select-none items-center justify-center overflow-hidden bg-[#E6F0F7] p-5 text-[#14192B] dark:bg-[#080D1A] dark:text-[#EEF2FF] sm:p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(13,57,92,0.18),transparent_62%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(87,33,83,0.22),transparent_62%)]" />
        <div className="relative z-10 w-full max-w-[290px] rounded-2xl border border-[#D5DCEB] bg-white p-4 shadow-sm transition-transform duration-300 group-hover:-translate-y-1 dark:border-[#1D2742] dark:bg-[#0C1222]">
          <div className="flex items-center justify-between border-b border-[#D5DCEB] pb-3 font-mono text-[10px] text-[#4A5470] dark:border-[#1D2742] dark:text-[#96A3C2]">
            <span>Lulu Health</span>
            <span>Bootstrap 5</span>
          </div>

          <div className="py-3">
            <div className="mb-1 font-mono text-[10px] text-[#0D395C] dark:text-[#7CC4FA]">
              Responsive refactor
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <div className="font-display text-xl font-semibold tracking-tight">Clinical UI</div>
              <div className="truncate text-xs text-[#4A5470] dark:text-[#96A3C2]">Mobile Ready</div>
            </div>
          </div>

          <div className="space-y-2 border-t border-[#D5DCEB] pt-3 dark:border-[#1D2742]">
            {sections.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="min-w-0 pr-2">
                  <div className="truncate font-medium text-[#14192B] dark:text-[#EEF2FF]">
                    {item.name}
                  </div>
                  <div className="truncate text-[10px] text-[#4A5470] dark:text-[#96A3C2]">
                    {item.detail}
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[10px] tabular-nums text-[#572153] dark:text-[#E0A3D8]">
                  {item.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const modules = [
    { id: "01", title: "App Router layout shell", active: true },
    { id: "02", title: "Modular React components", active: false },
    { id: "03", title: "Terminal-first workflow", active: false },
  ];

  return (
    <div
      className={`relative flex h-full min-h-[220px] w-full select-none flex-col justify-between overflow-hidden bg-[#ECEEF7] p-5 text-[#14192B] dark:bg-[#080D1A] dark:text-[#EEF2FF] sm:p-6 ${className}`}
      role="img"
      aria-label={alt}
    >
      <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative z-10 flex items-center justify-between border-b border-[#D5DCEB] pb-3 font-mono text-[11px] text-[#4A5470] dark:border-[#1D2742] dark:text-[#96A3C2]">
        <span>{title}</span>
        <span>{category}</span>
      </div>

      <div className="relative z-10 my-auto grid grid-cols-12 gap-3 py-4">
        <div className="col-span-5 space-y-2 border-r border-[#D5DCEB] pr-3 dark:border-[#1D2742]">
          {modules.map((m) => (
            <div
              key={m.id}
              className={`truncate py-1 text-[11px] ${
                m.active
                  ? "font-medium text-[#2D3562] dark:text-[#A5B4FC]"
                  : "text-[#4A5470] dark:text-[#96A3C2]"
              }`}
            >
              <span className="mr-1.5 font-mono">{m.id}</span>
              {m.title}
            </div>
          ))}
        </div>
        <div className="col-span-7 space-y-2.5 pl-1">
          <div className="font-display text-sm font-semibold">{title}</div>
          <div className="h-2 w-11/12 rounded-sm bg-zinc-300/80 dark:bg-zinc-700/80" />
          <div className="h-2 w-4/5 rounded-sm bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-2 w-9/12 rounded-sm bg-zinc-200 dark:bg-zinc-800" />
          <div className="mt-2 border-t border-zinc-200 pt-2 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
            app/layout.js &middot; Next.js
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-zinc-200 pt-3 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        <span>Modular architecture</span>
        <span>Local build</span>
      </div>
    </div>
  );
}
