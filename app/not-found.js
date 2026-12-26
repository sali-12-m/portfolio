import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-[720px] flex-col items-start justify-center px-6 py-24">
      <span className="rounded-sm border border-[#572153]/30 bg-[#f5eaf4] px-2.5 py-1 font-mono text-[12px] uppercase tracking-[0.06em] text-[#572153] dark:border-[#e0a3d8]/30 dark:bg-[#351433] dark:text-[#e0a3d8]">
        404 // ROUTE_NOT_FOUND
      </span>
      <h1 className="mt-4 text-[40px] font-bold leading-tight tracking-[-0.02em] text-[#14192b] dark:text-[#eef2ff] md:text-[52px]">
        Signal lost.
      </h1>
      <p className="mt-3 max-w-prose text-[16px] leading-relaxed text-[#4a5470] dark:text-[#96a3c2]">
        The requested route does not exist on this server. Verify the URL or return to one of the
        active endpoints below.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="cyber-btn-glow rounded-sm border border-[#2d3562] bg-[#2d3562] px-5 py-2.5 font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#232a4f] dark:border-[#a5b4fc]/40 dark:hover:bg-[#36407a]"
        >
          RETURN_HOME -&gt;
        </Link>
        <Link
          href="/projects"
          className="rounded-sm border border-[#d5dceb] bg-white px-5 py-2.5 font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#14192b] transition-colors hover:border-[#0d395c] dark:border-[#1d2742] dark:bg-[#0c1222] dark:text-[#eef2ff] dark:hover:border-[#7cc4fa]"
        >
          02_PROJECTS
        </Link>
        <Link
          href="/contact"
          className="rounded-sm border border-[#d5dceb] bg-white px-5 py-2.5 font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#14192b] transition-colors hover:border-[#0d395c] dark:border-[#1d2742] dark:bg-[#0c1222] dark:text-[#eef2ff] dark:hover:border-[#7cc4fa]"
        >
          05_CONTACT
        </Link>
      </div>
    </section>
  );
}
