import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

let rateLimitInstance = globalThis.__contactRateLimit;

function cleanEnv(value) {
  return value?.trim().replace(/^["']|["']$/g, "") || "";
}

/**
 * Lazily initialize the Upstash Redis rate limiter at request time so Next.js
 * build-time page data collection does not fail if env vars are missing or
 * only injected at runtime.
 */
export function getContactRateLimit() {
  if (rateLimitInstance) return rateLimitInstance;

  const url = cleanEnv(process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL);
  const token = cleanEnv(process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN);

  if (!url || !token) {
    throw new Error("UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN must be set");
  }

  rateLimitInstance = new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(5, "1 h"),
    prefix: "rl:contact",
  });

  globalThis.__contactRateLimit = rateLimitInstance;
  return rateLimitInstance;
}