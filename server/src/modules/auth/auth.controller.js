import jwt from "jsonwebtoken";
import { User } from "../../models/User.js";

export function createAuthController(config) {
  return {
    async login(req, res, next) {
      try {
        const email = String(req.body.email || "").trim().toLowerCase();
        const password = req.body.password;

        if (!email || typeof password !== "string" || !password) {
          return res.status(400).json({
            success: false,
            message: "Email and password are required.",
          });
        }

        const user = await User.findOne({ email }).select("+password");
        const passwordMatches = user
          ? await user.comparePassword(password)
          : false;

        if (!user || !passwordMatches || user.status !== "active") {
          return res.status(401).json({
            success: false,
            message: "Invalid email or password.",
          });
        }

        user.lastLoginAt = new Date();
        await user.save({ validateBeforeSave: false });

        const accessToken = jwt.sign(
          {
            sub: user.id,
            roles: user.roles,
            institution: user.institution?.toString() || null,
          },
          config.jwtSecret,
          { expiresIn: config.jwtExpiresIn || "8h" },
        );

        return res.status(200).json({
          success: true,
          message: "Login successful.",
          data: {
            accessToken,
            tokenType: "Bearer",
            expiresIn: config.jwtExpiresIn || "8h",
            user: {
              id: user.id,
              fullName: user.fullName,
              email: user.email,
              roles: user.roles,
              institution: user.institution,
            },
          },
        });
      } catch (error) {
        return next(error);
      }
    },

    async me(req, res) {
      return res.status(200).json({
        success: true,
        data: {
          id: req.user.id,
          fullName: req.user.fullName,
          email: req.user.email,
          roles: req.user.roles,
          institution: req.user.institution,
        },
      });
    },
  };
}
