"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { site } from "@/data/site";

export default function Experience() {
  const [filter, setFilter] = useState("All");
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const items =
    filter === "All"
      ? site.experience
      : site.experience.filter((item) => item.type === filter);

  return (
    <section
      id="experience"
      className="mx-auto max-w-[1200px] border-b border-zinc-200 px-5 py-20 dark:border-zinc-800 sm:px-8 sm:py-24"
      aria-labelledby="experience-heading"
    >
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="mb-3 text-xs font-medium text-[#0D395C] dark:text-[#7CC4FA]">
            Experience &amp; education
          </p>
          <h2
            id="experience-heading"
            className="font-display text-3xl font-bold tracking-tight text-[#14192B] dark:text-[#EEF2FF] sm:text-4xl"
          >
            Engineering practice &amp; studies.
          </h2>
        </div>

        <div className="inline-flex items-center gap-1 self-start rounded-lg border border-zinc-200/80 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-zinc-900 md:self-auto">
          {["All", "Work", "Education"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                filter === tab
                  ? "text-[#0B0D12] dark:text-[#F4F5F7]"
                  : "text-zinc-600 hover:text-[#0B0D12] dark:text-zinc-400 dark:hover:text-[#F4F5F7]"
              }`}
            >
              {filter === tab && (
                <motion.span
                  layoutId="timeline-filter-pill"
                  transition={{ type: "spring", stiffness: 460, damping: 36 }}
                  className="shadow-xs absolute inset-0 rounded-md bg-white dark:bg-zinc-800"
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          ))}
        </div>
      </div>

      <div ref={containerRef} className="relative pl-6 sm:pl-10">
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-1.5 top-2 w-px bg-zinc-200 dark:bg-zinc-800 sm:left-2.5"
        />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: lineScaleY, transformOrigin: "top" }}
          className="jewel-gradient absolute bottom-2 left-1.5 top-2 -ml-[0.5px] w-[2px] sm:left-2.5"
        />

        <div className="space-y-10 sm:space-y-12">
          <AnimatePresence mode="popLayout">
            {items.map((item, idx) => (
              <motion.div
                layout
                key={item.id || item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.38, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="group relative grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-8"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[22px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#572153] bg-[#F4F6FB] transition-transform duration-200 group-hover:scale-125 dark:border-[#E0A3D8] dark:bg-[#050811] sm:-left-[34px] ${
                    idx === 0 ? "ring-4 ring-[#572153]/15 dark:ring-[#E0A3D8]/20" : ""
                  }`}
                />

                <div className="md:col-span-3">
                  <div className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                    {item.period}
                  </div>
                  <div className="mt-1 text-xs text-zinc-500">
                    {item.type} &middot; {item.location}
                  </div>
                </div>

                <div className="rounded-xl border-b border-zinc-200/80 pb-8 transition-colors last:border-b-0 dark:border-zinc-800/80 md:col-span-9">
                  <h3 className="font-display text-xl font-bold text-[#0B0D12] transition-colors group-hover:text-[#2D3562] dark:text-[#F4F5F7] dark:group-hover:text-[#A5B4FC]">
                    {item.title}
                  </h3>
                  <div className="mt-0.5 text-sm font-medium text-[#0D395C] dark:text-[#7CC4FA]">
                    {item.organization}
                  </div>
                  <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-[15px]">
                    {item.summary}
                  </p>
                  {item.highlights?.length > 0 && (
                    <ul className="mt-3 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                      {item.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-0.5 text-zinc-400 dark:text-zinc-600"
                          >
                            &mdash;
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
