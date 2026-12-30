import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { APIError } from "better-auth/api";
import { MongoClient } from "mongodb";

let client = globalThis.__authMongoClient;
let authInstance = globalThis.__betterAuthInstance;

function cleanEnv(value) {
  return value?.trim().replace(/^["']|["']$/g, "") || "";
}

function normalizeOrigin(rawUrl) {
  const cleaned = cleanEnv(rawUrl).replace(/\/$/, "");
  if (!cleaned) return "";
  if (cleaned.startsWith("http://") || cleaned.startsWith("https://")) {
    return cleaned;
  }
  return `https://${cleaned}`;
}

function isLocalUrl(url) {
  return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(url);
}

function resolveAuthUrls() {
  const betterAuthUrl = normalizeOrigin(process.env.BETTER_AUTH_URL);
  const siteUrl = normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL);
  const vercelProd = normalizeOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL);
  const vercelBranch = normalizeOrigin(process.env.VERCEL_BRANCH_URL);
  const vercelDeploy = normalizeOrigin(process.env.VERCEL_URL);

  const isVercel = Boolean(process.env.VERCEL);
  const nonLocalSiteUrl = siteUrl && !(isVercel && isLocalUrl(siteUrl)) ? siteUrl : "";

  const baseURL =
    betterAuthUrl ||
    nonLocalSiteUrl ||
    vercelProd ||
    vercelDeploy ||
    siteUrl ||
    "http://localhost:3000";

  const trustedOrigins = Array.from(
    new Set(
      [baseURL, betterAuthUrl, siteUrl, vercelProd, vercelBranch, vercelDeploy].filter(Boolean)
    )
  );

  return { baseURL, trustedOrigins };
}

export function getAuth() {
  if (authInstance) return authInstance;

  const uri = cleanEnv(process.env.MONGODB_URI);
  const secret = cleanEnv(process.env.BETTER_AUTH_SECRET || process.env.AUTH_SECRET);
  const { baseURL, trustedOrigins } = resolveAuthUrls();

  if (!uri) {
    throw new Error("MONGODB_URI is not set");
  }

  if (!secret) {
    throw new Error("AUTH_SECRET (or BETTER_AUTH_SECRET) is not set");
  }

  if (!client) {
    client = new MongoClient(uri);
    globalThis.__authMongoClient = client;
  }

  authInstance = betterAuth({
    database: mongodbAdapter(client.db()),
    secret,
    baseURL,
    trustedOrigins,
    emailAndPassword: {
      enabled: true,
      disableSignUp: true,
      minPasswordLength: 8,
    },
    databaseHooks: {
      user: {
        create: {
          before: async (user) => {
            const adminEmail = cleanEnv(process.env.ADMIN_EMAIL).toLowerCase();
            if (!adminEmail || user.email?.toLowerCase() !== adminEmail) {
              throw new APIError("FORBIDDEN", {
                message: "Registration is restricted to the portfolio owner.",
              });
            }
          },
        },
      },
    },
  });

  globalThis.__betterAuthInstance = authInstance;
  return authInstance;
}