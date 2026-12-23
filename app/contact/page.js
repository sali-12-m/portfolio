import { ArrowUpRight, Mail } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import { site } from "@/data/site";

export const metadata = {
  title: "Contact",
  description: "Get in touch about engineering roles, freelance web work, or collaborations.",
};

export default function ContactPage() {
  const socialLinks = [
    site.linkedin ? { label: "LinkedIn", href: site.linkedin } : null,
    site.github ? { label: "GitHub", href: site.github } : null,
  ].filter(Boolean);

  return (
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
            Contact
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Send a message using the form or reach out directly by email. Messages are validated, saved, and delivered straight to my inbox.
          </p>

          <div className="mt-8 space-y-3">
            <a
              href={`mailto:${site.email}`}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 transition-colors hover:border-brand hover:text-brand dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-teal-400 dark:hover:text-teal-300"
            >
              <span className="inline-flex items-center gap-2.5 truncate">
                <Mail className="h-4 w-4 shrink-0 text-brand dark:text-teal-400" aria-hidden="true" />
                <span className="truncate">{site.email}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            </a>

            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 transition-colors hover:border-brand hover:text-brand dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-teal-400 dark:hover:text-teal-300"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}