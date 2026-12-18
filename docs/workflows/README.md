# Business Workflows

These workflows define expected cross-module behavior and form design contracts for implementation and testing.

## 1. Admission to enrollment

```mermaid
flowchart TD
 A[Applicant submits application] --> B[Admission team reviews]
 B --> C{Documents and criteria valid?}
 C -- No --> D[Request correction or reject]
 D --> A
 C -- Yes --> E[Approve admission]
 E --> F[Create student identity and profile]
 F --> G[Assign program, cohort and enrollment]
 G --> H[Notify student and authorized guardian]
```

**Controls:** Duplicate identity detection, document access restrictions, approval audit trail and institution-scoped student number.

## 2. Academic setup
1. Configure academic year and regulation.
2. Configure program and curriculum version.
3. Configure terms, sections and subjects.
4. Create cohorts/batches.
5. Enroll students.
6. Assign faculty and teaching groups.
7. Publish the academic calendar.

**Controls:** Historical regulation versions remain available; only authorized roles can publish changes.

## 3. Timetable and attendance
1. Create timetable draft.
2. Validate faculty, room and cohort conflicts.
3. Approve and publish timetable version.
4. Generate eligible class sessions.
5. Faculty records attendance.
6. Validate enrollment and duplicate records.
7. Submit attendance.
8. Publish permitted attendance summaries.

**Controls:** Corrections require authorization and reason; every change is auditable.

## 4. Examination and result publication
1. Exam Controller creates examination and schedule.
2. Map subjects and assessment components.
3. Authorized faculty enter marks.
4. Validate mark ranges and completeness.
5. Submit marks for approval.
6. Calculate grades using applicable regulation.
7. Approve and publish results.
8. Use controlled amendment workflow for corrections.

**Controls:** Published results are not silently overwritten; calculation version and approver are retained.

## 5. Fee invoice and payment

```mermaid
sequenceDiagram
 participant A as Accountant
 participant E as ERP API
 participant P as Payment Provider
 participant S as Student
 A->>E: Generate invoice
 E-->>S: Invoice available
 S->>E: Request payment order
 E->>P: Create provider order
 P-->>E: Provider order reference
 E-->>S: Payment instructions
 S->>P: Complete payment
 P->>E: Signed webhook/callback
 E->>E: Verify signature and idempotency
 E->>E: Record payment and allocate amount
 E-->>S: Receipt available
```

**Controls:** Browser redirect is not proof of payment. Verify provider signatures server-side, process duplicate webhooks idempotently and reconcile uncertain states.

## 6. Placement drive
1. Placement Officer registers a company.
2. Create drive and job description.
3. Define eligibility criteria and cohort scope.
4. Calculate eligible students using authorized academic data.
5. Publish drive.
6. Students apply.
7. Track shortlist and interview stages.
8. Record offers and acceptance outcomes.
9. Generate placement reports.

**Controls:** Eligibility rules are visible and traceable; student applications are private to authorized users.

## 7. Parent access
1. Create or invite parent account.
2. Verify guardian relationship through an approved process.
3. Link parent to student.
4. Apply parent-specific permission scope.
5. Display only permitted student information.
6. Revoke or update link when status changes.

**Controls:** Never trust a student ID supplied by the browser as proof of relationship.

## 8. Hostel allocation
1. Configure hostel, building, room and bed capacity.
2. Receive allocation request.
3. Check eligibility and availability.
4. Reserve/allocate bed transactionally.
5. Generate applicable hostel charges.
6. Record check-in, transfer or checkout.
7. Update occupancy and vacancy reports.

**Controls:** Prevent over-allocation during concurrent requests.

## 9. Library issue and return
1. Search catalog and copy availability.
2. Validate borrower eligibility and limits.
3. Issue a specific copy with due date.
4. Record return and condition.
5. Calculate applicable fine according to policy.
6. Update copy availability and borrower history.

**Controls:** One copy cannot have multiple active issues.

## 10. Grievance resolution
1. User submits grievance and chooses category.
2. System assigns tracking reference.
3. Authorized coordinator reviews and assigns owner.
4. Owner updates status and communicates.
5. Escalation occurs when configured rules are met.
6. Resolution is recorded.
7. Submitter provides feedback.

**Controls:** Confidentiality scope, restricted comments and access audit are mandatory.

## 11. Workflow acceptance
Test happy path, invalid input, unauthorized actor, duplicate submission, concurrent update where relevant, external service failure and audit/notification behavior.
