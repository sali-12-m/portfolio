import { site } from "@/data/site";

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/50"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <h2
          id="experience-heading"
          className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl"
        >
          Experience &amp; Education
        </h2>

        <ol className="mt-8 space-y-6 border-l-2 border-slate-200 pl-6 dark:border-slate-800">
          {site.experience.map((item) => (
            <li key={item.title} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-brand dark:border-slate-950 dark:bg-teal-400"
              />
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-brand dark:text-teal-400">
                {item.period}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
                {item.title}
              </h3>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                {item.organization}
              </p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.summary}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}