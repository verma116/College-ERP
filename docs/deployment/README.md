# Deployment and Operations

**Status:** Planned deployment approach. No live environment is configured by this document.

## 1. Target topology
- Frontend: Vercel or equivalent static hosting.
- Backend: Render or equivalent Node.js hosting.
- Database: MongoDB Atlas or institution-managed MongoDB.
- File storage: private object storage.
- Source control: GitHub.

Validate pricing, regional availability, data residency, backup features and operational limits before selecting production services.

## 2. Environments
Maintain separate development, test/staging and production environments. Each must use its own database and credentials.

## 3. Environment variable template

```dotenv
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/campus360_erp
SESSION_SECRET=replace-with-a-long-random-secret
COOKIE_DOMAIN=
PAYMENT_PROVIDER_KEY=
PAYMENT_PROVIDER_SECRET=
EMAIL_PROVIDER_API_KEY=
FILE_STORAGE_BUCKET=
FILE_STORAGE_ACCESS_KEY=
FILE_STORAGE_SECRET_KEY=
```

Template only: never commit real values. Validate required variables at server startup and document each variable when its integration is implemented.

## 4. Deployment sequence
1. Create production database and least-privilege credentials.
2. Configure network/IP access rules.
3. Configure backend environment variables.
4. Deploy backend and verify health endpoint.
5. Configure frontend API origin.
6. Deploy frontend.
7. Configure HTTPS, domain and CORS.
8. Validate secure cookie and CSRF behavior.
9. Configure file storage and provider webhooks.
10. Run authentication and critical workflow smoke tests.
11. Enable monitoring, alerts and backups.
12. Perform a restore drill.

## 5. Production checklist
- [ ] HTTPS enforced.
- [ ] Secrets stored outside Git.
- [ ] CORS allowlist is restrictive.
- [ ] Cookies are secure and correctly scoped.
- [ ] CSRF protection configured where needed.
- [ ] Database access restricted.
- [ ] Backups enabled and restore tested.
- [ ] Error monitoring and log redaction enabled.
- [ ] Payment webhook signature verification tested.
- [ ] File uploads private and validated.
- [ ] Health checks and smoke tests pass.
- [ ] Data retention and incident procedures approved.

## 6. Operations
Document deployment owner, rollback procedure, backup frequency, recovery objectives, monitoring contacts, dependency update process and incident response before production launch.

## 7. Release strategy
Use tagged releases and a staging validation gate. Database migrations or data transformations must be backed up, reviewed and tested before production execution.
