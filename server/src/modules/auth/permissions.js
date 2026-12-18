// Permission names are stable API identifiers used by backend route guards.
export const PERMISSIONS = Object.freeze({
  INSTITUTION_READ: "institution:read",
  INSTITUTION_UPDATE: "institution:update",
  USER_READ: "user:read",
  USER_MANAGE: "user:manage",
  STUDENT_READ: "student:read",
  STUDENT_MANAGE: "student:manage",
  FACULTY_READ: "faculty:read",
  FACULTY_MANAGE: "faculty:manage",
  ACADEMICS_READ: "academics:read",
  ACADEMICS_MANAGE: "academics:manage",
  ATTENDANCE_READ: "attendance:read",
  ATTENDANCE_MARK: "attendance:mark",
  EXAMINATIONS_READ: "examinations:read",
  EXAMINATIONS_MANAGE: "examinations:manage",
  FINANCE_READ: "finance:read",
  FINANCE_MANAGE: "finance:manage",
  REPORTS_READ: "reports:read",
});

const rolePermissions = {
  super_admin: Object.values(PERMISSIONS),
  institution_admin: Object.values(PERMISSIONS).filter(
    (permission) => permission !== PERMISSIONS.INSTITUTION_UPDATE,
  ).concat(PERMISSIONS.INSTITUTION_UPDATE),
  principal: [
    PERMISSIONS.INSTITUTION_READ,
    PERMISSIONS.STUDENT_READ,
    PERMISSIONS.FACULTY_READ,
    PERMISSIONS.ACADEMICS_READ,
    PERMISSIONS.ATTENDANCE_READ,
    PERMISSIONS.EXAMINATIONS_READ,
    PERMISSIONS.FINANCE_READ,
    PERMISSIONS.REPORTS_READ,
  ],
  hod: [
    PERMISSIONS.STUDENT_READ,
    PERMISSIONS.FACULTY_READ,
    PERMISSIONS.ACADEMICS_READ,
    PERMISSIONS.ATTENDANCE_READ,
    PERMISSIONS.EXAMINATIONS_READ,
    PERMISSIONS.REPORTS_READ,
  ],
  faculty: [
    PERMISSIONS.STUDENT_READ,
    PERMISSIONS.ACADEMICS_READ,
    PERMISSIONS.ATTENDANCE_READ,
    PERMISSIONS.ATTENDANCE_MARK,
    PERMISSIONS.EXAMINATIONS_READ,
  ],
  student: [PERMISSIONS.ACADEMICS_READ, PERMISSIONS.ATTENDANCE_READ, PERMISSIONS.EXAMINATIONS_READ],
  parent: [PERMISSIONS.ATTENDANCE_READ, PERMISSIONS.EXAMINATIONS_READ],
  accountant: [PERMISSIONS.FINANCE_READ, PERMISSIONS.FINANCE_MANAGE, PERMISSIONS.REPORTS_READ],
  librarian: [],
  placement_officer: [PERMISSIONS.STUDENT_READ, PERMISSIONS.REPORTS_READ],
  hostel_warden: [PERMISSIONS.STUDENT_READ],
  transport_manager: [PERMISSIONS.STUDENT_READ],
};

export function permissionsForRoles(roles = []) {
  const permissions = new Set();
  for (const role of roles) {
    for (const permission of rolePermissions[role] || []) permissions.add(permission);
  }
  return [...permissions];
}

export function hasPermissions(user, requiredPermissions = []) {
  if (!user) return false;
  if (user.roles?.includes("super_admin")) return true;
  const granted = new Set(permissionsForRoles(user.roles));
  return requiredPermissions.every((permission) => granted.has(permission));
}
