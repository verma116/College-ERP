import "dotenv/config";

const requiredInProduction = ["MONGODB_URI", "JWT_SECRET"];

export function loadEnv() {
  if (process.env.NODE_ENV === "production") {
    const missing = requiredInProduction.filter((key) => !process.env[key]);
    if (missing.length) {
      throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
    }
  }

  return {
    nodeEnv: process.env.NODE_ENV || "development",
    port: Number(process.env.PORT || 5000),
    clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
    mongoUri: process.env.MONGODB_URI || "",
    jwtSecret: process.env.JWT_SECRET || "development-only-change-this-secret-before-deploying",
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || "8h",
  };
}
