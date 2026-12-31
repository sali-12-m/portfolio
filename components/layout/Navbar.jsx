"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "@/data/site";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Writing", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 35,
    restDelta: 0.001,
  });

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  function isActive(href) {
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#D5DCEB]/80 bg-[#F4F6FB]/90 backdrop-blur-md transition-colors duration-300 dark:border-[#1D2742]/80 dark:bg-[#050811]/90">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8 lg:gap-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="shrink-0 whitespace-nowrap font-display text-lg font-bold tracking-tight text-[#14192B] transition-colors hover:text-[#2D3562] dark:text-[#EEF2FF] dark:hover:text-[#A5B4FC]"
        >
          {site.name}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 text-sm font-medium text-[#4A5470] dark:text-[#96A3C2] md:flex lg:gap-7"
        >
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 transition-colors ${
                  active
                    ? "text-[#2D3562] dark:text-[#A5B4FC]"
                    : "hover:text-[#14192B] dark:hover:text-[#EEF2FF]"
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 460, damping: 36 }}
                    className="jewel-gradient absolute -bottom-0.5 left-0 right-0 h-[2px]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden items-center gap-2.5 md:flex">
            <ThemeToggle />
            <a
              href="/api/cv"
              className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-[#D5DCEB] bg-white px-3.5 py-2 text-xs font-semibold text-[#14192B] transition-colors duration-200 hover:border-[#2D3562] hover:text-[#2D3562] dark:border-[#1D2742] dark:bg-[#0C1222] dark:text-[#EEF2FF] dark:hover:border-[#A5B4FC] dark:hover:text-[#A5B4FC]"
            >
              Download CV
            </a>
            <Link
              href="/#contact"
              className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2D3562] px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#572153] dark:hover:bg-[#36407A]"
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D5DCEB] text-[#14192B] dark:border-[#1D2742] dark:text-[#EEF2FF] md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="jewel-gradient pointer-events-none h-[2px]"
      />

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-zinc-200 bg-[#FAFAFB] px-5 py-5 dark:border-zinc-800 dark:bg-[#07080A] md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-zinc-100 py-2.5 text-base font-medium text-[#0B0D12] dark:border-zinc-900 dark:text-[#F4F5F7]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2D3562] px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                <span>Let&apos;s talk</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="/api/cv"
                onClick={() => setOpen(false)}
                className="flex-1 whitespace-nowrap rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#0B0D12] dark:border-zinc-700 dark:bg-zinc-900 dark:text-[#F4F5F7]"
              >
                Download CV
              </a>
              <ThemeToggle showLabel />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
