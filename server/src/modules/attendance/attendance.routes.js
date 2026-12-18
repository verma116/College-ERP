import { Router } from "express";
import { authenticate } from "../auth/auth.middleware.js";
import { authorizePermissions, enforceInstitutionScope } from "../auth/authorization.middleware.js";
import { PERMISSIONS } from "../auth/permissions.js";
import { attendanceController as controller } from "./attendance.controller.js";

export function attendanceRouter(config) {
  const router = Router({ mergeParams: true });
  const auth = authenticate(config);
  const scope = enforceInstitutionScope();

  router.get("/sessions", auth, authorizePermissions(PERMISSIONS.ATTENDANCE_READ), scope, controller.listSessions);
  router.post("/sessions", auth, authorizePermissions(PERMISSIONS.ATTENDANCE_MARK), scope, controller.createSession);
  router.get("/sessions/:sessionId/records", auth, authorizePermissions(PERMISSIONS.ATTENDANCE_READ), scope, controller.listRecords);
  router.put("/sessions/:sessionId/records", auth, authorizePermissions(PERMISSIONS.ATTENDANCE_MARK), scope, controller.markRecords);

  return router;
}
