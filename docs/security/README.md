# Security, Privacy and Audit

Security is a cross-cutting requirement for every Campus360 module.

## 1. Identity and sessions
- Hash passwords using bcrypt (12 salt rounds in the current account model).
- Never store plaintext passwords or password-reset secrets.
- Prefer secure, HTTP-only cookies for browser sessions.
- Set Secure in production and select SameSite settings based on deployment topology.
- Protect cookie-authenticated state-changing requests against CSRF.
- Expire, rotate and revoke sessions appropriately.
- Rate-limit login attempts (10 attempts per 15-minute window in the current API).

## 2. Authorization
- Enforce authorization in the backend for every protected operation.
- Use role/permission checks plus record-level scope checks.
- Scope institution-owned data by institution.
- Verify parent-student links on every relevant request.
- Prevent students and faculty from changing protected results or attendance outside their assigned scope.
- Test direct API access, not only hidden UI controls.

## 3. API and application security
- Use HTTPS in production.
- Configure restrictive CORS allowlists.
- Apply Helmet and appropriate security headers.
- Set request body and upload limits.
- Validate and normalize all untrusted input.
- Avoid unsafe dynamic MongoDB query construction.
- Use safe error responses and centralized exception handling.
- Keep dependencies patched and scan them regularly.

## 4. Secrets and configuration
- Store secrets in environment variables or a managed secret store.
- Commit only sanitized `.env.example`.
- Rotate credentials if exposed.
- Use separate credentials for development, test and production.
- Never include secrets in logs, screenshots or documentation.

## 5. File and document security
- Validate content, type, size and extension.
- Store private documents outside public web roots.
- Use short-lived authorized download links where suitable.
- Apply access checks to every file read and download.
- Define retention and deletion rules.

## 6. Payment security
- Never trust a frontend success redirect.
- Verify provider webhook signatures server-side.
- Use unique provider event and transaction references.
- Make webhook processing idempotent.
- Reconcile pending/unknown transactions with provider status.
- Keep secrets and sensitive payment details out of logs.
- Do not store card credentials.

## 7. Audit events
Audit important events such as login/security events, role changes, admission decisions, student status changes, attendance corrections, marks approval/publication/amendment, invoice/payment/refund changes, sensitive record access where required and grievance assignment/resolution.

An audit record should capture actor, action, entity, timestamp, outcome and safe change metadata. Avoid copying unnecessary personal data or credentials into audit payloads.

## 8. Privacy and data governance
- Collect only data needed for a defined institutional purpose.
- Define role-based access and retention periods.
- Restrict exports of personal and academic data.
- Establish procedures for correction, archival and lawful deletion.
- Obtain institution approval for student, guardian, employee and biometric data handling.
- Review applicable Indian privacy and data-protection obligations with the institution before production use.

## 9. Operational security
- Back up databases and test restoration.
- Monitor errors and suspicious activity.
- Patch runtime and dependencies.
- Restrict database network access.
- Use least-privilege service credentials.
- Document incident response and credential rotation.

## 10. Security release gate
A release must not proceed with known critical/high severity authorization, injection, session, payment-verification or data-exposure defects.
