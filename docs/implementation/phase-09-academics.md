# Phase 09 — Academic structure (initial API)

## Implemented

- Institution-scoped academic term model linked to an academic year.
- Term sequence and date-range validation.
- Subject model linked to institution, department, program, academic year and term.
- Curriculum version label, credit value, subject type and weekly lecture/tutorial/practical hours.
- Term and subject list/create endpoints.
- Create operations verify that all linked records belong to the same institution; a subject's term must belong to the selected academic year and its program must belong to the selected department.
- Authentication, academic permissions and institution scope on all routes.

## Endpoints

Base path: `/api/v1/institutions/:institutionId`.

| Method | Path | Permission |
|---|---|---|
| GET | `/terms` | academics:read |
| POST | `/terms` | academics:manage |
| GET | `/subjects` | academics:read |
| POST | `/subjects` | academics:manage |

## Create term

```json
{
  "academicYear": "<academic-year-id>",
  "name": "Semester 1",
  "sequence": 1,
  "startDate": "2026-08-01",
  "endDate": "2026-12-15",
  "status": "planned"
}
```

## Create subject

```json
{
  "department": "<department-id>",
  "program": "<program-id>",
  "academicYear": "<academic-year-id>",
  "academicTerm": "<term-id>",
  "code": "CS301",
  "name": "Database Systems",
  "credits": 4,
  "subjectType": "core",
  "curriculumVersion": "2026",
  "weeklyLectureHours": 3,
  "weeklyTutorialHours": 1,
  "weeklyPracticalHours": 2
}
```

The design does not hard-code a university, grading scheme or semester-only institution policy. Each institution controls its own academic years, term labels and curriculum version strings.

## Verification

```powershell
cd server
npm install
npm test
```

## Remaining work

Curriculum approval/version publishing, student cohort enrollment, subject prerequisites, faculty/class allocation, grading regulations, timetable integration and bulk curriculum import remain pending. Faculty teaching assignments should be implemented after this subject model is available.
