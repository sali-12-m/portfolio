"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Download, FileText, Menu, Terminal, X } from "lucide-react";
import DeveloperTerminal from "@/components/ui/DeveloperTerminal";
import Magnetic from "@/components/ui/Magnetic";
import { site } from "@/data/site";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "Writing", href: "/blog" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export default function Navbar({ contacts = null }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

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
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    }

    function handleOpenTerminal() {
      setTerminalOpen(true);
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-dev-terminal", handleOpenTerminal);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-dev-terminal", handleOpenTerminal);
    };
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return undefined;
    }

    const ids = ["about", "projects", "experience", "writing", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-28% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  function isActive(link) {
    if (pathname === "/" && link.sectionId) {
      return activeSection === link.sectionId;
    }
    if (pathname === "/" && link.href === "/blog" && activeSection === "writing") {
      return true;
    }
    if (link.href.startsWith("/#")) return false;
    return pathname === link.href || pathname.startsWith(`${link.href}/`);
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
            const active = isActive(link);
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
          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={() => setTerminalOpen(true)}
              aria-label="Open developer terminal (Ctrl+K)"
              title="Developer terminal (⌘K / Ctrl+K)"
              className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 font-mono text-xs font-medium text-zinc-700 transition-colors hover:border-[#2D3562] hover:text-[#2D3562] dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-[#A5B4FC] dark:hover:text-[#A5B4FC]"
            >
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden lg:inline">⌘K</span>
            </button>
            <ThemeToggle />
            <Magnetic strength={0.2}>
              <a
                href="/api/cv"
                className="group relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-lg border border-[#D5DCEB] bg-white px-3 py-1.5 text-xs font-semibold text-[#14192B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2D3562]/70 hover:shadow-[0_10px_24px_-12px_rgba(45,53,98,0.45)] dark:border-[#1D2742] dark:bg-[#0C1222] dark:text-[#EEF2FF] dark:hover:border-[#7CC4FA]/70 dark:hover:shadow-[0_10px_24px_-12px_rgba(124,196,250,0.3)]"
              >
                <span
                  aria-hidden="true"
                  className="jewel-gradient pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#ECEEF7] text-[#2D3562] transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110 dark:bg-[#1E2447] dark:text-[#A5B4FC]">
                  <FileText className="h-3 w-3" aria-hidden="true" />
                </span>
                <span>Download CV</span>
                <Download
                  className="h-3.5 w-3.5 text-[#0D395C] transition-transform duration-200 group-hover:translate-y-0.5 dark:text-[#7CC4FA]"
                  aria-hidden="true"
                />
              </a>
            </Magnetic>
            <Magnetic strength={0.22}>
              <Link
                href="/#contact"
                className="group inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2D3562] px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#572153] hover:shadow-[0_10px_22px_-10px_rgba(87,33,83,0.6)] dark:hover:bg-[#36407A]"
              >
                <span>Let&apos;s talk</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </Magnetic>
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
                className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#D5DCEB] bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#14192B] dark:border-[#1D2742] dark:bg-[#0C1222] dark:text-[#EEF2FF]"
              >
                <FileText className="h-4 w-4 text-[#2D3562] dark:text-[#A5B4FC]" aria-hidden="true" />
                <span>Download CV</span>
                <Download className="h-3.5 w-3.5 text-[#0D395C] dark:text-[#7CC4FA]" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setTerminalOpen(true);
                }}
                aria-label="Open developer terminal"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-200 px-3.5 py-2.5 font-mono text-sm font-medium text-zinc-700 dark:border-zinc-800 dark:text-zinc-300"
              >
                <Terminal className="h-4 w-4" aria-hidden="true" />
              </button>
              <ThemeToggle showLabel />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <DeveloperTerminal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        contacts={contacts}
      />
    </header>
  );
}
