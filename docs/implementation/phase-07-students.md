# Phase 07 — Student records (initial management API)

## Implemented

- Student schema linked to an institution, department, program and academic year.
- Institution-scoped unique admission number.
- Student list with pagination, optional name search and enrollment-status filter.
- Create endpoint validates that department, program and academic year belong to the route institution; program must belong to the selected department.
- Read-one and limited profile update endpoints.
- Authentication, permission checks and institution-scope middleware on every route.

## Endpoints

All routes use `/api/v1/institutions/:institutionId/students`.

| Method | Path | Permission |
|---|---|---|
| GET | `/` | student:read |
| POST | `/` | student:manage |
| GET | `/:studentId` | student:read |
| PATCH | `/:studentId` | student:manage |

List query parameters: `page` (default 1), `limit` (default 20, max 100), `search` and `status`.

## Create student payload

```json
{
  "admissionNumber": "C360-2026-0001",
  "fullName": "Sample Student",
  "email": "student@example.edu",
  "phone": "+91 9000000000",
  "department": "<department-id>",
  "program": "<program-id>",
  "academicYear": "<academic-year-id>"
}
```

The institution ID is taken from the authenticated route scope and cannot be overridden in the body.

## Verification

```powershell
cd server
npm install
npm test
```

## Remaining work

This is not the full admission lifecycle. Application forms, document uploads, guardian records and verification, approval workflows, student portal account linking, bulk import/export, audit history and record-level student/parent access remain pending. Production data access must be audited and further privacy controls added.
