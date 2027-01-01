"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const settle = [0.16, 1, 0.3, 1];

const TOOL_FRAMES = [
  {
    id: "frontend",
    index: "01",
    title: "Frontend",
    subtitle: "Responsive interfaces, routing, and modular UI components.",
    tools: [
      {
        id: "react",
        name: "React",
        role: "UI Library",
        detail: "Modular component boundaries, hooks, and interactive client views.",
        svg: (
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <circle cx="12" cy="12" r="2.2" fill="#087EA4" className="dark:fill-[#61DAFB]" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#087EA4" className="dark:stroke-[#61DAFB]" strokeWidth="1.5" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#087EA4" className="dark:stroke-[#61DAFB]" strokeWidth="1.5" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#087EA4" className="dark:stroke-[#61DAFB]" strokeWidth="1.5" transform="rotate(120 12 12)" />
          </svg>
        ),
      },
      {
        id: "nextjs",
        name: "Next.js 16",
        role: "Framework",
        detail: "App Router, Server Components, ISR, and API routes powering this portfolio.",
        svg: (
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <circle cx="12" cy="12" r="9.5" className="fill-[#0B0D12] dark:fill-[#F4F5F7]" />
            <path d="M8.5 16V8L16.5 18.2" className="stroke-white dark:stroke-[#0B0D12]" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15.2 8V13.2" className="stroke-white dark:stroke-[#0B0D12]" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: "javascript",
        name: "JavaScript",
        role: "Core Web",
        detail: "Modern ES modules, client interactions, and browser DOM APIs.",
        svg: (
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E" />
            <path d="M10.8 10.5V15.3C10.8 16.4 10.1 17.1 9 17.1C8.3 17.1 7.8 16.8 7.5 16.3" stroke="#18181B" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M17.2 11.6C16.8 10.9 16.1 10.5 15.2 10.5C14.1 10.5 13.3 11.2 13.3 12.1C13.3 13.8 17.5 13.1 17.5 15.2C17.5 16.3 16.6 17.1 15.2 17.1C14.2 17.1 13.4 16.6 13 15.9" stroke="#18181B" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        role: "Styling",
        detail: "Utility-first responsive grids, dark mode pairing, and crisp spacing.",
        svg: (
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <path
              d="M12 6.5C9.2 6.5 7.5 7.9 6.8 10.6C7.8 9.2 9 8.7 10.3 9C11.1 9.2 11.7 9.8 12.3 10.4C13.3 11.4 14.4 12.5 16.8 12.5C19.6 12.5 21.3 11.1 22 8.4C21 9.8 19.8 10.3 18.5 10C17.7 9.8 17.1 9.2 16.5 8.6C15.5 7.6 14.4 6.5 12 6.5ZM7.2 12.5C4.4 12.5 2.7 13.9 2 16.6C3 15.2 4.2 14.7 5.5 15C6.3 15.2 6.9 15.8 7.5 16.4C8.5 17.4 9.6 18.5 12 18.5C14.8 18.5 16.5 17.1 17.2 14.4C16.2 15.8 15 16.3 13.7 16C12.9 15.8 12.3 15.2 11.7 14.6C10.7 13.6 9.6 12.5 7.2 12.5Z"
              fill="#0EA5E9"
            />
          </svg>
        ),
      },
      {
        id: "html5",
        name: "HTML5 & CSS3",
        role: "Foundations",
        detail: "Semantic markup, accessible landmarks, and clean layout fundamentals.",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path fill="#E34F26" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
            <path fill="#fff" d="M17.4 7.9H8.7l.2 2.4h8.3l-.6 6.8L12 18.4l-4.6-1.3-.3-3.5h2.3l.2 1.8 2.4.7 2.4-.7.3-2.9H6.8L6.2 5.6h11.4l-.2 2.3z" />
          </svg>
        ),
      },
      {
        id: "bootstrap",
        name: "Bootstrap 5",
        role: "Responsive",
        detail: "Used to refactor Lulu Health clinical services with mobile navigation.",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <rect width="24" height="24" rx="5" fill="#7952B3" />
            <path fill="#fff" d="M8.5 6.8h4.2c2 0 3.2 1 3.2 2.6 0 1.1-.6 2-1.7 2.3 1.3.2 2.1 1.1 2.1 2.4 0 1.8-1.4 2.9-3.6 2.9H8.5V6.8zm2.1 4h1.9c.9 0 1.4-.4 1.4-1.2s-.5-1.2-1.4-1.2h-1.9v2.4zm0 4.5h2.2c1 0 1.6-.5 1.6-1.4s-.6-1.3-1.6-1.3h-2.2v2.7z" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "backend",
    index: "02",
    title: "Backend & Data",
    subtitle: "Validated API endpoints, rate limiting, and database persistence.",
    tools: [
      {
        id: "nodejs",
        name: "Node.js",
        role: "Runtime",
        detail: "Server-side Next.js API routes, authentication, and data handlers.",
        svg: (
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <path d="M12 2.5L20 7.1V16.9L12 21.5L4 16.9V7.1L12 2.5Z" fill="#339933" fillOpacity="0.16" stroke="#339933" strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M9.5 15V9.2L14.5 14.8V9" stroke="#2B8A2B" className="dark:stroke-[#5CB85C]" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        id: "express",
        name: "Express.js",
        role: "Backend",
        detail: "Minimal REST API routing, custom middleware pipelines, and server endpoints.",
        svg: (
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <path
              d="M4.2 12.2H10.6C10.6 9.8 9.2 8.2 7.3 8.2C5.2 8.2 3.8 9.9 3.8 12.2C3.8 14.6 5.3 16.2 7.5 16.2C9 16.2 10 15.5 10.4 14.6"
              className="stroke-[#0B0D12] dark:stroke-[#F4F5F7]"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M13.2 8.4L19.6 16M19.6 8.4L13.2 16"
              className="stroke-[#0B0D12] dark:stroke-[#F4F5F7]"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        ),
      },
      {
        id: "mongodb",
        name: "MongoDB",
        role: "NoSQL DB",
        detail: "Document storage via Mongoose for projects, blog posts, stats, and messages.",
        svg: (
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <path d="M12 2.8C12 2.8 17.5 7.4 17.5 13.1C17.5 16.9 14.9 19.4 12 20.8C9.1 19.4 6.5 16.9 6.5 13.1C6.5 7.4 12 2.8 12 2.8Z" fill="#00684A" fillOpacity="0.16" stroke="#00684A" className="dark:stroke-[#00ED64]" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M12 6.5V21.2" stroke="#00684A" className="dark:stroke-[#00ED64]" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: "mssql",
        name: "SQL Server",
        role: "Relational",
        detail: "Normalized 3NF database design, foreign keys, and multi-table queries.",
        svg: (
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <ellipse cx="12" cy="6.5" rx="7.5" ry="3" fill="#CC2927" fillOpacity="0.18" stroke="#CC2927" className="dark:stroke-[#F87171]" strokeWidth="1.6" />
            <path d="M4.5 6.5V12C4.5 13.66 7.86 15 12 15C16.14 15 19.5 13.66 19.5 12V6.5" stroke="#CC2927" className="dark:stroke-[#F87171]" strokeWidth="1.6" />
            <path d="M4.5 12V17.5C4.5 19.16 7.86 20.5 12 20.5C16.14 20.5 19.5 19.16 19.5 17.5V12" stroke="#CC2927" className="dark:stroke-[#F87171]" strokeWidth="1.6" />
          </svg>
        ),
      },
      {
        id: "zod",
        name: "Zod",
        role: "Validation",
        detail: "Strict runtime schema validation for contact submissions and admin CRUD.",
        svg: (
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <path d="M5.5 6.5L12 3.2L18.5 6.5L12 20.8L5.5 6.5Z" fill="#3E67B1" fillOpacity="0.18" stroke="#3E67B1" className="dark:stroke-[#78A1F5]" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M8.5 10.5H15.5L9.5 15H14.5" stroke="#3E67B1" className="dark:stroke-[#78A1F5]" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        id: "redis",
        name: "Upstash Redis",
        role: "Rate Limit",
        detail: "Sliding-window IP rate limiting (5 req/hr) on public contact endpoints.",
        svg: (
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <path d="M12 3l8 4-8 4-8-4 8-4z" stroke="#0F766E" className="dark:stroke-teal-400" strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M4 12l8 4 8-4M4 17l8 4 8-4" stroke="#0F766E" className="dark:stroke-teal-400" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        id: "resend",
        name: "Resend",
        role: "Email API",
        detail: "Transactional inquiry delivery paired with MongoDB message auditing.",
        svg: (
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <rect x="2.5" y="2.5" width="19" height="19" rx="5" className="fill-[#0B0D12] dark:fill-[#F4F5F7]" />
            <path
              d="M8.5 17V7H12.8C14.7 7 15.8 8 15.8 9.7C15.8 11.3 14.7 12.3 12.9 12.4L16 17H13.6L10.8 12.6H10.5V17H8.5ZM10.5 10.9H12.6C13.5 10.9 13.9 10.4 13.9 9.7C13.9 9 13.5 8.6 12.6 8.6H10.5V10.9Z"
              className="fill-white dark:fill-[#0B0D12]"
            />
          </svg>
        ),
      },
    ],
  },
  {
    id: "languages",
    index: "03",
    title: "Programming & Core",
    subtitle: "Problem solving, algorithms, and systems programming fundamentals.",
    tools: [
      {
        id: "python",
        name: "Python",
        role: "Scripting & AI",
        detail: "Algorithmic problem solving, automation scripts, and data exploration.",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path fill="#3776AB" d="M11.9 2C8.3 2 8.6 3.5 8.6 3.5v2.7h3.4v.8H6.5S4 6.7 4 10.4s2.2 3.5 2.2 3.5h1.3v-1.7s-.1-2.2 2.1-2.2h3.6s2 0 2-1.9V4.3S15.5 2 11.9 2zm-1.6 1.5a.7.7 0 110 1.4.7.7 0 010-1.4z" />
            <path fill="#FFD43B" d="M12.1 22c3.6 0 3.3-1.5 3.3-1.5v-2.7H12v-.8h5.5s2.5.3 2.5-3.4-2.2-3.5-2.2-3.5h-1.3v1.7s.1 2.2-2.1 2.2h-3.6s-2 0-2 1.9v3.8S8.5 22 12.1 22zm1.6-1.5a.7.7 0 110-1.4.7.7 0 010 1.4z" />
          </svg>
        ),
      },
      {
        id: "cpp",
        name: "C++",
        role: "Systems",
        detail: "Memory-aware programming, data structures, and computational fundamentals.",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path fill="#00599C" d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2z" />
            <path fill="#fff" d="M10.6 14.6a2.7 2.7 0 110-5.2c.9 0 1.7.4 2.2 1.1l-1.3.8c-.2-.3-.5-.5-.9-.5-.7 0-1.2.6-1.2 1.2 0 .7.5 1.2 1.2 1.2.4 0 .7-.2.9-.5l1.3.8c-.5.7-1.3 1.1-2.2 1.1zm3.6-2h-.8v-.8h-.8v-.8h.8v-.8h.8v.8h.8v.8h-.8v.8zm2.9 0h-.8v-.8h-.8v-.8h.8v-.8h.8v.8h.8v.8h-.8v.8z" />
          </svg>
        ),
      },
      {
        id: "java",
        name: "Java (JDBC)",
        role: "Enterprise",
        detail: "Parameterized JDBC data-access layers and relational desktop/CLI apps.",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#ED8B00" strokeWidth="1.9" aria-hidden="true">
            <path d="M5 17h12M6 12h10a3 3 0 000-6H6v6z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10 3c.5 1-.5 1.5 0 2.5M13 3c.5 1-.5 1.5 0 2.5" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: "problem-solving",
        name: "Problem Solving",
        role: "First Principles",
        detail: "Breaking complex software and security problems into clean, testable steps.",
        svg: (
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <circle cx="12" cy="12" r="9" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.7" />
            <path d="M9 12l2 2 4-4" className="stroke-[#1D4ED8] dark:stroke-[#60A5FA]" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "tooling",
    index: "04",
    title: "Tools & Security",
    subtitle: "Linux development workflows, version control, and security practice.",
    tools: [
      {
        id: "kali",
        name: "Kali Linux",
        role: "OS & Security",
        detail: "Daily terminal-driven workflow alongside CTF and OSINT security practice.",
        svg: (
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="5" fill="#2673DD" fillOpacity="0.14" stroke="#2673DD" className="dark:stroke-[#38BDF8]" strokeWidth="1.5" />
            <path
              d="M6.5 8.2C8.8 6.4 12.2 6.6 14.2 8.2C15.5 9.2 15.8 10.6 14.6 11.4C13.5 12.1 11.6 11.7 10.8 12.7C10.1 13.5 11.1 14.7 13.1 15.3C14.8 15.8 16.5 16.3 17.6 17.6C15.2 17.3 12.8 16.6 10.6 15.3C8.4 14 7.3 12.1 8.4 10.6C9.2 9.5 10.8 9.4 11.9 9.1C10.4 8.5 8.4 8.4 6.5 8.2Z"
              fill="#2673DD"
              className="dark:fill-[#38BDF8]"
            />
          </svg>
        ),
      },
      {
        id: "burpsuite",
        name: "Burp Suite",
        role: "Web Security",
        detail: "Intercepting HTTP traffic, replaying requests with Repeater, and auditing web flaws.",
        svg: (
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="5" fill="#FF6633" />
            <path
              d="M12 4.5V7.4L7.4 11H12V13.1H16.6L12 16.7V19.5"
              stroke="white"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ),
      },
      {
        id: "portswigger",
        name: "PortSwigger",
        role: "Web Sec Labs",
        detail: "Web Security Academy labs practicing OWASP vulnerabilities, auth bypasses, and defenses.",
        svg: (
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <circle cx="12" cy="12" r="9.5" fill="#FF6633" fillOpacity="0.14" stroke="#FF6633" strokeWidth="1.6" />
            <path
              d="M6.8 15.8V8.2H9.6C11 8.2 11.8 9 11.8 10.3C11.8 11.6 11 12.4 9.6 12.4H8.4V15.8H6.8ZM8.4 11H9.5C10.1 11 10.4 10.7 10.4 10.3C10.4 9.8 10.1 9.6 9.5 9.6H8.4V11Z"
              fill="#FF6633"
            />
            <path
              d="M17.2 9.6C16.7 9.3 16 9.2 15.5 9.2C14.7 9.2 14.3 9.5 14.3 10C14.3 11.2 17.5 11 17.5 13.5C17.5 15 16.4 15.9 14.7 15.9C13.8 15.9 13 15.6 12.5 15.2L13.1 14C13.6 14.3 14.2 14.5 14.8 14.5C15.5 14.5 15.9 14.2 15.9 13.7C15.9 12.4 12.7 12.7 12.7 10.2C12.7 8.9 13.7 8 15.4 8C16.2 8 17 8.2 17.6 8.5L17.2 9.6Z"
              fill="#FF6633"
            />
          </svg>
        ),
      },
      {
        id: "htb",
        name: "Hack The Box",
        role: "CTF & Labs",
        detail: "Hands-on offensive security labs covering enumeration, web exploits, and Linux priv-esc.",
        svg: (
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="5" fill="#141D2B" />
            <path d="M12 5L18 8.5L12 12L6 8.5L12 5Z" fill="#9FEF00" fillOpacity="0.32" />
            <path
              d="M12 5L18 8.5V15.5L12 19L6 15.5V8.5L12 5Z"
              stroke="#9FEF00"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M6.4 8.7L12 12L17.6 8.7M12 12V18.6"
              stroke="#9FEF00"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ),
      },
      {
        id: "git",
        name: "Git",
        role: "Versioning",
        detail: "Clean commit histories, branching workflows, and incremental releases.",
        svg: (
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <rect x="5" y="5" width="14" height="14" rx="2.5" transform="rotate(45 12 12)" fill="#F05032" fillOpacity="0.14" stroke="#F05032" strokeWidth="1.6" />
            <circle cx="9.6" cy="9.6" r="1.4" fill="#F05032" />
            <circle cx="14.4" cy="14.4" r="1.4" fill="#F05032" />
            <circle cx="14.4" cy="9.6" r="1.4" fill="#F05032" />
          </svg>
        ),
      },
      {
        id: "github",
        name: "GitHub",
        role: "Collaboration",
        detail: "Repository hosting, pull requests, and open-source project tracking.",
        svg: (
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <path d="M12 2.8C6.9 2.8 2.8 6.9 2.8 12C2.8 16.1 5.4 19.5 9.1 20.7C9.6 20.8 9.8 20.5 9.8 20.2V18.4C7.2 19 6.7 17.2 6.7 17.2C6.3 16.1 5.7 15.8 5.7 15.8C4.8 15.2 5.7 15.2 5.7 15.2C6.7 15.3 7.2 16.2 7.2 16.2C8 17.6 9.4 17.2 9.9 17C10 16.4 10.2 16 10.5 15.7C8.4 15.5 6.3 14.7 6.3 11.1C6.3 10.1 6.7 9.3 7.3 8.6C7.2 8.4 6.9 7.4 7.4 6.1C7.4 6.1 8.2 5.8 9.8 7C10.5 6.8 11.2 6.7 12 6.7C12.8 6.7 13.5 6.8 14.2 7C15.8 5.8 16.6 6.1 16.6 6.1C17.1 7.4 16.8 8.4 16.7 8.6C17.3 9.3 17.7 10.1 17.7 11.1C17.7 14.7 15.5 15.5 13.4 15.7C13.8 16 14.1 16.6 14.1 17.5V20.2C14.1 20.5 14.3 20.8 14.8 20.7C18.5 19.5 21.2 16.1 21.2 12C21.2 6.9 17.1 2.8 12 2.8Z" className="fill-[#0B0D12] dark:fill-[#F4F5F7]" />
          </svg>
        ),
      },
      {
        id: "vscode",
        name: "VS Code",
        role: "Editor",
        detail: "Primary development environment for full-stack JavaScript and Python.",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path fill="#007ACC" d="M17.6 2.2l4.2 2.1v15.4l-4.2 2.1-8.1-7.4L5 17.9 2.2 16V8L5 6.1l4.5 3.5 8.1-7.4zm-.4 5.5l-4.7 4.3 4.7 4.3V7.7zM5.6 10.1v3.8L8 12l-2.4-1.9z" />
          </svg>
        ),
      },
      {
        id: "vercel",
        name: "Vercel",
        role: "Deployment",
        detail: "Next.js production builds, environment management, and edge routing.",
        svg: (
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path className="fill-[#0B0D12] dark:fill-[#F4F5F7]" d="M12 3l10 18H2L12 3z" />
          </svg>
        ),
      },
    ],
  },
];

export default function ToolsLearned() {
  const [selectedByFrame, setSelectedByFrame] = useState({
    frontend: "nextjs",
    backend: "mongodb",
    languages: "python",
    tooling: "kali",
  });
  const [hoveredByFrame, setHoveredByFrame] = useState({});

  function handleSelect(frameId, toolId) {
    setSelectedByFrame((prev) => ({ ...prev, [frameId]: toolId }));
  }

  function handleHover(frameId, toolId) {
    setHoveredByFrame((prev) => ({ ...prev, [frameId]: toolId }));
  }

  return (
    <section
      id="skills"
      className="mx-auto max-w-[1200px] border-b border-zinc-200 px-5 py-20 dark:border-zinc-800 sm:px-8 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0.9, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.5, ease: settle }}
        className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"
      >
        <div>
          <p className="mb-3 text-xs font-medium text-[#0D395C] dark:text-[#7CC4FA]">
            Tools &amp; stack
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#14192B] dark:text-[#EEF2FF] sm:text-4xl">
            Technologies organized by discipline.
          </h2>
        </div>
        <p className="max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
          Hover or select any tool inside a frame to see how I use it across projects and coursework.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 sm:gap-7 lg:grid-cols-2">
        {TOOL_FRAMES.map((frame, frameIdx) => {
          const displayedId = hoveredByFrame[frame.id] ?? selectedByFrame[frame.id];
          const activeTool =
            frame.tools.find((t) => t.id === displayedId) ?? frame.tools[0];
          const selectedToolId =
            frame.tools.find((t) => t.id === selectedByFrame[frame.id])?.id ??
            frame.tools[0].id;

          return (
            <motion.div
              key={frame.id}
              initial={{ opacity: 0.9, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.48, delay: frameIdx * 0.06, ease: settle }}
              onMouseLeave={() => handleHover(frame.id, null)}
              className="group/frame relative flex flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-[#D5DCEB] bg-white p-6 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[#2D3562]/60 hover:shadow-[0_16px_36px_-22px_rgba(45,53,98,0.28)] dark:border-[#1D2742] dark:bg-[#0C1222] dark:hover:border-[#A5B4FC]/50 dark:hover:shadow-[0_16px_36px_-22px_rgba(124,196,250,0.2)] sm:p-7"
            >
              <span
                aria-hidden="true"
                className="jewel-gradient pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-0 transition-opacity duration-300 group-hover/frame:opacity-100"
              />

              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[#D5DCEB] pb-4 dark:border-[#1D2742]">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#14192B] dark:text-[#EEF2FF]">
                      <span className="mr-2.5 font-mono text-xs tabular-nums text-[#572153] dark:text-[#E0A3D8]">
                        {frame.index}.
                      </span>
                      {frame.title}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 sm:text-sm">
                      {frame.subtitle}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
                    {frame.tools.length} tools
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {frame.tools.map((tool, toolIdx) => {
                    const isSelected = selectedToolId === tool.id;
                    const isHighlighted = activeTool.id === tool.id;
                    return (
                      <motion.button
                        key={tool.id}
                        type="button"
                        initial={{ opacity: 0.85, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        whileHover={{
                          y: -4,
                          scale: 1.02,
                          transition: { type: "spring", stiffness: 440, damping: 24 },
                        }}
                        whileTap={{
                          scale: 0.97,
                          transition: { type: "spring", stiffness: 500, damping: 30 },
                        }}
                        transition={{
                          duration: 0.3,
                          delay: frameIdx * 0.04 + toolIdx * 0.025,
                          ease: settle,
                        }}
                        onClick={() => handleSelect(frame.id, tool.id)}
                        onMouseEnter={() => handleHover(frame.id, tool.id)}
                        onFocus={() => handleHover(frame.id, tool.id)}
                        onBlur={() => handleHover(frame.id, null)}
                        aria-pressed={isSelected}
                        className={`group relative flex cursor-pointer items-center gap-3 overflow-hidden rounded-xl border p-3.5 text-left transition-[border-color,box-shadow,background-color] duration-150 ${
                          isHighlighted
                            ? "border-[#2D3562]/50 shadow-[0_10px_24px_-14px_rgba(45,53,98,0.35)] dark:border-[#A5B4FC]/50 dark:shadow-[0_10px_24px_-14px_rgba(124,196,250,0.28)]"
                            : "border-transparent bg-[#F4F6FB] hover:border-[#2D3562]/30 hover:bg-[#E6F0F7] dark:bg-[#050811] dark:hover:border-[#7CC4FA]/30 dark:hover:bg-[#0E2942]/60"
                        }`}
                      >
                        {isHighlighted && (
                          <motion.span
                            layoutId={`tool-active-pill-${frame.id}`}
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                            aria-hidden="true"
                            className="absolute inset-0 rounded-xl bg-[#ECEEF7] dark:bg-[#1E2447]/85"
                          />
                        )}
                        <motion.div
                          animate={
                            isSelected
                              ? { y: [0, -2, 0] }
                              : { y: 0 }
                          }
                          transition={
                            isSelected
                              ? { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
                              : undefined
                          }
                          className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110 dark:bg-[#0B0D12]"
                        >
                          {tool.svg}
                        </motion.div>
                        <div className="relative z-10 min-w-0">
                          <div className="truncate text-xs font-semibold text-[#0B0D12] transition-colors group-hover:text-[#2D3562] dark:text-[#F4F5F7] dark:group-hover:text-[#A5B4FC] sm:text-[13px]">
                            {tool.name}
                          </div>
                          <div className="truncate text-[11px] text-zinc-500 dark:text-zinc-400">
                            {tool.role}
                          </div>
                        </div>
                        <span
                          role="tooltip"
                          className="pointer-events-none absolute -top-2 right-2 rounded-md border border-[#D5DCEB] bg-white px-1.5 py-0.5 font-mono text-[9px] font-medium text-[#2D3562] opacity-0 shadow-xs transition-all duration-150 group-hover:top-1.5 group-hover:opacity-100 dark:border-[#1D2742] dark:bg-[#0C1222] dark:text-[#A5B4FC]"
                        >
                          {isSelected ? "Active" : "Inspect"}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="flex min-h-[54px] items-center border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTool.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: settle }}
                    className="flex items-start gap-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-[13px]"
                  >
                    <span className="mt-0.5 shrink-0">{activeTool.svg}</span>
                    <span>
                      <strong className="text-[#0B0D12] dark:text-[#F4F5F7]">
                        {activeTool.name}:
                      </strong>{" "}
                      {activeTool.detail}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
