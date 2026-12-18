import { loadEnv } from "../config/env.js";
import { connectDatabase } from "../config/database.js";
import { Institution } from "../models/Institution.js";

const config = loadEnv();

if (!config.mongoUri) {
  throw new Error("MONGODB_URI is required to seed the database. Configure server/.env first.");
}

try {
  await connectDatabase(config.mongoUri);
  const institution = await Institution.findOneAndUpdate(
    { slug: "campus360-demo" },
    {
      $setOnInsert: {
        name: "Campus360 Demo Institution",
        code: "CAMPUS360-DEMO",
        slug: "campus360-demo",
        institutionType: "other",
        academicConfiguration: {
          model: "semester",
          gradingScaleName: "institution-defined",
          regulationLabel: "institution-defined",
        },
      },
    },
    { new: true, upsert: true, runValidators: true },
  );

  console.log(`Seed ready: ${institution.name} (${institution._id})`);
} catch (error) {
  console.error("Database seed failed:", error.message);
  process.exitCode = 1;
} finally {
  const mongoose = await import("mongoose");
  await mongoose.default.disconnect();
}
