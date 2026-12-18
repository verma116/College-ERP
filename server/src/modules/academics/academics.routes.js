import { Router } from "express";
import { authenticate } from "../auth/auth.middleware.js";
import { authorizePermissions, enforceInstitutionScope } from "../auth/authorization.middleware.js";
import { PERMISSIONS } from "../auth/permissions.js";
import { academicsController as controller } from "./academics.controller.js";

export function academicsRouter(config) {
  const router = Router({ mergeParams: true });
  const auth = authenticate(config);
  const scope = enforceInstitutionScope();

  router.get("/terms", auth, authorizePermissions(PERMISSIONS.ACADEMICS_READ), scope, controller.listTerms);
  router.post("/terms", auth, authorizePermissions(PERMISSIONS.ACADEMICS_MANAGE), scope, controller.createTerm);
  router.get("/subjects", auth, authorizePermissions(PERMISSIONS.ACADEMICS_READ), scope, controller.listSubjects);
  router.post("/subjects", auth, authorizePermissions(PERMISSIONS.ACADEMICS_MANAGE), scope, controller.createSubject);

  return router;
}
