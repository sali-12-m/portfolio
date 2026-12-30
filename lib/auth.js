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

function isSafeHost(host) {
  return /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*(:\d{1,5})?$/i.test(
    host
  );
}

function getRequestOrigin(request, configuredHosts) {
  if (!request) return "";

  const forwardedHost = request.headers
    ?.get("x-forwarded-host")
    ?.split(",")[0]
    ?.trim();
  const originalHost = request.headers
    ?.get("x-original-host")
    ?.split(",")[0]
    ?.trim();
  const hostHeader = request.headers?.get("host")?.split(",")[0]?.trim();
  let host = forwardedHost || originalHost || hostHeader || "";

  if (!host && request.url) {
    try {
      host = new URL(request.url).host;
    } catch {}
  }

  if (!host || !isSafeHost(host)) return "";

  const hostname = host.replace(/:\d+$/, "").toLowerCase();
  const isPlatformHost =
    hostname.endsWith(".vercel.app") || hostname.endsWith(".onrender.com");
  const isLocalHost = hostname === "localhost" || hostname === "127.0.0.1";
  const isConfiguredHost = configuredHosts.has(hostname.replace(/^www\./, ""));

  if (!isPlatformHost && !isLocalHost && !isConfiguredHost) {
    return "";
  }

  const forwardedProto = request.headers
    ?.get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim()
    .toLowerCase();
  const proto = isPlatformHost
    ? "https"
    : forwardedProto === "http" || forwardedProto === "https"
      ? forwardedProto
      : isLocalHost
        ? "http"
        : "https";

  try {
    return new URL(`${proto}://${host}`).origin;
  } catch {
    return "";
  }
}

function resolveAuthUrls() {
  const betterAuthUrl = normalizeOrigin(process.env.BETTER_AUTH_URL);
  const siteUrl = normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL);
  const renderUrl = normalizeOrigin(
    process.env.RENDER_EXTERNAL_URL || process.env.RENDER_EXTERNAL_HOSTNAME
  );
  const vercelProd = normalizeOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL);
  const vercelBranch = normalizeOrigin(process.env.VERCEL_BRANCH_URL);
  const vercelDeploy = normalizeOrigin(process.env.VERCEL_URL);

  const isHostedPlatform = Boolean(process.env.VERCEL || process.env.RENDER);
  const nonLocalSiteUrl =
    siteUrl && !(isHostedPlatform && isLocalUrl(siteUrl)) ? siteUrl : "";

  const baseURL =
    betterAuthUrl ||
    nonLocalSiteUrl ||
    renderUrl ||
    vercelProd ||
    vercelDeploy ||
    siteUrl ||
    "http://localhost:3000";

  const staticOrigins = Array.from(
    new Set(
      [
        baseURL,
        betterAuthUrl,
        siteUrl,
        renderUrl,
        vercelProd,
        vercelBranch,
        vercelDeploy,
      ].filter(Boolean)
    )
  );

  const configuredHosts = new Set();
  for (const origin of staticOrigins) {
    try {
      const hostname = new URL(origin).hostname.toLowerCase();
      configuredHosts.add(hostname.replace(/^www\./, ""));
    } catch {}
  }

  return {
    baseURL,
    trustedOrigins: (request) => {
      const requestOrigin = getRequestOrigin(request, configuredHosts);
      return Array.from(new Set([...staticOrigins, requestOrigin].filter(Boolean)));
    },
  };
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
    advanced: {
      useSecureCookies:
        Boolean(process.env.VERCEL || process.env.RENDER) ||
        baseURL.startsWith("https://"),
    },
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