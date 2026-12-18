# Phase 05 — Authorization and institution scoping

## Implemented foundation

- Stable permission identifiers in `server/src/modules/auth/permissions.js`.
- Role-to-permission registry and an all-required-permissions check.
- `authorizePermissions(...permissions)` route middleware.
- `enforceInstitutionScope()` for routes containing an institution ID.
- `institutionQueryScope(user, query)` helper to add institution filters to database queries.
- Unit/API tests for role permissions, denial and institution isolation.

## Route usage

Always authenticate first, then authorize, then apply resource scope before reading or mutating institution-owned data:

```js
router.get(
  "/:institutionId/students",
  authenticate(config),
  authorizePermissions(PERMISSIONS.STUDENT_READ),
  enforceInstitutionScope(),
  listStudents,
);
```

For collection queries, apply the query scope rather than trusting a client-supplied institution filter:

```js
const filter = institutionQueryScope(req.user, { status: "active" });
const students = await Student.find(filter);
```

A `super_admin` can cross institution boundaries. Other users must be associated with the institution they access. Do not use these helpers as a substitute for record-level checks (for example, verifying that a parent is linked to the requested student).

## Verification

```powershell
cd server
npm install
npm test
```

## Important limitation

The role-permission registry is an initial baseline and must be reviewed with the institution before production. Permission checks only protect routes where middleware is explicitly attached. Every new route must include authentication, permission checks and institution/record-level scoping as appropriate.
