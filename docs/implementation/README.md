# Implementation Guides

This section maps each implementation milestone to exact repository paths, setup commands, source code and verification steps.

## Current source baseline
The repository contains the Phase 02 starter scaffold, Phase 03 database foundation, initial Phase 04/05 identity and authorization foundations, and initial Phase 06–10 domain APIs:
- React/Vite frontend and Express API.
- Mongoose institution, department, academic-year, program, student and faculty models plus demo seed.
- User model with bcrypt password hashing.
- JWT login, authenticated profile endpoint, bearer authentication and login throttling.
- One-time first-super-admin bootstrap command.
- Role and permission middleware plus institution-scope helpers.
- Institution, student and faculty APIs with route-access tests.
- Academic term and curriculum subject models with institution-bound validation.\n- Attendance session and record APIs with duplicate prevention and student/program checks.
- Automated backend tests and GitHub Actions CI.

## Guides
- [Phase 02 — Project setup and first run](phase-02-project-setup.md)
- [Phase 03 — Database foundation](phase-03-database-foundation.md)
- [Phase 04 — Authentication](phase-04-authentication.md)
- [Phase 05 — Authorization](phase-05-authorization.md)
- [Phase 06 — Institution administration](phase-06-institution-administration.md)
- [Phase 07 — Student records](phase-07-students.md)
- [Phase 08 — Faculty records](phase-08-faculty.md)
- [Phase 09 — Academic structure](phase-09-academics.md)
- [Phase 10 — Attendance](phase-10-attendance.md)

## How implementation documentation will be organized
Each phase guide should include:
1. Goal and prerequisites.
2. Exact PowerShell commands.
3. Exact file paths to create or update.
4. Complete source code for each file.
5. Explanation of important decisions.
6. How to run the feature.
7. Positive and negative test cases.
8. Common errors and fixes.
9. Acceptance checklist.
10. Git commit command.

Further guides will be added in dependency order: institution administration, students, faculty, academics, attendance, examinations, finance and remaining modules. A module is marked implemented only after its source and tests are present and verified.
