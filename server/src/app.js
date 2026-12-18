import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { notFoundHandler } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { authRouter } from "./modules/auth/auth.routes.js";
import { institutionRouter } from "./modules/institutions/institution.routes.js";
import { studentRouter } from "./modules/students/student.routes.js";
import { facultyRouter } from "./modules/faculty/faculty.routes.js";
import { academicsRouter } from "./modules/academics/academics.routes.js";
import { attendanceRouter } from "./modules/attendance/attendance.routes.js";

export function createApp(config) {
  const app = express();

  app.disable("x-powered-by");
  app.use(helmet());
  app.use(cors({
    origin: config.clientUrl,
    credentials: true,
  }));
  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: true, limit: "1mb" }));

  if (config.nodeEnv !== "test") {
    app.use(morgan(config.nodeEnv === "production" ? "combined" : "dev"));
  }

  app.use("/api/v1/auth", authRouter(config));
  app.use("/api/v1/institutions", institutionRouter(config));
  app.use("/api/v1/institutions/:institutionId/students", studentRouter(config));
  app.use("/api/v1/institutions/:institutionId/faculty", facultyRouter(config));
  app.use("/api/v1/institutions/:institutionId/academics", academicsRouter(config));
  app.use("/api/v1/institutions/:institutionId/attendance", attendanceRouter(config));

  app.get("/", (req, res) => {
    res.json({
      success: true,
      message: "Welcome to Campus360 ERP API",
      version: "1.0.0",
    });
  });

  app.get("/api/v1/health", (req, res) => {
    res.status(200).json({
      success: true,
      message: "Campus360 API is running",
      data: {
        application: "Campus360",
        environment: config.nodeEnv,
        status: "healthy",
        timestamp: new Date().toISOString(),
      },
    });
  });

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
