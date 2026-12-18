# Implementation Roadmap — 25 Phases

This roadmap defines delivery sequence and verification gates. A phase is not complete merely because folders or screens exist; it is complete when its implementation and acceptance tests pass.

| Phase | Milestone | Deliverables | Exit gate |
|---:|---|---|---|
| 01 | Requirements and planning | Scope, personas, workflows, requirements | Baseline reviewed |
| 02 | Project setup | React/Vite, Express, Git, environment config | Both apps run and health endpoint works |
| 03 | Database | Mongoose connection, schemas, indexes, seeds | CI passed — schema tests; live DB integration pending |
| 04 | Authentication | User model, password hashing, JWT login, bearer middleware, role gate | In progress — JWT login and middleware implemented; logout/reset/revocation remain |
| 05 | Authorization | Role gate middleware foundation | In progress — permission catalog and institution-scope helpers implemented; record-level checks remain |
| 06 | Administration | Institution, departments, academic years and programs API | Initial API committed; CI verification pending; campuses/audit/UI remain |
| 07 | Students | Student model and institution-scoped management API | Initial record API committed; admission/guardian lifecycle pending |
| 08 | Faculty | Faculty profile model and institution-scoped CRUD API | Initial profile API committed; account provisioning/teaching assignments/workload pending |
| 09 | Academics | Academic term and curriculum subject models plus initial APIs | Initial term/subject APIs committed; enrollment/prerequisites/version approval pending |
| 10 | Attendance | Session and bulk attendance-record APIs | Initial marking API committed; corrections, reports and biometric integration pending |
| 11 | Examinations | Schedules, marks, grading, publication | Regulation-based result workflow passes |
| 12 | Finance | Fees, invoices, payments, receipts, refunds | Verification/reconciliation pass |
| 13 | Timetable | Slots, rooms, faculty, conflict checks | Conflicts rejected |
| 14 | Library | Catalog, copies, circulation | Issue/return integrity passes |
| 15 | Placement | Companies, drives, eligibility, applications | Drive lifecycle works |
| 16 | Parent portal | Guardian linking and restricted views | Cross-student access denied |
| 17 | Hostel | Rooms, beds, allocations, occupancy | Capacity constraints pass |
| 18 | Transport | Vehicles, routes, stops, allocations | Route/allocation rules pass |
| 19 | Inventory | Suppliers, stock ledger, assets | Stock reconciliation passes |
| 20 | Grievance | Submission, assignment, escalation, resolution | Confidentiality/workflow tests pass |
| 21 | Alumni | Profiles, events, engagement | Alumni lifecycle works |
| 22 | Communication | Notices, notifications, delivery | Audience/delivery tests pass |
| 23 | Testing and security | Automated tests, review, defect fixes | Release gates pass |
| 24 | Deployment | Hosting, monitoring, backups | Smoke tests and recovery plan pass |
| 25 | Documentation and handover | User guides, API docs, diagrams, report | Documentation reviewed |

## Phase details

### Phase 01 — Requirements and planning
Confirm institution scope, personas, module boundaries and non-functional requirements. Define workflows, acceptance criteria, assumptions and out-of-scope items.  
**Exit:** requirements baseline reviewed.

### Phase 02 — Project setup
Create React/Vite client and Express server. Add scripts, environment templates, Git ignore rules and health endpoint. Establish linting and formatting conventions.  
**Exit:** client and API run locally and communicate.

### Phase 03 — Database foundation
Configure Mongoose connection and startup/shutdown behavior. Establish schema conventions, indexes, seed strategy and test database setup.  
**Exit:** CRUD, unique constraints and failure handling verified.

### Phase 04 — Authentication
Implement account provisioning, password hashing, session/token lifecycle and reset. Add login throttling and secure cookie configuration.  
**Exit:** login, logout, expiry, revocation and reset tests pass.

### Phase 05 — Authorization
Implement permission catalog and role assignments. Add server-side resource and institution scope checks.  
**Exit:** positive and negative access matrix passes.

### Phase 06 — Administration
Build institution, campus, department, program and settings workflows.  
**Exit:** configuration changes are validated and audited.

### Phase 07 — Student lifecycle
Build admission application, review, approval, registration, profile, guardian and enrollment.  
**Exit:** approved application creates one correctly linked student record.

### Phase 08 — Faculty
Initial faculty profile CRUD API is implemented with institution-scoped employee IDs, email uniqueness, department validation, status, employment type and qualifications. Faculty account provisioning, subject/class assignments and workload remain pending.  
**Exit:** faculty can access only assigned resources and all assignment scopes are tested.

### Phase 09 — Academics
Initial academic term and curriculum subject APIs are implemented. Terms are bounded by academic-year dates; subjects are validated against institution, department, program, academic year and term. Cohorts, enrollment, prerequisites, curriculum approval/version publishing and grading regulations remain pending.  
**Exit:** students enroll against correct curriculum versions.

### Phase 10 — Attendance
Build class sessions, attendance marking, correction approval and reporting. Add biometric adapter only after selecting a specific device/protocol.  
**Exit:** no duplicate session records and all corrections are auditable.

### Phase 11 — Examinations
Build exam setup, schedules, assessment components, marks, approval and publication.  
**Exit:** calculations match configured regulation test cases.

### Phase 12 — Finance
Build fee heads, fee structures, invoices, payment orders, webhook verification, receipts, refunds and reconciliation.  
**Exit:** duplicate/invalid provider events cannot double-credit an invoice.

### Phase 13 — Timetable
Build room/time/faculty/cohort allocation and conflict detection.  
**Exit:** conflicting schedules are rejected, including concurrent requests.

### Phase 14 — Library
Build catalog, copy inventory, issue, return, renewal and fine policy.  
**Exit:** copy availability and issue ledger remain consistent.

### Phase 15 — Placement
Build company, drive, eligibility, application, selection and offer workflows.  
**Exit:** eligibility and application state transitions are traceable.

### Phase 16 — Parent portal
Build invitation, relationship verification, linking and restricted student views.  
**Exit:** unauthorized student records cannot be accessed.

### Phase 17 — Hostel
Build buildings, rooms, beds, allocation, transfer and checkout.  
**Exit:** allocation cannot exceed capacity.

### Phase 18 — Transport
Build vehicles, drivers, routes, stops and student allocation.  
**Exit:** capacity and assignment rules are validated.

### Phase 19 — Inventory
Build suppliers, purchase records, assets and stock transaction ledger.  
**Exit:** stock reconciles from transaction history.

### Phase 20 — Grievance
Build intake, privacy scope, assignment, comments, escalation and resolution.  
**Exit:** confidential records remain restricted and status history is retained.

### Phase 21 — Alumni
Build alumni verification, profiles, cohorts, events and engagement.  
**Exit:** alumni records and preferences can be managed.

### Phase 22 — Communication
Build notices, audience targeting, in-app notifications and email adapter.  
**Exit:** delivery status and audience permissions are tested.

### Phase 23 — Quality and security
Run unit, API, integration, UI and end-to-end tests. Review authorization, privacy, payment, upload and operational controls.  
**Exit:** critical release gates pass and defects are tracked.

### Phase 24 — Production deployment
Deploy client/API/database integrations, configure HTTPS, monitoring, backups and rollback.  
**Exit:** production smoke tests pass and recovery process is documented.

### Phase 25 — Documentation and handover
Finalize architecture, API, database, user and deployment documentation. Prepare diagrams, test evidence, screenshots and project presentation.  
**Exit:** another developer can set up and understand the delivered system.

## Delivery discipline
- Work in dependency order.
- Commit after each verified milestone.
- Keep documentation synchronized with implementation.
- Use synthetic data outside approved production environments.
- Label integrations as planned until sandbox and production verification are complete.
