# System Architecture

**Status:** Proposed architecture baseline  
**Pattern:** Modular monolith  
**Stack:** React + Vite, Node.js + Express, MongoDB + Mongoose

## 1. Overview
Campus360 is a browser-based client backed by a versioned REST API. The API hosts domain modules in one deployable backend. Modules share infrastructure and a MongoDB deployment while retaining clear ownership of routes, services, validation and models.

![Campus360 architecture](../assets/campus360-architecture.svg)

## 2. Logical layers
1. **Presentation:** React pages, layouts, forms, tables and charts.
2. **API boundary:** Express routers, request parsing, authentication and validation.
3. **Application/domain:** controllers coordinate use cases; services implement business rules.
4. **Persistence:** Mongoose models, indexes and transactions where appropriate.
5. **Integration adapters:** payment gateway, email, object storage and biometric connectors.
6. **Cross-cutting infrastructure:** configuration, logging, error handling, audit and security middleware.

## 3. Proposed source layout

```text
client/src/
  app/ assets/ components/ layouts/
  modules/
    auth/ dashboard/ students/ faculty/ academics/
    attendance/ examinations/ finance/ timetable/
    library/ placements/ parents/ hostel/ transport/
    inventory/ grievances/ alumni/ communications/
  routes/ services/ hooks/ utils/

server/src/
  config/ middleware/ integrations/ jobs/ utils/
  modules/
    auth/ users/ institutions/ students/ faculty/ academics/
    attendance/ examinations/ finance/ timetable/ library/
    placements/ parents/ hostel/ transport/ inventory/
    grievances/ alumni/ communications/
  app.js server.js
server/tests/
```

Each backend domain module should generally contain a model, route, controller, service and validation schema. Split or combine files when complexity justifies it; avoid empty boilerplate.

## 4. Request lifecycle
1. Browser sends HTTPS request to `/api/v1/...`.
2. Express applies security headers, CORS, body-size limits and request logging.
3. Authentication identifies the caller.
4. Authorization checks role, permission and record ownership.
5. Validation parses and validates request parameters/body.
6. Controller calls a domain service.
7. Service applies business rules and reads/writes models.
8. Audit events are recorded for sensitive actions.
9. A consistent response or centralized error is returned.

## 5. Module boundaries
- Identity owns users, credentials, sessions and permission assignments.
- Institution/academics owns organizational and academic configuration.
- Student lifecycle owns applications, profiles and enrollments.
- Attendance owns class sessions and attendance events.
- Examination owns assessments, marks and result publication.
- Finance owns invoices, payment records, refunds and reconciliation.
- Campus-service modules own their operational records.
- Reporting reads authorized data from domain services or dedicated read models.

Avoid direct cross-module mutation of another module's collections. Prefer service contracts and explicit domain events for important outcomes.

## 6. Integration strategy
- **Payment adapter:** create order, verify signature, process webhook and query status.
- **Email adapter:** send templated messages and record delivery outcomes.
- **File adapter:** issue authorized upload/download operations and store metadata.
- **Biometric adapter:** normalize device events into a documented attendance import format.

External calls need timeouts, safe retries, idempotency and explicit failure states. Never trust client-side payment success.

## 7. Configuration
Separate development, test and production configuration. Validate required environment variables at startup, keep secrets out of source control, use separate databases and credentials, restrict production CORS and avoid logging sensitive data.

## 8. Architecture decisions

| Decision | Choice | Reason |
|---|---|---|
| Application shape | Modular monolith | Lower operational complexity for solo development |
| API | Versioned REST under /api/v1 | Straightforward integration and testing |
| Database | MongoDB/Mongoose | Flexible document model with schema validation |
| Academic rules | Institution/regulation configuration | Avoid university lock-in |
| Authorization | Server-side RBAC + resource checks | UI visibility is not a security boundary |
| Integrations | Adapter pattern | Provider can change without rewriting domain logic |

## 9. Future evolution
Extract a service only when scale, team ownership, deployment independence or reliability requirements justify it. Do not begin with microservices by default.

Related: [data model](../database/README.md), [workflows](../workflows/README.md), [roadmap](../roadmap/README.md).
