"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Code2, Download } from "lucide-react";
import Magnetic from "@/components/ui/Magnetic";
import { site } from "@/data/site";

const settle = [0.16, 1, 0.3, 1];

export default function About({ codeforces = null }) {
  const [cfStats, setCfStats] = useState(codeforces);

  useEffect(() => {
    setCfStats(codeforces);
  }, [codeforces]);

  useEffect(() => {
    if (cfStats?.solvedCount !== null && cfStats?.solvedCount !== undefined) {
      return undefined;
    }

    let cancelled = false;
    fetch("/api/codeforces")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.stats) {
          setCfStats(data.stats);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [cfStats?.solvedCount]);

  const cfHandle = cfStats?.handle || site.codeforcesHandle || "salimm";
  const cfProfileUrl = cfStats?.profileUrl || site.codeforces;

  return (
    <section
      id="about"
      className="mx-auto max-w-[1200px] border-b border-zinc-200 px-5 py-20 dark:border-zinc-800 sm:px-8 sm:py-24"
      aria-labelledby="about-heading"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0.9, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: settle }}
          className="lg:col-span-5"
        >
          <p className="mb-3 text-xs font-medium text-[#0D395C] dark:text-[#7CC4FA]">
            About
          </p>
          <h2
            id="about-heading"
            className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-[#14192B] dark:text-[#EEF2FF] sm:text-4xl"
          >
            Craft meets systems engineering.
          </h2>
          <div className="mt-6 space-y-4 text-[15px] leading-[1.68] text-zinc-600 dark:text-zinc-400">
            {site.bioParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-zinc-200 pt-6 dark:border-zinc-800">
            <Magnetic>
              <a
                href="/api/cv"
                className="group inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#2D3562] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#572153] hover:shadow-[0_12px_26px_-10px_rgba(87,33,83,0.5)] dark:hover:bg-[#36407A]"
              >
                <Download
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
                <span>Download CV</span>
              </a>
            </Magnetic>
            <span className="inline-flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{site.location}</span>
            </span>
          </div>

          {/* Live Codeforces competitive programming card */}
          <a
            href={cfProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 block rounded-xl border border-[#D5DCEB] bg-white p-4 transition-colors hover:border-[#2D3562] dark:border-[#1D2742] dark:bg-[#0C1222] dark:hover:border-[#A5B4FC]"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#ECEEF7] text-[#2D3562] dark:bg-[#1E2447] dark:text-[#A5B4FC]">
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-[#14192B] dark:text-[#EEF2FF]">
                    Codeforces
                  </div>
                  <div className="font-mono text-[11px] text-[#0D395C] dark:text-[#7CC4FA]">
                    @{cfHandle}
                  </div>
                </div>
              </div>

              <ArrowUpRight
                className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#572153] dark:group-hover:text-[#E0A3D8]"
                aria-hidden="true"
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 border-t border-[#D5DCEB]/70 pt-3 dark:border-[#1D2742]">
              <div>
                <div className="font-display text-xl font-bold tabular-nums text-[#14192B] dark:text-[#EEF2FF]">
                  {cfStats?.solvedCount != null ? cfStats.solvedCount : "—"}
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {cfStats?.firstYear
                    ? `Solved since ${cfStats.firstYear}`
                    : "All-time solved"}
                </div>
              </div>
              <div>
                <div className="font-display text-xl font-bold tabular-nums text-[#14192B] dark:text-[#EEF2FF]">
                  {cfStats?.rating != null ? cfStats.rating : "Unrated"}
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {cfStats?.rank ? cfStats.rank : "Current rating"}
                </div>
              </div>
              <div>
                <div className="font-display text-xl font-bold tabular-nums text-[#14192B] dark:text-[#EEF2FF]">
                  {cfStats?.totalSubmissions != null ? cfStats.totalSubmissions : "—"}
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Total submissions
                </div>
              </div>
            </div>

            {cfStats?.topTags?.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {cfStats.topTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-[#D5DCEB] bg-[#F4F6FB] px-2 py-0.5 font-mono text-[10px] text-[#4A5470] dark:border-[#1D2742] dark:bg-[#050811] dark:text-[#96A3C2]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </a>
        </motion.div>

        <div className="divide-y divide-zinc-200 border-t border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800 lg:col-span-7 lg:border-t-0">
          {site.skillGroups.map((group, index) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0.9, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: index * 0.06, ease: settle }}
              className="group grid grid-cols-1 items-baseline gap-3 rounded-xl px-3 py-6 transition-colors first:pt-6 last:pb-0 hover:bg-white/75 dark:hover:bg-[#0C1222]/65 sm:grid-cols-12 sm:gap-6 lg:first:pt-4"
            >
              <div className="sm:col-span-5">
                <h3 className="font-display text-lg font-semibold text-[#0B0D12] dark:text-[#F4F5F7]">
                  <span className="mr-2.5 font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
                    {group.index}.
                  </span>
                  {group.category}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {group.description}
                </p>
              </div>
              <div className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 sm:col-span-7">
                {group.tools.map((tool, i) => (
                  <span key={tool}>
                    {tool}
                    {i < group.tools.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="mx-2 text-zinc-300 dark:text-zinc-700"
                      >
                        &middot;
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
