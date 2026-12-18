# Campus360 — College ERP Management System

> **Status: Documentation baseline.** This repository currently defines the proposed product, architecture and implementation plan. The application source code and features are not yet implemented.

Campus360 is a planned, configurable College ERP for engineering institutions. It aims to unify admissions, student and faculty records, academics, attendance, examinations, fees, timetable, library, placements and campus services in one role-aware web application.

## Technology

- Frontend: React, Vite, React Router, Axios, Lucide React
- Backend: Node.js, Express
- Database: MongoDB, Mongoose
- Validation: Zod
- Authentication: secure HTTP-only cookie-based sessions or short-lived JWT access tokens
- Testing: Vitest, Supertest, React Testing Library; browser E2E tooling to be selected
- Planned hosting: Vercel, Render and MongoDB Atlas, subject to validation

## Architecture

The proposed architecture is a **modular monolith**. React calls a versioned Express REST API (`/api/v1`). The API applies authentication, authorization and validation before domain services access MongoDB or integration adapters. Provider-specific integrations (payments, email, file storage and biometric devices) remain behind adapters.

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

## Documentation

| Document | Description |
|---|---|
| [Requirements](docs/requirements/README.md) | Product scope, functional and non-functional requirements |
| [Architecture](docs/architecture/README.md) | Layers, module boundaries, integrations and decisions |
| [Modules](docs/modules/README.md) | Feature scope and rules for each ERP module |
| [Database](docs/database/README.md) | Proposed collections, relationships, constraints and examples |
| [Workflows](docs/workflows/README.md) | Cross-module business workflows |
| [API design](docs/api/README.md) | REST conventions, response envelopes and validation |
| [Security](docs/security/README.md) | Authentication, authorization, privacy and audit controls |
| [Testing](docs/testing/README.md) | Test layers, critical scenarios and definition of done |
| [Deployment](docs/deployment/README.md) | Environment and production deployment plan |
| [Roadmap](docs/roadmap/README.md) | All 25 implementation phases and exit criteria |

## Repository status

| Area | Status |
|---|---|
| Product scope and documentation | Baseline created |
| Architecture and conceptual data model | Proposed; subject to implementation review |
| Frontend and backend source | Not yet implemented |
| Database schemas and APIs | Not yet implemented |
| Integrations and automated tests | Not yet implemented |
| Production deployment | Not yet configured |

A milestone is complete only after its code, integration and acceptance tests work. Planned capabilities in these documents must not be interpreted as already delivered functionality.

## Design principles

- Configurable academic calendars, regulations, credits and grading; no university-specific hardcoding.
- Backend-enforced role and record-level permissions.
- Auditable changes to important academic and financial records.
- Data integrity, idempotent payment processing and conflict prevention.
- Incremental end-to-end implementation with tests at every milestone.

## License

No open-source license has been selected. All rights are reserved by the repository owner until a license is added.