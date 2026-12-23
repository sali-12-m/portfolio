import Link from "next/link";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 text-sm text-slate-600 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>
          © {new Date().getFullYear()} {site.name}. Built with Next.js &amp; Tailwind CSS.
        </p>
        <div className="flex items-center gap-5">
          <Link href="/projects" className="transition-colors hover:text-brand dark:hover:text-teal-400">
            Projects
          </Link>
          <Link href="/blog" className="transition-colors hover:text-brand dark:hover:text-teal-400">
            Blog
          </Link>
          <Link href="/contact" className="transition-colors hover:text-brand dark:hover:text-teal-400">
            Contact
          </Link>
          <a
            href={`mailto:${site.email}`}
            className="transition-colors hover:text-brand dark:hover:text-teal-400"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}