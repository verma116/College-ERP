import { Router } from "express";
import { authenticate, authorize } from "../auth/auth.middleware.js";
import { authorizePermissions, enforceInstitutionScope } from "../auth/authorization.middleware.js";
import { PERMISSIONS } from "../auth/permissions.js";
import { institutionController as controller } from "./institution.controller.js";

export function institutionRouter(config) {
  const router = Router();
  const auth = authenticate(config);
  const institutionScope = enforceInstitutionScope();

  // Only the platform super administrator can register a new institution.
  router.post("/", auth, authorize("super_admin"), controller.create);
  router.get("/", auth, authorize("super_admin"), controller.list);

  router.get("/:institutionId", auth, authorizePermissions(PERMISSIONS.INSTITUTION_READ), institutionScope, controller.get);
  router.patch("/:institutionId", auth, authorizePermissions(PERMISSIONS.INSTITUTION_UPDATE), institutionScope, controller.update);

  router.get("/:institutionId/departments", auth, authorizePermissions(PERMISSIONS.INSTITUTION_READ), institutionScope, controller.listDepartments);
  router.post("/:institutionId/departments", auth, authorizePermissions(PERMISSIONS.INSTITUTION_UPDATE), institutionScope, controller.createDepartment);

  router.get("/:institutionId/academic-years", auth, authorizePermissions(PERMISSIONS.ACADEMICS_READ), institutionScope, controller.listAcademicYears);
  router.post("/:institutionId/academic-years", auth, authorizePermissions(PERMISSIONS.INSTITUTION_UPDATE), institutionScope, controller.createAcademicYear);

  router.get("/:institutionId/programs", auth, authorizePermissions(PERMISSIONS.ACADEMICS_READ), institutionScope, controller.listPrograms);
  router.post("/:institutionId/programs", auth, authorizePermissions(PERMISSIONS.INSTITUTION_UPDATE), institutionScope, controller.createProgram);

  return router;
}
