import { Download } from "lucide-react";
import { site } from "@/data/site";

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/50"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2
              id="about-heading"
              className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl"
            >
              About
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {site.bio}
            </p>

            {site.cvUrl && (
              <a
                href={site.cvUrl}
                download
                className="mt-6 inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-brand hover:text-brand dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-teal-400 dark:hover:text-teal-300"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV
              </a>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {site.skills.map((category) => (
              <div
                key={category.group}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900 sm:last:col-span-2 lg:last:col-span-2"
              >
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  {category.group}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}