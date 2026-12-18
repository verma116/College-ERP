import { hasPermissions } from "./permissions.js";

export function authorizePermissions(...requiredPermissions) {
  return function authorizePermissionRequest(req, res, next) {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Authentication is required." });
    }
    if (!hasPermissions(req.user, requiredPermissions)) {
      return res.status(403).json({ success: false, message: "You do not have the required permission." });
    }
    return next();
  };
}

// Apply after authentication. A super administrator may cross institution boundaries;
// all other users must match the institution in the route parameter.
export function enforceInstitutionScope(paramName = "institutionId") {
  return function enforceScope(req, res, next) {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Authentication is required." });
    }
    if (req.user.roles?.includes("super_admin")) return next();

    const requestedInstitution = req.params[paramName];
    const assignedInstitution = req.user.institution?.toString?.() || req.user.institution;

    if (!assignedInstitution || requestedInstitution !== assignedInstitution) {
      return res.status(403).json({ success: false, message: "Access outside your institution is not permitted." });
    }
    return next();
  };
}

export function institutionQueryScope(user, query = {}) {
  if (user?.roles?.includes("super_admin")) return { ...query };
  return { ...query, institution: user?.institution || null };
}
