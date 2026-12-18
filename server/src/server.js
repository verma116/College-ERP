import { loadEnv } from "./config/env.js";
import { connectDatabase } from "./config/database.js";
import { createApp } from "./app.js";

const config = loadEnv();

try {
  await connectDatabase(config.mongoUri);
  const app = createApp(config);
  const server = app.listen(config.port, () => {
    console.log(`Campus360 API listening on http://localhost:${config.port}`);
  });

  const shutdown = (signal) => {
    console.log(`${signal} received. Closing server...`);
    server.close(async () => {
      const mongoose = await import("mongoose");
      await mongoose.default.disconnect();
      process.exit(0);
    });
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
} catch (error) {
  console.error("Failed to start Campus360 API:", error.message);
  process.exit(1);
}
