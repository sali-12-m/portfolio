import { Download } from "lucide-react";
import { site } from "@/data/site";

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1120px] border-t border-[#d5dceb] px-6 py-16 dark:border-[#1d2742]"
      aria-labelledby="about-heading"
    >
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-5 lg:col-span-5">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#0d395c] dark:text-[#7cc4fa]">
              01 // SYSTEM_MODULES
            </span>
            <h2
              id="about-heading"
              className="text-[32px] font-bold leading-[1.2] tracking-[-0.02em] text-[#14192b] dark:text-[#eef2ff]"
            >
              About &amp; Capabilities
            </h2>
            <p className="mt-1 text-[15px] leading-[1.65] text-[#4a5470] dark:text-[#96a3c2]">
              {site.bio}
            </p>
          </div>

          {site.cvUrl && (
            <a
              href="/api/cv"
              className="inline-flex items-center gap-2 rounded border border-[#d5dceb] bg-white px-4 py-2.5 font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#14192b] transition-colors hover:border-[#0d395c] hover:text-[#0d395c] dark:border-[#1d2742] dark:bg-[#0c1222] dark:text-[#eef2ff] dark:hover:border-[#7cc4fa] dark:hover:text-[#7cc4fa]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              DOWNLOAD_CV.PDF
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {site.skills.map((category, index) => (
            <div
              key={category.group}
              className={`cyber-corners rounded-[6px] border border-[#d5dceb] bg-white p-5 dark:border-[#1d2742] dark:bg-[#0c1222] ${
                index === 0 ? "sm:col-span-2" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#d5dceb] pb-2.5 font-mono text-[12px] uppercase tracking-[0.06em] dark:border-[#1d2742]">
                <span className="text-[#0d395c] dark:text-[#7cc4fa]">
                  [{String(index + 1).padStart(2, "0")}] {category.group.toUpperCase()}
                </span>
                <span className="tabular-nums text-[#4a5470] dark:text-[#96a3c2]">
                  {String(category.items.length).padStart(2, "0")}
                </span>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-sm border border-[#d5dceb] bg-[#f4f6fb] px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-[#14192b] dark:border-[#1d2742] dark:bg-[#050811] dark:text-[#eef2ff]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
