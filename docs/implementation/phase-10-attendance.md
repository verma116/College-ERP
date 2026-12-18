# Phase 10 — Attendance (initial session and marking API)

## Implemented

- Attendance session model scoped to institution, subject and faculty.
- Unique session number per subject/date prevents duplicate sessions.
- Attendance record model with unique session/student key.
- Session creation validates active faculty and subject department/institution.
- Faculty users can create, view and mark only sessions associated with their linked faculty profile.
- Bulk attendance marking supports present, absent, late and excused states.
- Every submitted student must be active, belong to the institution and be enrolled in the subject's program.
- Re-submitting an existing student's status updates the same record (upsert) instead of creating duplicates.
- Session and record read APIs.

## Endpoints

Base path: `/api/v1/institutions/:institutionId/attendance`.

| Method | Path | Permission |
|---|---|---|
| GET | `/sessions` | attendance:read |
| POST | `/sessions` | attendance:mark |
| GET | `/sessions/:sessionId/records` | attendance:read |
| PUT | `/sessions/:sessionId/records` | attendance:mark |

## Create session

```json
{
  "subject": "<subject-id>",
  "faculty": "<faculty-id>",
  "sessionDate": "2026-12-18",
  "sessionNumber": 1,
  "topic": "Database normalization"
}
```

## Mark attendance

```json
{
  "records": [
    { "student": "<student-id-1>", "status": "present" },
    { "student": "<student-id-2>", "status": "absent", "remarks": "Not present" }
  ]
}
```

A single submission supports up to 500 students. Duplicate student IDs in the same payload are rejected. Existing records are updated by the unique session/student key.

## Verification

```powershell
cd server
npm install
npm test
```

## Remaining work

Correction approval and audit history, attendance percentage reports, minimum-attendance alerts, timetable-generated sessions, student/parent views, CSV export, concurrent-marking integration tests and biometric device adapters remain pending. A biometric integration must be built against the actual device/API specification selected by the institution.
