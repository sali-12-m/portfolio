"use client";

import { Braces, Database, LayoutGrid, ShieldCheck, Wrench } from "lucide-react";

const SKILL_CARDS = [
  {
    title: "Programming Languages",
    icon: Braces,
    items: [
      {
        name: "JavaScript",
        color: "#F7DF1E",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <rect width="24" height="24" rx="3" fill="#F7DF1E" />
            <path
              fill="#111"
              d="M13.8 17.3c.3.6.9 1.1 1.9 1.1 1 0 1.6-.5 1.6-1.2 0-.8-.6-1.1-1.7-1.6l-.6-.3c-1.7-.7-2.8-1.6-2.8-3.5 0-1.7 1.3-3 3.3-3 1.4 0 2.5.5 3.2 1.8l-1.7 1.1c-.4-.7-.8-1-1.5-1s-1.1.4-1.1 1c0 .7.4 1 1.5 1.5l.6.3c2 .9 3.1 1.7 3.1 3.7 0 2.1-1.7 3.3-3.9 3.3-2.2 0-3.6-1-4.3-2.4l1.7-1zm-6.1.2c.3.6.6 1.1 1.3 1.1.7 0 1.1-.3 1.1-1.3V10h2.1v7.4c0 2.2-1.3 3.2-3.2 3.2-1.7 0-2.7-.9-3.2-2l1.9-1.1z"
            />
          </svg>
        ),
      },
      {
        name: "Python",
        color: "#3776AB",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path
              fill="#3776AB"
              d="M11.9 2C8.3 2 8.6 3.5 8.6 3.5v2.7h3.4v.8H6.5S4 6.7 4 10.4s2.2 3.5 2.2 3.5h1.3v-1.7s-.1-2.2 2.1-2.2h3.6s2 0 2-1.9V4.3S15.5 2 11.9 2zm-1.6 1.5a.7.7 0 110 1.4.7.7 0 010-1.4z"
            />
            <path
              fill="#FFD43B"
              d="M12.1 22c3.6 0 3.3-1.5 3.3-1.5v-2.7H12v-.8h5.5s2.5.3 2.5-3.4-2.2-3.5-2.2-3.5h-1.3v1.7s.1 2.2-2.1 2.2h-3.6s-2 0-2 1.9v3.8S8.5 22 12.1 22zm1.6-1.5a.7.7 0 110-1.4.7.7 0 010 1.4z"
            />
          </svg>
        ),
      },
      {
        name: "C++",
        color: "#00599C",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path
              fill="#00599C"
              d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2z"
            />
            <path
              fill="#fff"
              d="M10.6 14.6a2.7 2.7 0 110-5.2c.9 0 1.7.4 2.2 1.1l-1.3.8c-.2-.3-.5-.5-.9-.5-.7 0-1.2.6-1.2 1.2 0 .7.5 1.2 1.2 1.2.4 0 .7-.2.9-.5l1.3.8c-.5.7-1.3 1.1-2.2 1.1zm3.6-2h-.8v-.8h-.8v-.8h.8v-.8h.8v.8h.8v.8h-.8v.8zm2.9 0h-.8v-.8h-.8v-.8h.8v-.8h.8v.8h.8v.8h-.8v.8z"
            />
          </svg>
        ),
      },
      {
        name: "Java",
        color: "#ED8B00",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#ED8B00" strokeWidth="1.9" aria-hidden="true">
            <path d="M5 17h12M6 12h10a3 3 0 000-6H6v6z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10 3c.5 1-.5 1.5 0 2.5M13 3c.5 1-.5 1.5 0 2.5" strokeLinecap="round" />
          </svg>
        ),
      },
    ],
  },
  {
    title: "Frontend Development",
    icon: LayoutGrid,
    items: [
      {
        name: "React",
        color: "#61DAFB",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#61DAFB" strokeWidth="1.6" aria-hidden="true">
            <circle cx="12" cy="12" r="2" fill="#61DAFB" stroke="none" />
            <ellipse cx="12" cy="12" rx="9" ry="3.6" />
            <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
          </svg>
        ),
      },
      {
        name: "Next.js",
        color: "#EEF2FF",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <circle cx="12" cy="12" r="10" fill="#14192b" className="dark:fill-[#EEF2FF]" />
            <path
              d="M8.5 7.5h1.6l5.4 8.1v-5.1h1.5V16h-1.6l-5.4-8.1V16H8.5V7.5z"
              className="fill-[#EEF2FF] dark:fill-[#050811]"
            />
          </svg>
        ),
      },
      {
        name: "Tailwind CSS",
        color: "#38BDF8",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path
              fill="#38BDF8"
              d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z"
            />
          </svg>
        ),
      },
      {
        name: "HTML",
        color: "#E34F26",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path fill="#E34F26" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
            <path
              fill="#fff"
              d="M17.4 7.9H8.7l.2 2.4h8.3l-.6 6.8L12 18.4l-4.6-1.3-.3-3.5h2.3l.2 1.8 2.4.7 2.4-.7.3-2.9H6.8L6.2 5.6h11.4l-.2 2.3z"
            />
          </svg>
        ),
      },
      {
        name: "CSS",
        color: "#1572B6",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path fill="#1572B6" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
            <path
              fill="#fff"
              d="M17.3 7.9l-.2 2.4H9.4l.2 2.2h7.3l-.6 6.6-4.3 1.2-4.3-1.2-.3-3.4h2.3l.2 1.7 2.1.6 2.1-.6.3-2.7H7.2L6.6 5.6h10.9l-.2 2.3z"
            />
          </svg>
        ),
      },
      {
        name: "Bootstrap 5",
        color: "#7952B3",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <rect width="24" height="24" rx="5" fill="#7952B3" />
            <path
              fill="#fff"
              d="M8.5 6.8h4.2c2 0 3.2 1 3.2 2.6 0 1.1-.6 2-1.7 2.3 1.3.2 2.1 1.1 2.1 2.4 0 1.8-1.4 2.9-3.6 2.9H8.5V6.8zm2.1 4h1.9c.9 0 1.4-.4 1.4-1.2s-.5-1.2-1.4-1.2h-1.9v2.4zm0 4.5h2.2c1 0 1.6-.5 1.6-1.4s-.6-1.3-1.6-1.3h-2.2v2.7z"
            />
          </svg>
        ),
      },
    ],
  },
  {
    title: "Backend & Database",
    icon: Database,
    items: [
      {
        name: "Node.js",
        color: "#5FA04E",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path fill="#5FA04E" d="M12 2L3 7v10l9 5 9-5V7l-9-5z" />
            <path fill="#fff" d="M10.8 8.5v5c0 .7-.4 1.1-1.1 1.1-.4 0-.8-.2-1-.5l-.8.7c.4.6 1 1 1.9 1 1.4 0 2.3-.9 2.3-2.3v-5h-1.3z" />
          </svg>
        ),
      },
      {
        name: "MongoDB",
        color: "#47A248",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path
              fill="#47A248"
              d="M12 2c-3.1 4.1-5.8 7.6-5.8 11.7 0 3.3 2.3 5.8 5.3 6.3l.5 2 .5-2c3-.5 5.3-3 5.3-6.3C17.8 9.6 15.1 6.1 12 2z"
            />
          </svg>
        ),
      },
      {
        name: "Mongoose",
        color: "#AA2929",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#CC4B4B" strokeWidth="1.9" aria-hidden="true">
            <path d="M4 15c2-4 6-6 10-6 2 0 4 1 6 3-2 2-5 3-8 3H4z" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        name: "SQL Server",
        color: "#CC2927",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#CC2927" strokeWidth="1.8" aria-hidden="true">
            <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
            <path d="M4.5 5.5v13c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-13" />
            <path d="M4.5 12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8" />
          </svg>
        ),
      },
      {
        name: "Upstash Redis",
        color: "#00E9A3",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#00E9A3" strokeWidth="1.8" aria-hidden="true">
            <path d="M12 3l8 4-8 4-8-4 8-4z" strokeLinejoin="round" />
            <path d="M4 12l8 4 8-4M4 17l8 4 8-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        name: "Zod",
        color: "#3E67B1",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#7CC4FA" strokeWidth="1.8" aria-hidden="true">
            <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z" strokeLinejoin="round" />
            <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
    ],
  },
  {
    title: "Development Tools & Platforms",
    icon: Wrench,
    items: [
      {
        name: "Git",
        color: "#F05032",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#F05032" strokeWidth="2" aria-hidden="true">
            <circle cx="6" cy="6" r="2.2" />
            <circle cx="6" cy="18" r="2.2" />
            <circle cx="18" cy="12" r="2.2" />
            <path d="M6 8.2v7.6M8.2 6h3.3a4 4 0 014 4v-.2" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        name: "GitHub",
        color: "#EEF2FF",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[#14192b] dark:fill-[#EEF2FF]" aria-hidden="true">
            <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.58 9.58 0 0112 6.8c.85 0 1.7.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10.01 10.01 0 0022 12c0-5.52-4.48-10-10-10z" />
          </svg>
        ),
      },
      {
        name: "VS Code",
        color: "#007ACC",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path
              fill="#007ACC"
              d="M17.6 2.2l4.2 2.1v15.4l-4.2 2.1-8.1-7.4L5 17.9 2.2 16V8L5 6.1l4.5 3.5 8.1-7.4zm-.4 5.5l-4.7 4.3 4.7 4.3V7.7zM5.6 10.1v3.8L8 12l-2.4-1.9z"
            />
          </svg>
        ),
      },
      {
        name: "Vercel",
        color: "#EEF2FF",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[#14192b] dark:fill-[#EEF2FF]" aria-hidden="true">
            <path d="M12 3l10 18H2L12 3z" />
          </svg>
        ),
      },
    ],
  },
  {
    title: "Cybersecurity & Security Practice",
    icon: ShieldCheck,
    items: [
      {
        name: "Kali Linux",
        color: "#557C94",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#7CC4FA" strokeWidth="1.9" aria-hidden="true">
            <path d="M4 17l6-5-6-5M12 19h8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        name: "CTF Practice",
        color: "#E0A3D8",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#E0A3D8" strokeWidth="1.9" aria-hidden="true">
            <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z" strokeLinejoin="round" />
          </svg>
        ),
      },
    ],
  },
];

export default function ToolsLearned() {
  return (
    <div className="mt-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#0d395c] dark:text-[#7cc4fa]">
            TOOLS_LEARNED // TECHNOLOGY INDEX
          </span>
          <h2 className="mt-2 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#14192b] dark:text-[#eef2ff] md:text-[32px]">
            Technologies &amp; Stack
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_CARDS.map((card) => {
          const HeaderIcon = card.icon;
          return (
            <section
              key={card.title}
              className="cyber-corners flex flex-col rounded-xl border border-[#d5dceb] bg-white p-6 dark:border-[#1d2742] dark:bg-[#0c1222]"
            >
              <header className="mb-6 flex items-center gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#0d395c]/25 bg-[#e6f0f7] text-[#0d395c] dark:border-[#7cc4fa]/25 dark:bg-[#0e2942] dark:text-[#7cc4fa]">
                  <HeaderIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-[16px] font-bold tracking-[-0.01em] text-[#14192b] dark:text-[#eef2ff]">
                  {card.title}
                </h3>
              </header>

              <div className="grid grid-cols-2 gap-3">
                {card.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center gap-2.5 rounded-lg border border-[#d5dceb] bg-[#f4f6fb] px-3 py-2.5 transition-colors hover:border-[#2d3562]/50 dark:border-[#1d2742] dark:bg-[#050811] dark:hover:border-[#a5b4fc]/50"
                  >
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center">
                      {item.svg}
                    </span>
                    <span className="truncate text-[13px] font-medium text-[#14192b] dark:text-[#eef2ff]">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
