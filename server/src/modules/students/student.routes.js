import { Router } from "express";
import { authenticate } from "../auth/auth.middleware.js";
import { authorizePermissions, enforceInstitutionScope } from "../auth/authorization.middleware.js";
import { PERMISSIONS } from "../auth/permissions.js";
import { studentController as controller } from "./student.controller.js";

export function studentRouter(config) {
  const router = Router({ mergeParams: true });
  const auth = authenticate(config);
  const scope = enforceInstitutionScope();

  router.get("/", auth, authorizePermissions(PERMISSIONS.STUDENT_READ), scope, controller.list);
  router.post("/", auth, authorizePermissions(PERMISSIONS.STUDENT_MANAGE), scope, controller.create);
  router.get("/:studentId", auth, authorizePermissions(PERMISSIONS.STUDENT_READ), scope, controller.get);
  router.patch("/:studentId", auth, authorizePermissions(PERMISSIONS.STUDENT_MANAGE), scope, controller.update);

  return router;
}
