import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="w-full px-[clamp(1.25rem,4vw,4.5rem)] py-[clamp(4.5rem,8vw,7.5rem)]"
      aria-labelledby="contact-heading"
    >
      <div className="mb-[clamp(2.5rem,5vw,4rem)] grid grid-cols-1 items-baseline gap-4 lg:grid-cols-[minmax(160px,0.3fr)_minmax(0,1fr)] lg:gap-[clamp(2rem,5vw,5rem)]">
        <span className="font-mono text-[0.8rem] font-medium uppercase tracking-[0.08em] text-editorial-ocean dark:text-[#7cc4fa]">
          05 / Contact
        </span>
        <h2
          id="contact-heading"
          className="text-[clamp(2rem,3.6vw,3.2rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#11162a] dark:text-[#eef2ff]"
        >
          Let&apos;s build something meaningful.
        </h2>
      </div>

      <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:gap-[clamp(2.5rem,5vw,5rem)]">
        <div>
          <h3 className="max-w-[18ch] text-[clamp(1.85rem,3.2vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#11162a] dark:text-[#eef2ff]">
            Open to internships, collaborations, and projects.
          </h3>
          <p className="mt-5 max-w-[50ch] text-base leading-relaxed text-[#4b5571] dark:text-[#96a3c2]">
            Have a question, opportunity, or idea you would like to discuss? Reach out directly
            by email or through the contact form and I will respond as soon as possible.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded border border-editorial-indigo bg-editorial-indigo px-6 py-3.5 font-mono text-[0.84rem] font-medium tracking-[0.03em] text-[#f4f6ff] transition-all hover:-translate-y-0.5 hover:bg-editorial-indigo-hover dark:hover:border-[#a5b4fc] dark:hover:bg-[#36407a]"
            >
              Send an Email
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded border border-[#bcc5db] bg-white px-6 py-3.5 font-mono text-[0.84rem] font-medium tracking-[0.03em] text-[#11162a] transition-all hover:-translate-y-0.5 hover:border-editorial-indigo hover:text-editorial-indigo dark:border-editorial-line-strong dark:bg-editorial-panel dark:text-[#eef2ff] dark:hover:border-[#a5b4fc] dark:hover:text-[#a5b4fc]"
            >
              Contact Form
            </Link>
          </div>
        </div>

        <div className="border-t border-editorial-paper-line dark:border-editorial-line">
          <a
            href={`mailto:${site.email}`}
            className="flex items-center justify-between gap-4 border-b border-editorial-paper-line py-4 transition-all hover:pl-2 hover:text-editorial-indigo dark:border-editorial-line dark:hover:text-[#a5b4fc]"
          >
            <span className="font-mono text-[0.76rem] uppercase tracking-[0.06em] text-[#6c7794] dark:text-[#6d7b9e]">
              Email
            </span>
            <span className="text-[0.98rem] font-medium">{site.email}</span>
          </a>

          {site.github && (
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 border-b border-editorial-paper-line py-4 transition-all hover:pl-2 hover:text-editorial-indigo dark:border-editorial-line dark:hover:text-[#a5b4fc]"
            >
              <span className="font-mono text-[0.76rem] uppercase tracking-[0.06em] text-[#6c7794] dark:text-[#6d7b9e]">
                GitHub
              </span>
              <span className="inline-flex items-center gap-1 text-[0.98rem] font-medium">
                github.com/sali-12-m
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          )}

          {site.linkedin && (
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 border-b border-editorial-paper-line py-4 transition-all hover:pl-2 hover:text-editorial-indigo dark:border-editorial-line dark:hover:text-[#a5b4fc]"
            >
              <span className="font-mono text-[0.76rem] uppercase tracking-[0.06em] text-[#6c7794] dark:text-[#6d7b9e]">
                LinkedIn
              </span>
              <span className="inline-flex items-center gap-1 text-[0.98rem] font-medium">
                {site.name}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          )}

          <div className="flex items-center justify-between gap-4 border-b border-editorial-paper-line py-4 dark:border-editorial-line">
            <span className="font-mono text-[0.76rem] uppercase tracking-[0.06em] text-[#6c7794] dark:text-[#6d7b9e]">
              Location
            </span>
            <span className="text-[0.98rem] font-medium text-[#11162a] dark:text-[#eef2ff]">
              {site.location}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
