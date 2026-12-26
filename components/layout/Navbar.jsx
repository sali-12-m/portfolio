"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "01_ABOUT", href: "/#about" },
  { label: "02_PROJECTS", href: "/#projects" },
  { label: "03_EXPERIENCE", href: "/#experience" },
  { label: "04_BLOG", href: "/blog" },
  { label: "05_CONTACT", href: "/#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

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
    if (href === "/#about") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="cyber-header-line sticky top-0 z-50 h-16 w-full border-b border-[#d5dceb] bg-[#f4f6fb]/85 backdrop-blur-md dark:border-[#1d2742] dark:bg-[#050811]/85">
      <div className="mx-auto flex h-full max-w-[1120px] items-center justify-between gap-4 px-6">
        <Link
          href="/"
          className="rounded px-1 font-mono text-base font-bold tracking-tight text-[#14192b] transition-colors hover:text-[#2d3562] dark:text-[#eef2ff] dark:hover:text-[#a5b4fc]"
          onClick={() => setOpen(false)}
        >
          <span className="mr-1 text-[#0d395c] dark:text-[#7cc4fa]">&gt;</span>
          SM.<span className="cursor-blink text-[#572153] dark:text-[#e0a3d8]">_</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-sm px-2.5 py-1 font-mono text-[12px] font-medium uppercase tracking-[0.06em] transition-colors ${
                  active
                    ? "border border-[#0d395c]/30 bg-[#e6f0f7] text-[#0d395c] dark:border-[#7cc4fa]/30 dark:bg-[#0e2942] dark:text-[#7cc4fa]"
                    : "text-[#4a5470] hover:text-[#14192b] dark:text-[#96a3c2] dark:hover:text-[#eef2ff]"
                }`}
              >
                {active ? `[${link.label}]` : link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#d5dceb] bg-white text-[#4a5470] transition-colors hover:border-[#0d395c] hover:text-[#14192b] dark:border-[#1d2742] dark:bg-[#0c1222] dark:text-[#96a3c2] dark:hover:border-[#7cc4fa] dark:hover:text-[#eef2ff] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="border-b border-[#d5dceb] bg-white/95 px-6 py-4 backdrop-blur-md dark:border-[#1d2742] dark:bg-[#0c1222]/95 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`block rounded px-3 py-2 font-mono text-[12px] font-medium uppercase tracking-[0.06em] transition-colors ${
                      active
                        ? "bg-[#e6f0f7] text-[#0d395c] dark:bg-[#0e2942] dark:text-[#7cc4fa]"
                        : "text-[#4a5470] hover:text-[#14192b] dark:text-[#96a3c2] dark:hover:text-[#eef2ff]"
                    }`}
                  >
                    {active ? `[${link.label}]` : link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
