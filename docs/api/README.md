# API Design and Conventions

**Status:** Proposed API contract conventions. Endpoints are not implemented yet.

## 1. Base path
All application APIs are planned under `/api/v1`.

## 2. Resource naming
Use plural nouns and HTTP methods consistently.

| Method | Meaning |
|---|---|
| GET | Read collection or resource |
| POST | Create or initiate an action |
| PATCH | Partial update or state transition |
| PUT | Full replacement when appropriate |
| DELETE | Remove only when lifecycle and retention rules permit |

### Planned student endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | /api/v1/students | Search/list students |
| POST | /api/v1/students | Create student |
| GET | /api/v1/students/:studentId | Read student |
| PATCH | /api/v1/students/:studentId | Update student |
| POST | /api/v1/students/:studentId/archive | Archive student |
| GET | /api/v1/students/:studentId/attendance | Authorized attendance summary |
| GET | /api/v1/students/:studentId/fees | Authorized fee summary |
| GET | /api/v1/students/:studentId/results | Published result summary |

## 3. Response envelope

Successful response example:

```json
{
  "success": true,
  "message": "Student created successfully",
  "data": { "id": "resource-id" },
  "meta": null
}
```

Validation error example:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "email", "message": "Enter a valid email address" }
  ]
}
```

Do not expose stack traces, database internals, secrets or private fields in production responses.

## 4. Pagination and filtering
Collection endpoints should support consistent `page`, `limit` (server-enforced maximum), `sort`, `search` and explicit filters such as `status`, `departmentId` or `academicYearId`. Return pagination metadata where practical. Consider cursor pagination for high-volume collections.

## 5. Validation
- Validate path, query and body inputs.
- Reject unknown or disallowed fields where appropriate.
- Normalize email and identifiers consistently.
- Validate ObjectIds, enum values and status transitions.
- Enforce business rules in services, not only request schemas.

## 6. Authentication and authorization
Protected routes require authenticated identity. Each operation also checks permission and resource scope. A role name supplied by the client is never trusted.

## 7. Status codes
Use standard HTTP status codes: 200, 201, 204, 400, 401, 403, 404, 409, 422 and 500 as appropriate. Keep error semantics consistent.

## 8. Idempotency
Require idempotency protection for payment creation/confirmation and other operations where retrying could create duplicate effects. Webhook event IDs and provider references should be uniquely constrained.

## 9. File APIs
Use allowlisted MIME types/extensions, size limits, malware scanning where available and private object storage. Store metadata and authorization scope in the database. Do not trust a filename or client-provided content type alone.

## 10. Versioning and API documentation
Breaking changes require a versioning strategy. Publish OpenAPI documentation once routes are implemented and validate examples against actual responses.
