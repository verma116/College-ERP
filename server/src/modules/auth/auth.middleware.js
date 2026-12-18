import jwt from "jsonwebtoken";
import { User } from "../../models/User.js";

export function authenticate(config) {
  return async function authenticateRequest(req, res, next) {
    const header = req.headers.authorization || "";
    const [scheme, token] = header.split(" ");

    if (scheme !== "Bearer" || !token) {
      return res.status(401).json({
        success: false,
        message: "Authentication is required.",
      });
    }

    try {
      const payload = jwt.verify(token, config.jwtSecret);
      if (!payload.sub) throw new Error("Token subject is missing.");

      const user = await User.findById(payload.sub).select(
        "fullName email roles institution status",
      );

      if (!user || user.status !== "active") {
        return res.status(401).json({
          success: false,
          message: "The account is unavailable.",
        });
      }

      req.user = user;
      return next();
    } catch {
      return res.status(401).json({
        success: false,
        message: "The access token is invalid or expired.",
      });
    }
  };
}

export function authorize(...allowedRoles) {
  return function authorizeRequest(req, res, next) {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication is required.",
      });
    }

    const hasPermission = req.user.roles.some((role) =>
      allowedRoles.includes(role),
    );

    if (!hasPermission) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to access this resource.",
      });
    }

    return next();
  };
}
