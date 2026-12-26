import { site } from "@/data/site";

const dotColors = [
  "bg-[#2d3562] dark:bg-[#a5b4fc]",
  "bg-[#0d395c] dark:bg-[#7cc4fa]",
  "bg-[#572153] dark:bg-[#e0a3d8]",
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-[1120px] border-t border-[#d5dceb] px-6 py-16 dark:border-[#1d2742]"
      aria-labelledby="experience-heading"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#0d395c] dark:text-[#7cc4fa]">
            03 // EXECUTION_LOG
          </span>
          <h2
            id="experience-heading"
            className="mt-2 text-[32px] font-bold leading-[1.2] tracking-[-0.02em] text-[#14192b] dark:text-[#eef2ff]"
          >
            Experience &amp; Education
          </h2>
          <p className="mt-2 text-[14px] leading-[1.6] text-[#4a5470] dark:text-[#96a3c2]">
            Engineering practice, academic foundations, and independent systems work.
          </p>
        </div>

        <ol className="space-y-8 border-l border-[#d5dceb] pl-6 dark:border-[#1d2742] lg:col-span-8">
          {site.experience.map((item, idx) => (
            <li key={item.title} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#f4f6fb] dark:border-[#050811] ${
                  dotColors[idx % dotColors.length]
                }`}
              />
              <p className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#0d395c] dark:text-[#7cc4fa]">
                {item.period}
              </p>
              <h3 className="mt-1 text-[18px] font-semibold text-[#14192b] dark:text-[#eef2ff]">
                {item.title}
              </h3>
              <p className="text-[13px] font-medium text-[#4a5470] dark:text-[#96a3c2]">
                {item.organization}
              </p>
              <p className="mt-2 max-w-2xl text-[14px] leading-[1.65] text-[#4a5470] dark:text-[#96a3c2]">
                {item.summary}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
