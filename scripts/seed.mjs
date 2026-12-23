import mongoose from "mongoose";

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error("MONGODB_URI is not set. Run with: node --env-file=.env.local scripts/seed.mjs");
  process.exit(1);
}

const ProjectSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  title: String,
  summary: String,
  category: String,
  techStack: [String],
  coverImage: { type: String, default: null },
  coverAlt: String,
  accent: String,
  screenshots: [{ src: String, alt: String, _id: false }],
  problem: String,
  role: String,
  process: String,
  result: String,
  learned: String,
  liveUrl: { type: String, default: null },
  repoUrl: { type: String, default: null },
  featured: Boolean,
  order: Number,
  createdAt: { type: Date, default: Date.now },
});

const PostSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  title: String,
  excerpt: String,
  content: String,
  tags: [String],
  published: Boolean,
  publishedAt: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now },
});

const Project = mongoose.models.Project || mongoose.model("Project", ProjectSchema);
const Post = mongoose.models.Post || mongoose.model("Post", PostSchema);

const seedProjects = [
  {
    slug: "ncc-web",
    title: "NCC_WEB",
    summary:
      "Modern Next.js web application built with a modular component structure and terminal-first workflow.",
    category: "Web",
    featured: true,
    order: 1,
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
    order: 2,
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
    order: 3,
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

const seedPosts = [
  {
    slug: "hardening-a-nextjs-contact-endpoint",
    title: "Hardening a Next.js 16 Contact Endpoint Without Heavy Middleware",
    excerpt:
      "Combining Upstash Redis rate limiting, Zod v4 validation, a hidden honeypot field, MongoDB persistence, and Resend inside one route handler.",
    tags: ["Next.js", "Security", "MongoDB"],
    published: true,
    publishedAt: new Date("2026-12-23T06:00:00Z"),
    content: `A public contact form is one of the first endpoints bots probe on a portfolio site. Instead of relying on an in-memory map that resets on serverless cold starts, I split validation and protection into clear layers.

## Request Pipeline

1. **Rate limit per IP** with Upstash Redis using a 5-requests-per-hour sliding window.
2. **Validate strictly with Zod v4** on the server—length limits on every field and normalized email checks via \`z.email()\`.
3. **Catch automated fills silently** with an off-screen \`website\` honeypot field marked \`aria-hidden="true"\` and \`tabIndex={-1}\`.
4. **Persist before emailing** in MongoDB via Mongoose so messages are stored even if an external mail call needs inspection.
5. **Send plain-text notifications** through Resend with \`replyTo\` set to the visitor's address and explicit \`{ error }\` handling.

## Key Takeaway

Returning distinct HTTP codes (\`201\`, \`400\`, \`429\`, \`500\`, \`503\`) made testing straightforward from the terminal with \`curl\` before hooking up the React form.`,
  },
  {
    slug: "translating-custom-css-into-bootstrap",
    title: "What Translating Custom CSS Into Bootstrap 5 Actually Teaches",
    excerpt:
      "Notes from refactoring the Lulu Health clinical services page while keeping its original visual hierarchy intact.",
    tags: ["CSS", "Bootstrap", "Frontend"],
    published: true,
    publishedAt: new Date("2026-11-18T10:00:00Z"),
    content: `Migrating an existing layout into a CSS framework is tempting to rush by overriding utility styles until things look close. Walking through each custom rule deliberately produces much cleaner markup.

## What Worked Best

* Replace manual float/flex widths with explicit responsive grid columns (\`col-12\`, \`col-md-6\`, \`col-lg-4\`).
* Map custom margins and padding to consistent spacing scale steps instead of magic pixel values.
* Keep brand colors as CSS custom properties while letting Bootstrap handle structural alignment and mobile collapse behavior.

Once the rules map cleanly, removing duplicate stylesheets reduces maintenance overhead noticeably.`,
  },
];

async function run() {
  await mongoose.connect(uri, { bufferCommands: false });

  try {
    for (const project of seedProjects) {
      await Project.updateOne(
        { slug: project.slug },
        { $setOnInsert: project },
        { upsert: true }
      );
    }

    for (const post of seedPosts) {
      await Post.updateOne(
        { slug: post.slug },
        { $setOnInsert: post },
        { upsert: true }
      );
    }

    console.log(
      `Seed complete: ${seedProjects.length} projects and ${seedPosts.length} posts checked.`
    );
  } finally {
    await mongoose.disconnect();
  }
}

run().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});