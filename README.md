# Campus360 — College ERP Management System

> **Current status: active implementation.** The starter, database foundation, initial authentication/authorization, institution administration, student, faculty, academic-structure and attendance APIs are committed. Most ERP workflows are still pending; see the [25-phase roadmap](docs/roadmap/README.md).

Campus360 is a configurable College ERP for engineering institutions. The target product unifies admissions, student and faculty records, academics, attendance, examinations, fees, timetable, library, placements and campus services in one role-aware web application.

## Technology

- Frontend: React, Vite, React Router, Axios, Lucide React
- Backend: Node.js, Express
- Database: MongoDB, Mongoose (institution, academic, student, faculty and attendance models)
- Security foundation: Helmet, CORS, bcrypt password hashing, JWT authentication, role/permission checks and institution scoping
- Automated backend tests and GitHub Actions CI
- Planned hosting: Vercel, Render and MongoDB Atlas, subject to validation

## Run locally

Prerequisites: Node.js LTS, npm, Git and (for database connectivity) MongoDB.

```powershell
git clone https://github.com/verma116/College-ERP.git
cd College-ERP

# Frontend dependencies
cd client
npm install
cd ..

# Backend dependencies
cd server
Copy-Item .env.example .env
npm install
cd ..
```

Start the API in PowerShell terminal 1:

```powershell
cd server
npm run dev
```

Start the frontend in PowerShell terminal 2:

```powershell
cd client
npm run dev
```

Open http://localhost:5173. Verify the API at http://localhost:5000/api/v1/health. Detailed instructions and troubleshooting are in the [Phase 02 setup guide](docs/implementation/phase-02-project-setup.md). Database and identity guides are indexed in [implementation docs](docs/implementation/README.md).

## Architecture

The application uses a **modular monolith**: React calls a versioned Express REST API (`/api/v1`). The API applies cross-cutting middleware before domain services access MongoDB or external integration adapters.

![Campus360 architecture](docs/assets/campus360-architecture.svg)

## Planned modules

1. Identity, authentication and authorization
2. Institution administration
3. Admissions and student lifecycle
4. Faculty and staff
5. Academic structure and curriculum
6. Attendance and biometric integration
7. Examinations and results
8. Fees, payments and scholarships
9. Timetable and classrooms
10. Library
11. Placement
12. Parent portal
13. Hostel
14. Transport
15. Inventory and assets
16. Grievance management
17. Alumni
18. Notices and notifications
19. Reports and audit

## Documentation and code map

| Area | Repository path |
|---|---|
| Product requirements | [docs/requirements](docs/requirements/README.md) |
| Architecture | [docs/architecture](docs/architecture/README.md) |
| Module specifications | [docs/modules](docs/modules/README.md) |
| Database design | [docs/database](docs/database/README.md) |
| Business workflows | [docs/workflows](docs/workflows/README.md) |
| API conventions | [docs/api](docs/api/README.md) |
| Security | [docs/security](docs/security/README.md) |
| Testing strategy | [docs/testing](docs/testing/README.md) |
| Deployment | [docs/deployment](docs/deployment/README.md) |
| 25-phase roadmap | [docs/roadmap](docs/roadmap/README.md) |
| Implementation guides and commands | [docs/implementation](docs/implementation/README.md) |
| Frontend source | [client/src](client/src) |
| Backend source | [server/src](server/src) |

## Repository status

| Area | Status |
|---|---|
| Product and engineering documentation | Baseline committed |
| Architecture diagrams | SVG diagrams committed |
| React frontend scaffold | CI build passed |
| Express API and health endpoint | Backend tests passed in CI; live MongoDB integration remains unverified |
| Database models | Institution, academic year, department, program, student, faculty, academic term, subject and attendance models committed |
| Authentication | Initial JWT login and bootstrap implemented; production hardening remains |
| Authorization | Role/permission and institution-scope foundations implemented; full record-level coverage remains |
| ERP business APIs | Institution, student, faculty, academic structure and attendance APIs committed; remaining modules pending |
| Automated backend tests and CI | CI pipeline configured; latest workflow result pending |
| Production deployment | Not configured |

A milestone is complete only after its code, integration and acceptance tests work. The implementation roadmap records the exit criteria for each phase.

## Design principles

- Configurable academic calendars, regulations, credits and grading; no university-specific hardcoding.
- Backend-enforced role and record-level permissions.
- Auditable changes to important academic and financial records.
- Data integrity, idempotent payment processing and conflict prevention.
- Incremental end-to-end implementation with tests at every milestone.

## License

No open-source license has been selected. All rights are reserved by the repository owner until a license is added.
