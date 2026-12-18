# Phase 06 — Institution administration (initial API)

## Implemented endpoints

All endpoints are versioned under `/api/v1/institutions`.

| Method | Path | Access |
|---|---|---|
| POST | `/` | super_admin |
| GET | `/` | super_admin |
| GET | `/:institutionId` | institution:read |
| PATCH | `/:institutionId` | institution:update |
| GET/POST | `/:institutionId/departments` | institution:read / institution:update |
| GET/POST | `/:institutionId/academic-years` | academics:read / institution:update |
| GET/POST | `/:institutionId/programs` | academics:read / institution:update |

Every institution-specific route authenticates the caller, checks the required permission and enforces institution scope. Only a platform super administrator can create a new institution. Program creation verifies that its department belongs to the same institution.

## Example: create an institution

```http
POST /api/v1/institutions
Authorization: Bearer <super-admin-token>
Content-Type: application/json
```

```json
{
  "name": "Example Institute of Technology",
  "code": "EIT",
  "slug": "example-institute",
  "institutionType": "autonomous",
  "academicConfiguration": {
    "model": "semester",
    "gradingScaleName": "CBCS",
    "regulationLabel": "2026"
  }
}
```

## Example: create a department

```http
POST /api/v1/institutions/<institutionId>/departments
Authorization: Bearer <institution-admin-token>
Content-Type: application/json
```

```json
{
  "name": "Computer Science and Engineering",
  "code": "CSE",
  "description": "Computer science academic department"
}
```

The API assigns the institution from the route parameter; it does not trust an institution value in the request body.

## Local verification

```powershell
cd server
npm install
npm test
```

Use the Phase 03 seed command to create the demo institution, then bootstrap the first super administrator using the instructions in the Phase 04 guide. A live API workflow additionally requires a running MongoDB instance and valid account tokens.

## Scope and limitations

This is the first administration API slice. Campus/building management, administrator-managed user provisioning, audit history, pagination, advanced filtering and frontend management screens remain future work. Production use also requires integration tests against a disposable MongoDB database.
