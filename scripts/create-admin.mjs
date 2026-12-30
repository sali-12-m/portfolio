import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { hashPassword } from "better-auth/crypto";
import { MongoClient } from "mongodb";

function cleanEnv(value) {
  return value?.trim().replace(/^["']|["']$/g, "") || "";
}

const uri = cleanEnv(process.env.MONGODB_URI);
const secret = cleanEnv(process.env.BETTER_AUTH_SECRET || process.env.AUTH_SECRET);
const email = cleanEnv(process.env.ADMIN_EMAIL).toLowerCase();
const password = process.env.ADMIN_PASSWORD || "";
const baseURL = cleanEnv(
  process.env.BETTER_AUTH_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    "http://localhost:3000"
).replace(/\/$/, "");
const shouldReset = process.argv.includes("--reset");

if (!uri || !secret || !email || !password) {
  console.error(
    "Missing env vars. Ensure MONGODB_URI, AUTH_SECRET, ADMIN_EMAIL, and ADMIN_PASSWORD are set in .env.local."
  );
  process.exit(1);
}

if (password.length < 8) {
  console.error("Use an ADMIN_PASSWORD of at least 8 characters.");
  process.exit(1);
}

const client = new MongoClient(uri);

try {
  await client.connect();
  const db = client.db();

  const auth = betterAuth({
    database: mongodbAdapter(db),
    secret,
    baseURL,
    emailAndPassword: {
      enabled: true,
      disableSignUp: false,
      minPasswordLength: 8,
    },
  });

  const existing = await db.collection("user").findOne({ email });
  if (existing) {
    if (!shouldReset) {
      console.log(
        `Admin account already exists for ${email}. Run with --reset to update its password to ADMIN_PASSWORD.`
      );
      process.exit(0);
    }

    const ctx = await auth.$context;
    const hashed = await hashPassword(password);
    const userId = existing.id ? String(existing.id) : String(existing._id);
    await ctx.internalAdapter.updatePassword(userId, hashed);
    console.log(`Updated password for ${email}. Now remove ADMIN_PASSWORD from .env.local.`);
    process.exit(0);
  }

  await auth.api.signUpEmail({
    body: {
      name: "Admin",
      email,
      password,
    },
  });

  console.log(`Created admin account for ${email}. Now remove ADMIN_PASSWORD from .env.local.`);
} finally {
  await client.close();
}