import { Router } from "express";
import rateLimit from "express-rate-limit";
import { createAuthController } from "./auth.controller.js";
import { authenticate } from "./auth.middleware.js";

export function authRouter(config) {
  const router = Router();
  const controller = createAuthController(config);

  const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: {
      success: false,
      message: "Too many login attempts. Please try again later.",
    },
  });

  router.post("/login", loginLimiter, controller.login);
  router.get("/me", authenticate(config), controller.me);

  return router;
}
