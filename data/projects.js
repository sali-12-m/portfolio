export const projects = [
  {
    slug: "ncc-web",
    title: "NCC_WEB",
    summary:
      "Modern Next.js web application built with a modular component structure and terminal-first workflow.",
    category: "Web",
    featured: true,
    coverImage: null,
    coverAlt: "NCC_WEB application preview",
    accent: "from-teal-700 via-teal-800 to-slate-900",
    screenshots: [],
    problem:
      "Needed a structured, maintainable web foundation capable of scaling cleanly with reusable components and fast page delivery.",
    role: "Full-stack developer — project architecture, UI implementation, and local workflow setup.",
    process:
      "Bootstrapped the application with the Next.js App Router, organized views into modular components inside VS Code, and iterated through local builds on Kali Linux.",
    techStack: ["Next.js", "React", "JavaScript", "HTML5", "CSS3"],
    result:
      "Delivered a clean, extensible workspace structured around clear component boundaries and repeatable development commands.",
    liveUrl: null,
    repoUrl: null,
    learned:
      "Separating routing, layout shells, and reusable UI early keeps future feature additions straightforward and reduces coupling.",
  },
  {
    slug: "lulu-health",
    title: "Lulu Health Clinical Services",
    summary:
      "Responsive refactor of a custom HTML/CSS clinical services site into Bootstrap 5 with mobile navigation.",
    category: "Web",
    featured: true,
    coverImage: null,
    coverAlt: "Lulu Health responsive clinical services website preview",
    accent: "from-slate-800 via-teal-900 to-slate-950",
    screenshots: [],
    problem:
      "An existing custom HTML and CSS clinic webpage needed a maintainable, mobile-friendly grid and working small-screen navigation without losing its original look.",
    role: "Frontend developer — CSS-to-Bootstrap migration and responsive navigation implementation.",
    process:
      "Mapped custom layout and spacing rules to Bootstrap 5 grid utilities and components while keeping the original color hierarchy and typography intact, then added a collapsible mobile hamburger menu.",
    techStack: ["HTML5", "CSS3", "Bootstrap 5", "Responsive Design"],
    result:
      "Preserved the established visual identity while replacing brittle custom layout CSS with responsive breakpoints and functional mobile navigation.",
    liveUrl: null,
    repoUrl: null,
    learned:
      "Translating custom CSS rules one-by-one into utility classes makes framework behavior clearer and avoids unnecessary style overrides.",
  },
  {
    slug: "developer-portfolio",
    title: "Portfolio & Hardened Contact API",
    summary:
      "SRS-driven Next.js 16 portfolio featuring a rate-limited, Zod-validated contact pipeline backed by MongoDB and Resend.",
    category: "Web",
    featured: true,
    coverImage: null,
    coverAlt: "Developer portfolio and contact API architecture preview",
    accent: "from-emerald-800 via-slate-900 to-slate-950",
    screenshots: [],
    problem:
      "Needed a fast personal showcase with a contact backend protected against invalid input, spam bots, and cold-start rate-limit resets on serverless hosting.",
    role: "Solo developer — requirements scoping, backend API design, security hardening, and frontend build.",
    process:
      "Scoped development into three releases from an SRS. Built Version 1 with Next.js 16 App Router, Tailwind CSS v4, Zod v4 validation, Upstash Redis sliding-window rate limiting, Mongoose persistence, Resend delivery, and HTTP security headers, then verified 201/400/429 responses via curl.",
    techStack: [
      "Next.js 16",
      "Tailwind CSS v4",
      "MongoDB",
      "Mongoose",
      "Zod",
      "Upstash Redis",
      "Resend",
    ],
    result:
      "Completed and tested the end-to-end contact pipeline with validation, persistent storage, email delivery, rate limiting, and honeypot spam protection.",
    liveUrl: null,
    repoUrl: null,
    learned:
      "Next.js 16 replaces middleware.js with proxy.js and deprecates image priority in favor of preload, while distributed Redis rate limiting stays consistent across serverless cold starts.",
  },
];

export function getAllProjects() {
  return projects;
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug) ?? null;
}