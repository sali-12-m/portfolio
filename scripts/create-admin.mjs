import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const secret = process.env.BETTER_AUTH_SECRET || process.env.AUTH_SECRET;
const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD;
const baseURL = (
  process.env.BETTER_AUTH_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  "http://localhost:3000"
)
  .trim()
  .replace(/\/$/, "");

if (!uri || !secret || !email || !password) {
  console.error(
    "Missing env vars. Ensure MONGODB_URI, AUTH_SECRET, ADMIN_EMAIL, and ADMIN_PASSWORD are set in .env.local."
  );
  process.exit(1);
}

if (password.length < 12) {
  console.error("Use an ADMIN_PASSWORD of at least 12 characters.");
  process.exit(1);
}

const client = new MongoClient(uri);

try {
  await client.connect();
  const db = client.db();

  const existing = await db.collection("user").findOne({ email });
  if (existing) {
    console.log(`Admin account already exists for ${email}.`);
    process.exit(0);
  }

  const auth = betterAuth({
    database: mongodbAdapter(db),
    secret,
    baseURL,
    emailAndPassword: {
      enabled: true,
      disableSignUp: false,
    },
  });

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