import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { APIError } from "better-auth/api";
import { MongoClient } from "mongodb";

let client = globalThis.__authMongoClient;
let authInstance = globalThis.__betterAuthInstance;

export function getAuth() {
  if (authInstance) return authInstance;

  const uri = process.env.MONGODB_URI;
  const secret = process.env.BETTER_AUTH_SECRET || process.env.AUTH_SECRET;
  const baseURL = (
    process.env.BETTER_AUTH_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    "http://localhost:3000"
  )
    .trim()
    .replace(/\/$/, "");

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
    trustedOrigins: [baseURL],
    emailAndPassword: {
      enabled: true,
      disableSignUp: true,
    },
    databaseHooks: {
      user: {
        create: {
          before: async (user) => {
            const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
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