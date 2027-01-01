import { z } from "zod";

function isSafeUrl(value) {
  if (!value) return true;
  if (value.startsWith("/")) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

const optionalSafeUrl = z
  .string()
  .trim()
  .max(500)
  .refine(isSafeUrl, "URL must start with https://, http://, or /")
  .optional()
  .transform((val) => (val && val.length > 0 ? val : null));

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be 100 characters or fewer"),
  email: z
    .string()
    .trim()
    .max(254, "Email must be 254 characters or fewer")
    .toLowerCase()
    .pipe(z.email("Please enter a valid email address")),
  subject: z
    .string({ error: "Subject is required" })
    .trim()
    .min(2, "Subject must be at least 2 characters")
    .max(150, "Subject must be 150 characters or fewer"),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message must be 2000 characters or fewer"),
  website: z.string().max(200).optional(),
});

export const projectSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(2, "Slug must be at least 2 characters")
    .max(80, "Slug must be 80 characters or fewer")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug can only contain lowercase letters, numbers, and hyphens"),
  title: z.string().trim().min(2, "Title is required").max(120),
  summary: z.string().trim().min(10, "Summary must be at least 10 characters").max(280),
  category: z.enum(["Web", "Mobile", "Design"]).default("Web"),
  techStack: z.array(z.string().trim().min(1).max(40)).max(20).default([]),
  coverImage: optionalSafeUrl,
  coverAlt: z.string().trim().max(160).optional().default(""),
  accent: z.string().trim().max(100).optional().default("from-teal-700 via-teal-800 to-slate-900"),
  problem: z.string().trim().max(3000).optional().default(""),
  role: z.string().trim().max(1000).optional().default(""),
  process: z.string().trim().max(4000).optional().default(""),
  result: z.string().trim().max(2000).optional().default(""),
  learned: z.string().trim().max(2000).optional().default(""),
  liveUrl: optionalSafeUrl,
  repoUrl: optionalSafeUrl,
  featured: z.boolean().default(false),
  order: z.number().int().min(0).max(9999).default(0),
});

export const reorderSchema = z.object({
  ids: z.array(z.string().trim().min(1)).min(1).max(100),
});

export const messagePatchSchema = z.object({
  read: z.boolean(),
});

export const postSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(2, "Slug must be at least 2 characters")
    .max(100, "Slug must be 100 characters or fewer")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug can only contain lowercase letters, numbers, and hyphens"),
  title: z.string().trim().min(3, "Title must be at least 3 characters").max(160),
  excerpt: z.string().trim().min(10, "Excerpt must be at least 10 characters").max(320),
  content: z.string().trim().min(20, "Content must be at least 20 characters").max(50000),
  coverImage: optionalSafeUrl,
  coverAlt: z.string().trim().max(160).optional().default(""),
  tags: z.array(z.string().trim().min(1).max(32)).max(12).default([]),
  published: z.boolean().default(false),
});

export const contactInfoSchema = z.object({
  email: z
    .string({ error: "Email is required" })
    .trim()
    .max(254)
    .toLowerCase()
    .pipe(z.email("Please enter a valid email address")),
  phone: z.string().trim().max(40).optional().default(""),
  whatsapp: z.string().trim().max(40).optional().default(""),
  whatsappUrl: optionalSafeUrl,
  telegram: z.string().trim().max(60).optional().default(""),
  telegramUrl: optionalSafeUrl,
  github: optionalSafeUrl,
  linkedin: optionalSafeUrl,
  location: z.string().trim().max(120).optional().default(""),
});