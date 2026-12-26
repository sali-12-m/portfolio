import { site } from "@/data/site";

export default function Skills() {
  return (
    <section
      id="skills"
      className="w-full border-b border-editorial-paper-line px-[clamp(1.25rem,4vw,4.5rem)] py-[clamp(4.5rem,8vw,7.5rem)] dark:border-editorial-line"
      aria-labelledby="skills-heading"
    >
      <div className="mb-[clamp(2.5rem,5vw,4rem)] grid grid-cols-1 items-baseline gap-4 lg:grid-cols-[minmax(160px,0.3fr)_minmax(0,1fr)] lg:gap-[clamp(2rem,5vw,5rem)]">
        <span className="font-mono text-[0.8rem] font-medium uppercase tracking-[0.08em] text-editorial-ocean dark:text-[#7cc4fa]">
          02 / Skills
        </span>
        <h2
          id="skills-heading"
          className="text-[clamp(2rem,3.6vw,3.2rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#11162a] dark:text-[#eef2ff]"
        >
          Core technical foundations.
        </h2>
      </div>

      <div className="grid grid-cols-1 border-l border-t border-editorial-paper-line dark:border-editorial-line md:grid-cols-3">
        {site.skills.map((category) => (
          <div
            key={category.group}
            className="border-b border-r border-editorial-paper-line bg-white p-[clamp(1.75rem,3vw,2.5rem)] transition-colors hover:bg-[#eef1f8] dark:border-editorial-line dark:bg-editorial-panel dark:hover:bg-editorial-subtle"
          >
            <h3 className="mb-5 font-mono text-[0.8rem] font-semibold uppercase tracking-[0.08em] text-editorial-indigo dark:text-[#a5b4fc]">
              {category.group}
            </h3>
            <ul className="space-y-3">
              {category.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[1.12rem] font-medium text-[#11162a] dark:text-[#eef2ff]"
                >
                  <span
                    className="h-px w-1.5 bg-editorial-ocean dark:bg-[#7cc4fa]"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
