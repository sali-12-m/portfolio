# SM. Portfolio & Admin CMS — Complete Functional & UI Generation Specification

> Use this specification to generate a new UI in Next.js (App Router) while preserving **100% of the backend APIs, database models, authentication, validation, rate limiting, and routes** already implemented in this repository.

---

## 1. Tech Stack & Runtime Dependencies

- **Framework:** Next.js `16.5.3` (App Router, Turbopack), React `18.3.0`
- **Styling:** Tailwind CSS `3.4.0` (`darkMode: "class"`)
- **Color Palette (Stealth-Cyber Jewel Tones):**
  - **Dark Mode (Default):** Canvas `#050811`, Panel `#0C1222`, Subtle `#111930`, Border `#1D2742`, Primary Indigo `#2D3562` (`#A5B4FC` lifted text), Ocean `#0D395C` (`#7CC4FA`), Plum `#572153` (`#E0A3D8`), Primary Text `#EEF2FF`, Muted `#96A3C2`.
  - **Day Mode:** Canvas `#F4F6FB`, Panel `#FFFFFF`, Border `#D5DCEB`, Primary Text `#14192B`, Muted `#4A5470`.
- **Icons & Motion:** `lucide-react` (`^1.95.0`), `motion` (`^15.0.3`, import from `"motion/react"`)
- **Markdown:** `react-markdown` (`^10.1.0`)
- **Validation:** `zod` (`^4.6.7`)
- **Database:** `mongodb` + `mongoose` (`^9.13.6`)
- **Auth:** `better-auth` (`^1.7.31`) — Email + Password, sign-up disabled (`disableSignUp: true`), restricted to `ADMIN_EMAIL`
- **Rate Limiting:** `@upstash/ratelimit` + `@upstash/redis` (sliding window: `5` requests per `1 h` per IP)
- **Email Delivery:** `resend` (`^6.51.0`)
- **Image Uploads:** Cloudinary signed uploads (`POST /api/upload`, max 5 MB, JPG/PNG/WebP/AVIF)
- **Theme Persistence:** `localStorage.getItem("theme")` (`"dark"` | `"light"`), inline script in `app/layout.js` toggles `.dark` on `<html>`

---

## 2. Portfolio Owner & Static Content (`data/site.js`)

- **Name:** `Salim Mohammed` (`shortName`: `SM`, `brand`: `SM._`)
- **Role:** `Software Engineering Student | Full-Stack Developer | AI & Cybersecurity Enthusiast`
- **Email:** `salplatform8@gmail.com`
- **GitHub:** `https://github.com/sali-12-m`
- **LinkedIn:** `https://www.linkedin.com/in/salim-mohammed-a4a159377/`
- **Location:** `Available remotely`
- **CV Download Route:** `/api/cv` (increments `Stat` key `cv_downloads` in MongoDB, then `302` redirects to `/cv.pdf`)
- **Focus Areas:** Software Development (`FULL-STACK`), Artificial Intelligence (`AI`), Data Science (`DATA`), Cybersecurity (`SECURITY`)
- **Verified Technologies & Skills:**
  - **Programming Languages:** JavaScript, Python, C++, Java
  - **Frontend Development:** React, Next.js, Tailwind CSS, HTML5, CSS3, Bootstrap 5
  - **Backend & Database:** Node.js, REST APIs, MongoDB, Mongoose, Microsoft SQL Server, Upstash Redis, Zod, Resend
  - **Tools & Security Practice:** Git, GitHub, VS Code, Vercel, Kali Linux, CTF Practice
- **Experience & Education (`site.experience`):**
  1. `Current` — Independent Web & Systems Development (Self-directed projects)
  2. `University` — Computer Science / Software Engineering Coursework (Undergraduate Studies)
  3. `Ongoing` — Capture The Flag (CTF) & Linux Environments (Security Practice)

---

## 3. Public Routes & Required UI Functionality

### 3.1 Root Layout (`app/layout.js`)
- **Skip-to-content link** (`#main-content`) for keyboard accessibility.
- **Sticky Navbar (`components/layout/Navbar.jsx`):**
  - Brand wordmark (`SM._`) linking to `/`.
  - Navigation links:
    - `About` -> `/#about`
    - `Projects` -> `/#projects` (or `/projects`)
    - `Experience` -> `/#experience`
    - `Blog` -> `/blog`
    - `Contact` -> `/#contact` (or `/contact`)
  - Theme toggle button (`ThemeToggle.jsx`) reading/writing `localStorage.theme` and toggling `html.dark`.
  - Mobile hamburger menu with `Escape` key close and `aria-expanded` / `aria-controls`.
- **Footer (`components/layout/Footer.jsx`):**
  - Copyright (`Salim Mohammed`), online status indicator, links to `/projects`, `/blog`, `/contact`, GitHub, LinkedIn, and `mailto:salplatform8@gmail.com`.

### 3.2 Home Page (`/` — `app/page.js`, ISR `revalidate = 60`)
All public sections should be accessible by scrolling down from `/` (with `/admin` kept separate):
1. **Hero (`#home`):**
   - Availability status badge (`Available for work`).
   - Name (`Salim Mohammed`), role/path eyebrow, pitch paragraph.
   - Primary CTA -> `/projects` or `/#projects`; Secondary CTA -> `/contact` or `/#contact`.
   - Developer profile/status card with portrait or terminal summary, stack summary, and social links (GitHub, LinkedIn, Email).
2. **About (`#about`):**
   - Bio text, focus areas, and **Download CV** link pointing to `/api/cv` (must hit `/api/cv` so download telemetry increments).
3. **Technologies & Stack (`#skills` / `ToolsLearned.jsx`):**
   - Categorized technology frames with recognizable brand SVG logos for Programming Languages, Frontend, Backend & Database, Tools & Platforms, and Cybersecurity Practice.
4. **Featured Projects (`#projects`):**
   - Loads `getFeaturedProjects()` from MongoDB (`featured: true`, sorted by `order: 1, createdAt: -1`).
   - Must always be visible on scroll (if using scroll animations, use `viewport={{ once: true, amount: "some" }}` and avoid leaving cards stuck at `opacity: 0`).
   - Each card links to `/projects/[slug]` and shows cover (`ProjectCover` handles `null` cover gracefully with a gradient fallback), title, summary, and category/tech stack.
   - Link to `/projects` for all projects.
5. **Experience & Education (`#experience`):**
   - Timeline rendering `site.experience` (`period`, `title`, `organization`, `summary`).
6. **Collaborator Notes:**
   - Testimonial cards with quote, author, and role.
7. **Contact Section (`#contact`):**
   - Email (`mailto:salplatform8@gmail.com`), GitHub, LinkedIn, Location, plus link to `/contact` (or embedded `ContactForm`).

### 3.3 Projects Index (`/projects` — `app/projects/page.js`, ISR `revalidate = 60`)
- Loads `getAllProjects()` from MongoDB.
- **Interactive Category Filter (`ProjectFilter.jsx`):**
  - Filter tabs: `"All"`, `"Web"`, `"Mobile"`, `"Design"` with live item counts per category.
  - Empty state with `"Show all projects"` reset button if a category has 0 projects.
  - Grid of `ProjectCard` components linking to `/projects/[slug]`.

### 3.4 Project Case Study (`/projects/[slug]` — `app/projects/[slug]/page.js`, ISR `revalidate = 60`)
- Calls `getProjectBySlug(slug)` -> triggers `notFound()` if missing.
- Also generates dynamic OpenGraph image via `app/projects/[slug]/opengraph-image.js`.
- Displays:
  - Back link to `/projects`.
  - Category, title, summary.
  - Optional external buttons: `Live demo` (`liveUrl`) and `Source code` (`repoUrl`) — rendered only when non-null.
  - Cover image (`ProjectCover`).
  - Tech stack pills (`techStack[]`).
  - 5 narrative case-study sections: `Problem`, `Role`, `Process`, `Result`, `What Was Learned`.
  - Optional `Screenshots` gallery (`screenshots: [{ src, alt }]`).

### 3.5 Blog Index (`/blog` — `app/blog/page.js`, ISR `revalidate = 60`)
- Loads `getPublishedPosts()` from MongoDB (`published: true`, sorted by `publishedAt: -1, createdAt: -1`).
- Displays list of article cards linking to `/blog/[slug]` with formatted `publishedAt` date, `title`, `excerpt`, and `tags[]`.
- Empty state message if no posts are published yet.

### 3.6 Blog Article (`/blog/[slug]` — `app/blog/[slug]/page.js`, ISR `revalidate = 60`)
- Calls `getPostBySlug(slug)` -> triggers `notFound()` if missing or unpublished.
- Displays back link to `/blog`, formatted `publishedAt` date, `title`, `excerpt`, `tags[]`, and Markdown body rendered via `<ReactMarkdown>{post.content}</ReactMarkdown>` inside `.markdown-body`.

### 3.7 Contact Page (`/contact` — `app/contact/page.js`)
- Left column: direct `mailto:` link, LinkedIn & GitHub external links.
- Right column (`ContactForm.jsx`):
  - **Fields:**
    - `name` (text, required, min 2, max 100)
    - `email` (email, required, max 254)
    - `message` (textarea, required, min 10, max 2000, with live `{length}/2000` counter)
    - `website` (off-screen honeypot input: `tabIndex={-1}`, `autoComplete="off"`, `aria-hidden="true"`)
  - **Submission:** `POST /api/contact` with JSON `{ name, email, message, website }`.
  - **States:** client-side validation error, loading spinner (`disabled` while submitting), success alert (`201` / `200`), error alert (`400`, `429` rate limit, `500`, `503`).

### 3.8 Not Found (`app/not-found.js`)
- 404 screen with recovery links back to `/`, `/projects`, and `/contact`.

### 3.9 Metadata & SEO Routes
- `app/robots.js` (`/robots.txt`)
- `app/sitemap.js` (`/sitemap.xml`)

---

## 4. Private Admin CMS (`/admin/*`)

### 4.1 Route & API Protection
- **Middleware / Proxy (`proxy.js`):** Checks `getSessionCookie(request)` from `better-auth/cookies` for `/admin/:path*` (excluding `/admin/login`), redirecting unauthenticated requests to `/admin/login`.
- **Server Layout (`app/admin/(protected)/layout.js`):** `dynamic = "force-dynamic"`, `robots: { index: false, follow: false }`. Calls `getAdminSession()`, verifies `session.user.email.toLowerCase() === process.env.ADMIN_EMAIL.toLowerCase()`, redirects to `/admin/login` if invalid.
- **Admin Nav (`AdminNav.jsx`):** Links to `Overview` (`/admin`), `Projects` (`/admin/projects`), `Messages` (`/admin/messages`), displays admin `email`, and `Sign out` button calling `authClient.signOut()` -> redirects to `/admin/login`.

### 4.2 Admin Login (`/admin/login`)
- Sign-in form only (no public registration).
- Fields: `email`, `password`.
- Calls `authClient.signIn.email({ email, password })` -> redirects to `/admin` on success, displays error alert on failure.

### 4.3 Admin Overview (`/admin`)
- Displays 4 live KPI cards from MongoDB:
  1. `Projects` -> `Project.countDocuments()` (links to `/admin/projects`)
  2. `Unread messages` -> `Message.countDocuments({ read: false })` (links to `/admin/messages`)
  3. `Total messages` -> `Message.countDocuments()` (links to `/admin/messages`)
  4. `CV downloads` -> `Stat.findOne({ key: "cv_downloads" })` (links to `/api/cv`)

### 4.4 Admin Projects (`/admin/projects`, `/admin/projects/new`, `/admin/projects/[id]`)
- **Project List (`AdminProjectList.jsx`):**
  - Lists all projects with title, category badge, `Featured` badge, and `/projects/[slug]` path.
  - Up/Down reorder buttons calling `PATCH /api/projects/reorder` with `{ ids: string[] }`.
  - `Edit` link -> `/admin/projects/[id]`.
  - `Delete` button (with confirmation) calling `DELETE /api/projects/[id]`.
- **Create / Edit Form (`ProjectForm.jsx`):**
  - Auto-generates URL `slug` from `title` when creating.
  - Fields matching `projectSchema`: `title`, `slug`, `summary`, `category` (`"Web" | "Mobile" | "Design"`), `techStack` (comma-separated string converted to `string[]`), `coverImage` URL + file upload button (`POST /api/upload` multipart `file` -> returns `{ url }`), `coverAlt`, `problem`, `role`, `process`, `result`, `learned`, `liveUrl`, `repoUrl`, `featured` (boolean), `order` (integer).
  - Submits `POST /api/projects` (create) or `PUT /api/projects/[id]` (update).

### 4.5 Admin Messages (`/admin/messages`)
- **Message Inbox (`MessageList.jsx`):**
  - Lists messages sorted newest first (`name`, `email` `mailto:` link, formatted `createdAt`, `Unread` badge, `message` body).
  - `Mark read` / `Mark unread` toggle calling `PATCH /api/messages/[id]` with `{ read: boolean }`.
  - `Delete` button (with confirmation) calling `DELETE /api/messages/[id]`.

---

## 5. Database Models (Mongoose)

1. **`Project` (`models/Project.js`):**
   - `slug` (String, required, unique, lowercase), `title` (String, required), `summary` (String, required), `category` (`"Web" | "Mobile" | "Design"`), `techStack` (`[String]`), `coverImage` (`String | null`), `coverAlt` (`String`), `accent` (`String`), `screenshots` (`[{ src, alt }]`), `problem`, `role`, `process`, `result`, `learned`, `liveUrl` (`String | null`), `repoUrl` (`String | null`), `featured` (`Boolean`), `order` (`Number`), `createdAt` (`Date`).
2. **`Post` (`models/Post.js`):**
   - `slug` (String, required, unique, lowercase), `title`, `excerpt`, `content` (Markdown), `tags` (`[String]`), `published` (`Boolean`), `publishedAt` (`Date`), `createdAt` (`Date`).
3. **`Message` (`models/Message.js`):**
   - `name` (max 100), `email` (max 254, lowercase), `message` (max 2000), `read` (`Boolean`, default `false`), `createdAt` (`Date`).
4. **`Stat` (`models/Stat.js`):**
   - `key` (String, unique — e.g. `"cv_downloads"`), `count` (`Number`, default `0`), `updatedAt` (`Date`).

---

## 6. API Endpoints Reference

| Method | Endpoint | Auth | Request / Behavior | Responses |
|---|---|---|---|---|
| `ALL` | `/api/auth/[...all]` | Public (sign-up blocked) | Better Auth handler | Better Auth responses |
| `POST` | `/api/contact` | Public (Upstash RL: 5/hr/IP) | `{ name, email, message, website? }` validated by `contactSchema`; saves `Message`, sends email via Resend; honeypot returns `200 { ok: true }` silently | `201`, `400`, `429`, `500`, `503` |
| `GET` | `/api/cv` | Public | Increments `Stat` (`cv_downloads`), redirects to `/cv.pdf` | `302` |
| `GET` | `/api/github` | Public | Calls `getLatestRepos(6)` (filters out forks, revalidates 1h) | `200 { repos }`, `502` |
| `GET` | `/api/projects` | Public | Returns all serialized projects | `200 { projects }`, `500` |
| `POST` | `/api/projects` | Admin | Validates `projectSchema`, auto-increments `order`, revalidates paths | `201`, `400`, `401`, `409`, `500` |
| `PUT` | `/api/projects/[id]` | Admin | Validates ObjectId + `projectSchema`, revalidates paths | `200`, `400`, `401`, `404`, `409`, `500` |
| `DELETE` | `/api/projects/[id]` | Admin | Deletes project by ObjectId, revalidates paths | `200`, `400`, `401`, `404`, `500` |
| `PATCH` | `/api/projects/reorder` | Admin | Validates `{ ids: string[] }`, bulk-updates `order`, revalidates `/` & `/projects` | `200`, `400`, `401`, `500` |
| `GET` | `/api/messages` | Admin | Lists all messages sorted `createdAt: -1` | `200 { messages }`, `401`, `500` |
| `PATCH` | `/api/messages/[id]` | Admin | Validates `{ read: boolean }`, updates read state | `200`, `400`, `401`, `404`, `500` |
| `DELETE` | `/api/messages/[id]` | Admin | Deletes message by ObjectId | `200`, `400`, `401`, `404`, `500` |
| `POST` | `/api/upload` | Admin | Multipart `file` (JPG/PNG/WebP/AVIF, `<= 5 MB`), signed upload to Cloudinary `portfolio` folder | `201 { url }`, `400`, `401`, `500`, `502`, `503` |

---

## 7. Security Headers & Validation Rules (`next.config.mjs` & `lib/validators.js`)

- **HTTP Security Headers** on `/(.*)`: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`.
- **URL Safety (`isSafeUrl`):** Project `coverImage`, `liveUrl`, and `repoUrl` only accept `https://`, `http://`, or relative `/` paths (blocking `javascript:` / unsafe protocols).
- **Allowed External Image Host:** `res.cloudinary.com` configured in `next.config.mjs`.

---

## 8. Environment Variables Required

- `MONGODB_URI`
- `BETTER_AUTH_SECRET` (or `AUTH_SECRET`)
- `BETTER_AUTH_URL` / `NEXT_PUBLIC_SITE_URL`
- `ADMIN_EMAIL`
- `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN`
- `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`
- `CLOUDINARY_URL` (`cloudinary://api_key:api_secret@cloud_name`)
- `GITHUB_USERNAME`, `GITHUB_TOKEN` (optional)

---

## 9. Rules for Any New Generated UI

1. **Do not modify or break** any file under `app/api/*`, `lib/*`, `models/*`, `proxy.js`, or `next.config.mjs` unless extending backend capabilities intentionally.
2. **Preserve all field names & payloads** when wiring forms (`ContactForm`, `ProjectForm`, `AdminLoginPage`, `MessageList`, `AdminProjectList`).
3. **Keep `ProjectCover` fallback behavior** when `coverImage` is `null`.
4. **Always route CV downloads through `/api/cv`** so `cv_downloads` analytics remain accurate.
5. **Respect `prefers-reduced-motion: reduce`**, keyboard navigation (`Escape` closes drawers/modals, visible focus rings), and WCAG AA contrast in both Light and Dark modes.
6. **Never invent projects, deployments, or fake skills** — render real data from MongoDB and `data/site.js`.
