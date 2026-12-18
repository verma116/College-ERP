import { loadEnv } from "../config/env.js";
import { connectDatabase } from "../config/database.js";
import { User } from "../models/User.js";

const config = loadEnv();
const fullName = process.env.BOOTSTRAP_ADMIN_NAME?.trim();
const email = process.env.BOOTSTRAP_ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.BOOTSTRAP_ADMIN_PASSWORD;

if (!config.mongoUri) throw new Error("MONGODB_URI is required.");
if (!fullName || !email || !password) {
  throw new Error("Set BOOTSTRAP_ADMIN_NAME, BOOTSTRAP_ADMIN_EMAIL and BOOTSTRAP_ADMIN_PASSWORD for this command.");
}
if (password.length < 14) {
  throw new Error("Bootstrap administrator password must contain at least 14 characters.");
}

try {
  await connectDatabase(config.mongoUri);

  const existingAdmin = await User.exists({ roles: "super_admin" });
  if (existingAdmin) {
    throw new Error("A super administrator already exists. Bootstrap is disabled to prevent account replacement.");
  }

  const user = await User.create({
    fullName,
    email,
    password,
    roles: ["super_admin"],
    status: "active",
  });

  console.log(`Super administrator created: ${user.email}`);
} catch (error) {
  console.error("Administrator bootstrap failed:", error.message);
  process.exitCode = 1;
} finally {
  const mongoose = await import("mongoose");
  await mongoose.default.disconnect();
}
