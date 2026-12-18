# Phase 08 — Faculty records (initial management API)

## Implemented

- Faculty profile schema linked to an institution and department.
- Institution-scoped unique employee ID and email.
- Employment type, designation, joining date, status, qualifications and specialization.
- Paginated faculty list with name/employee-ID/email search and department/status filters.
- Create endpoint verifies that the selected department belongs to the route institution.
- Read-one and allowlisted profile update endpoints.
- Authentication, permission checks and institution scope on every endpoint.

## Endpoints

All endpoints use `/api/v1/institutions/:institutionId/faculty`.

| Method | Path | Permission |
|---|---|---|
| GET | `/` | faculty:read |
| POST | `/` | faculty:manage |
| GET | `/:facultyId` | faculty:read |
| PATCH | `/:facultyId` | faculty:manage |

List query parameters: `page` (default 1), `limit` (default 20, maximum 100), `search`, `status`, and `department`.

## Create faculty payload

```json
{
  "employeeId": "EMP-2026-001",
  "fullName": "Sample Faculty",
  "email": "faculty@example.edu",
  "phone": "+91 9000000000",
  "department": "<department-id>",
  "designation": "Assistant Professor",
  "employmentType": "permanent",
  "joiningDate": "2026-07-01",
  "qualifications": ["M.Tech"],
  "specialization": "Distributed Systems"
}
```

The institution ID is derived from the URL and authenticated scope, not accepted from the request body.

## Verification

```powershell
cd server
npm install
npm test
```

## Remaining work

Faculty portal accounts and invitation/provisioning, subject and class assignments, workload allocation, leave/availability, payroll integration, document storage, bulk import, audit history and faculty-specific record access remain pending. Subject assignments depend on the Phase 09 academic subject model.
