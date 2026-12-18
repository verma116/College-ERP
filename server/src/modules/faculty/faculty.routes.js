import { Router } from "express";
import { authenticate } from "../auth/auth.middleware.js";
import { authorizePermissions, enforceInstitutionScope } from "../auth/authorization.middleware.js";
import { PERMISSIONS } from "../auth/permissions.js";
import { facultyController as controller } from "./faculty.controller.js";

export function facultyRouter(config) {
  const router = Router({ mergeParams: true });
  const auth = authenticate(config);
  const scope = enforceInstitutionScope();

  router.get("/", auth, authorizePermissions(PERMISSIONS.FACULTY_READ), scope, controller.list);
  router.post("/", auth, authorizePermissions(PERMISSIONS.FACULTY_MANAGE), scope, controller.create);
  router.get("/:facultyId", auth, authorizePermissions(PERMISSIONS.FACULTY_READ), scope, controller.get);
  router.patch("/:facultyId", auth, authorizePermissions(PERMISSIONS.FACULTY_MANAGE), scope, controller.update);

  return router;
}
