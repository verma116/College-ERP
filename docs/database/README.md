# Database Design

**Status:** Conceptual collection design; schemas are not implemented yet.

## 1. Principles
- Use MongoDB ObjectIds for internal references.
- Use institution-scoped identifiers for student and employee numbers.
- Store timestamps in UTC and render using institution timezone.
- Preserve financial, examination and attendance history.
- Index frequently queried fields and enforce unique constraints in MongoDB.
- Avoid unbounded arrays such as a student's entire attendance history.
- Define retention, archival and deletion rules before production.

## 2. Proposed collections

| Domain | Collections |
|---|---|
| Identity | users, roles, permissions, sessions, passwordResetTokens |
| Institution | institutions, campuses, departments |
| Academics | programs, academicYears, terms, batches, sections, subjects, regulations, curricula, enrollments, classrooms |
| Admissions | admissionApplications, admissionDocuments |
| Student | students, guardians, studentGuardians |
| Faculty | faculty, facultyAssignments, leaveApplications |
| Attendance | attendanceSessions, attendanceRecords, attendanceCorrections, biometricDevices, biometricEvents |
| Examination | examinations, examSchedules, assessments, marks, results, resultAmendments |
| Finance | feeHeads, feeStructures, invoices, invoiceItems, payments, paymentEvents, receipts, refunds, scholarships |
| Timetable | timeSlots, timetableVersions, timetableEntries |
| Library | books, bookCopies, bookIssues, reservations, fines |
| Placement | companies, placementDrives, placementApplications, interviewStages, offers |
| Hostel | hostels, hostelBuildings, hostelRooms, hostelAllocations |
| Transport | vehicles, drivers, routes, routeStops, transportAllocations |
| Inventory | inventoryItems, suppliers, purchaseOrders, stockTransactions, assetAssignments |
| Grievance | grievances, grievanceComments, grievanceAssignments |
| Alumni | alumniProfiles, alumniEvents |
| Communication | notices, notifications, notificationDeliveries |
| Governance | auditLogs, files, integrationEvents |

Collection names may be consolidated or split after query patterns and transaction boundaries are validated.

## 3. Core relationship map

![Campus360 data relationships](../assets/campus360-data-flow.svg)

```mermaid
erDiagram
  INSTITUTION ||--o{ DEPARTMENT : contains
  DEPARTMENT ||--o{ PROGRAM : offers
  PROGRAM ||--o{ BATCH : groups
  PROGRAM ||--o{ SUBJECT : defines
  STUDENT ||--o{ ENROLLMENT : has
  BATCH ||--o{ ENROLLMENT : includes
  FACULTY ||--o{ FACULTY_ASSIGNMENT : receives
  SUBJECT ||--o{ FACULTY_ASSIGNMENT : assigned
  ENROLLMENT ||--o{ ATTENDANCE_RECORD : records
  ATTENDANCE_SESSION ||--o{ ATTENDANCE_RECORD : contains
  ENROLLMENT ||--o{ MARK : receives
  EXAMINATION ||--o{ ASSESSMENT : contains
  INVOICE ||--o{ PAYMENT : settled_by
```

## 4. Common document conventions
Consider `institutionId`, explicit lifecycle `status`, `createdAt`, `updatedAt`, actor references and optional archival metadata. Apply only where relevant to each document's lifecycle.

## 5. Conceptual examples

### Student
```json
{
  "_id": "ObjectId",
  "institutionId": "ObjectId",
  "studentNumber": "CAMPUS-2026-0001",
  "userId": "ObjectId",
  "programId": "ObjectId",
  "batchId": "ObjectId",
  "status": "active",
  "admissionDate": "2026-08-01T00:00:00.000Z"
}
```

### Attendance session
```json
{
  "_id": "ObjectId",
  "institutionId": "ObjectId",
  "subjectId": "ObjectId",
  "sectionId": "ObjectId",
  "facultyId": "ObjectId",
  "startsAt": "2026-09-01T04:30:00.000Z",
  "status": "submitted"
}
```

### Payment
```json
{
  "_id": "ObjectId",
  "institutionId": "ObjectId",
  "invoiceId": "ObjectId",
  "provider": "configured-provider",
  "providerReference": "provider-reference",
  "amountMinor": 2500000,
  "currency": "INR",
  "status": "pending",
  "verifiedAt": null
}
```

These are illustrative shapes, not finalized schemas. Store money as integer minor units (paise for INR) or another decimal-safe representation, not ordinary floating-point arithmetic.

## 6. Important constraints and indexes
- Unique compound index for institution + student number.
- Unique compound index for institution + employee number.
- Unique attendance record for session + enrollment.
- Unique provider transaction reference where supplied.
- Index students by institution, program, batch and status.
- Index invoices/payments by student, status and date.
- Index timetable entries by room/time, faculty/time and cohort/time.
- Index book copies by barcode and circulation status.
- Index audit events by institution, actor, entity and timestamp.

Application-level checks alone are insufficient for uniqueness under concurrency.

## 7. Transactions and consistency
Use transactions for operations that must succeed or fail together, such as payment allocation, library issue, hostel bed allocation, attendance submission and result publication. If transactions are unavailable, define compensating and reconciliation procedures.

## 8. Academic regulation versioning
A cohort retains the regulation and curriculum version that applies to it. Result calculations reference that version. Never overwrite historical grading rules when introducing a new regulation.

## 9. Data lifecycle
Define institution-approved retention for admission documents, student records, financial records, grievances, biometric events and audit logs.
