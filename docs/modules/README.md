# Module Specifications

This document defines planned functional boundaries. Detailed field-level contracts will be refined during implementation.

## 1. Identity and access
**Actors:** Super Admin and authenticated roles.  
**Capabilities:** Account provisioning, login/logout, password reset, sessions, roles, permissions, suspension and audit history.  
**Rules:** Backend authorization is mandatory; roles do not automatically imply access to every record.

## 2. Institution administration
**Actors:** Super Admin and authorized administrators.  
**Capabilities:** Institution profile, campus, department, program, academic year, regulation and system settings.  
**Rules:** Academic configuration changes preserve historical versions used by existing cohorts.

## 3. Admissions and student lifecycle
**Actors:** Admission Officer, Admin Staff, Student.  
**Capabilities:** Application capture, document review, admission decisions, registration, profile, guardian records, enrollment, status changes and archival.  
**Rules:** Approval must not create duplicate identities; identifiers are institution-scoped.

## 4. Faculty and staff
**Actors:** Admin Staff, HOD, Faculty.  
**Capabilities:** Staff profile, employee identifier, department, designation, qualifications, subject assignment, workload and leave.  
**Rules:** Personal and employment data is restricted by role and purpose.

## 5. Academic management
**Actors:** Super Admin, Principal, HOD, Exam Controller.  
**Capabilities:** Programs, cohorts, terms, sections, subjects, curriculum, credits, electives, regulation versions and enrollment.  
**Rules:** Do not assume every institution uses the same semester structure, credit system or grading scale.

## 6. Attendance
**Actors:** Faculty, authorized administrators, Student, Parent.  
**Capabilities:** Session generation, attendance marking, correction requests, approvals, summaries and exports.  
**Rules:** Attendance is tied to an eligible session and enrollment; correction history is retained.

## 7. Examinations and results
**Actors:** Exam Controller, Faculty, Student.  
**Capabilities:** Exam setup, schedule, assessment components, marks entry, validation, approval, grade calculation and publication.  
**Rules:** Published results are not silently overwritten; corrections require a controlled amendment process.

## 8. Finance and fees
**Actors:** Accountant, Student, Parent.  
**Capabilities:** Fee heads, structures, invoices, installments, payments, receipts, concessions, scholarships, refunds and reconciliation.  
**Rules:** Payment success requires server-side verification and idempotent processing.

## 9. Timetable
**Actors:** HOD, Timetable Coordinator, Faculty, Student.  
**Capabilities:** Rooms, time slots, faculty availability, cohort schedules, conflict checks and publication.  
**Rules:** Published schedules cannot create overlapping room, faculty or cohort assignments.

## 10. Library
**Actors:** Librarian, Student, Faculty.  
**Capabilities:** Catalog, physical copies, issue, return, renewal, reservation, due dates and fines.  
**Rules:** Copy availability is updated consistently with circulation transactions.

## 11. Placement
**Actors:** Placement Officer, Student.  
**Capabilities:** Companies, drives, job descriptions, eligibility, applications, selection stages, offers and reports.  
**Rules:** Eligibility criteria are explicit and traceable.

## 12. Parent portal
**Actors:** Parent/Guardian.  
**Capabilities:** View linked student's permitted attendance, timetable, notices, fee status and published results.  
**Rules:** A parent must not access a student merely by guessing an identifier; verified relationship mapping is required.

## 13. Hostel
**Actors:** Hostel Warden, Student.  
**Capabilities:** Buildings, rooms, beds, capacity, allocation, transfer, vacancy, complaints and occupancy.  
**Rules:** Active allocations cannot exceed bed capacity.

## 14. Transport
**Actors:** Transport Manager, Student.  
**Capabilities:** Vehicles, drivers, routes, stops, allocation, fees and maintenance.  
**Rules:** Vehicle capacity and route constraints are validated.

## 15. Inventory
**Actors:** Inventory Manager, authorized staff.  
**Capabilities:** Categories, assets, suppliers, purchase records, stock movement, issue/return and maintenance.  
**Rules:** Stock changes are ledger entries, not silent overwrites.

## 16. Grievance
**Actors:** Student, Faculty, assigned staff, authorized administrators.  
**Capabilities:** Submit, categorize, prioritize, assign, comment, escalate, resolve and provide feedback.  
**Rules:** Confidential complaints have stricter visibility and audit requirements.

## 17. Alumni
**Actors:** Alumni Coordinator, Alumni.  
**Capabilities:** Alumni profiles, graduation cohort, employment details, events, mentorship and engagement.  
**Rules:** Profile visibility and contact preferences must be respected.

## 18. Communication
**Actors:** Authorized staff and recipients.  
**Capabilities:** Notices, announcements, in-app notifications, email delivery and read status.  
**Rules:** Audience selection is permission-controlled; delivery failures are recorded.

## 19. Reporting and audit
**Actors:** Role-authorized users.  
**Capabilities:** Operational reports, filters, exports, audit search and dashboard metrics.  
**Rules:** Reports apply source-record access rules; sensitive exports are audited.

## Module definition of done
A module is complete only when its model and indexes, validated and authorized APIs, connected UI, persistence, cross-module relationships, automated tests and documentation are in place.
