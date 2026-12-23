import { site } from "@/data/site";

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-slate-200 bg-white"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <h2
          id="experience-heading"
          className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
        >
          Experience &amp; Education
        </h2>

        <ol className="mt-8 space-y-6 border-l-2 border-slate-200 pl-6">
          {site.experience.map((item) => (
            <li key={item.title} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-brand"
              />
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-brand">
                {item.period}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="text-sm font-medium text-slate-600">{item.organization}</p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                {item.summary}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}