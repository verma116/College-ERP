# Product Requirements

**Status:** Baseline specification for planned implementation.

## Purpose
Campus360 is intended to provide a unified information system for engineering-college academic and campus operations. It should reduce fragmented spreadsheets and disconnected applications while supporting institution-specific academic configuration.

## Objectives
- Maintain trusted student, faculty and institutional records.
- Support the lifecycle from admission through graduation and alumni engagement.
- Coordinate curriculum, timetable, attendance, assessments and results.
- Manage fees and payments with verifiable transaction records.
- Support library, hostel, transport, inventory and placement operations.
- Provide role-specific access, reporting, auditability and data protection.

## Personas

| Persona | Responsibilities |
|---|---|
| Super Admin | Institution setup, user access and global configuration |
| Principal | Institution-level oversight |
| HOD | Department operations and academic oversight |
| Admission Officer | Applications and admission decisions |
| Admin Staff | Student and staff administration |
| Accountant | Fees, receipts and reconciliation |
| Faculty | Assigned classes, attendance and marks |
| Exam Controller | Examination setup and result publication |
| Librarian | Catalog and circulation |
| Placement Officer | Companies, drives and outcomes |
| Hostel Warden | Rooms and hostel operations |
| Transport Manager | Vehicles, routes and allocations |
| Inventory Manager | Assets and stock |
| Student | Own permitted academic and administrative data |
| Parent/Guardian | Permitted information for linked student(s) |
| Alumni | Alumni profile and engagement |

Roles and permissions must be configurable; this table is a starting persona catalogue.

## Functional requirements

### FR-01 Identity and access
- Authenticate users and terminate sessions.
- Allow authorized administrators to provision and disable accounts.
- Enforce role permissions and record-level access.
- Support password reset and session revocation.

### FR-02 Institution configuration
- Configure institution identity, campuses and departments.
- Configure programs, academic years, terms, sections and subjects.
- Configure regulation versions, grading scales and credit rules.
- Preserve historical configurations for past cohorts.

### FR-03 Admissions and students
- Capture applications and supporting documents.
- Review, approve, reject or request corrections.
- Create a student record after approval without duplicate identities.
- Maintain guardian, enrollment, status and document history.

### FR-04 Faculty and staff
- Maintain employment and qualification records.
- Assign departments, subjects and workload.
- Restrict access to personal and employment data.

### FR-05 Academics
- Maintain programs, curricula, subjects and credit values.
- Map students to cohorts and enrollments.
- Support electives and regulation-specific curriculum versions.

### FR-06 Attendance
- Create class sessions from approved schedules.
- Record and correct attendance under permission controls.
- Calculate attendance using configurable policies.
- Preserve correction history and source information.

### FR-07 Examinations
- Configure exam types, schedules and assessment components.
- Capture, validate and approve marks.
- Calculate grades using the applicable regulation version.
- Publish results with auditable state transitions.

### FR-08 Finance
- Configure fee heads, structures, installments and concessions.
- Generate invoices and track balances.
- Record offline payments and integrate an online gateway.
- Verify callbacks server-side; support receipts, refunds and reconciliation.

### FR-09 Timetable
- Schedule subjects, faculty, rooms and student groups.
- Detect room, faculty and cohort conflicts.
- Publish versioned timetables.

### FR-10 Campus services
- Library catalog, copy-level circulation, returns and fines.
- Placement companies, drives, eligibility and applications.
- Hostel buildings, rooms and allocations.
- Transport vehicles, routes, stops and allocations.
- Inventory, suppliers, stock movements and assets.
- Grievance submission, assignment, escalation and resolution.
- Alumni records and engagement.
- Notices and notifications.

### FR-11 Reporting and audit
- Provide role-appropriate operational reports.
- Support filtering, pagination and controlled exports.
- Record sensitive administrative actions and financial state changes.

## Non-functional requirements

| ID | Requirement |
|---|---|
| NFR-01 | Security: server-side authorization for protected operations |
| NFR-02 | Privacy: expose only data needed for the user's task |
| NFR-03 | Reliability: safe handling of database and integration failures |
| NFR-04 | Integrity: prevent duplicate payments and invalid allocations |
| NFR-05 | Usability: responsive and accessible interface |
| NFR-06 | Maintainability: modular code, tests and documentation |
| NFR-07 | Performance: pagination and indexed queries |
| NFR-08 | Auditability: trace important changes |
| NFR-09 | Portability: environment-based deployment configuration |
| NFR-10 | Recoverability: documented backup and restore procedures |

Quantitative performance and availability targets must be defined after expected user counts, traffic and hosting constraints are known.

## Assumptions and constraints
- Initial target is an engineering college.
- Academic structure must support autonomous and affiliated institutions.
- University-specific regulations are configuration data, not hardcoded logic.
- Initial architecture is a modular monolith.
- Payment, email, file storage and biometric capabilities depend on external providers and credentials.
- Personal and academic data require institution-approved retention and privacy policies.

## Initial out of scope
- Native Android/iOS applications.
- A universal biometric driver for every vendor.
- Automated university result retrieval without an authorized integration.
- Replacement of a full accounting suite without institution-specific requirements.
- AI-based student risk or performance decisions.

## Acceptance approach
A requirement is accepted only when its user flow is documented, positive and negative cases are tested, data persists correctly, permissions are verified, errors are handled and the UI is usable on supported screen sizes.

See [module specifications](../modules/README.md), [workflows](../workflows/README.md) and [testing strategy](../testing/README.md).
