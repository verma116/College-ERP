# Phase 04 — Authentication

## Scope

This phase adds credential-based authentication for Campus360:

- User accounts with institution association and one or more roles.
- Password hashing with bcrypt (12 salt rounds).
- Login endpoint that returns a signed JWT access token.
- Authenticated profile endpoint.
- Bearer-token verification and inactive-account rejection.
- Login rate limiting.
- JWT configuration through environment variables.

Public self-registration is intentionally not enabled. College ERP accounts should be provisioned by an authorized administrator in a later administration/user-management workflow. This avoids allowing an anonymous visitor to register as an administrator.

## Environment

Copy `server/.env.example` to `server/.env` and set a private JWT secret. Use a randomly generated secret of at least 32 characters. Never commit `.env`.

PowerShell example:

```powershell
Copy-Item server/.env.example server/.env
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Copy the generated value into `JWT_SECRET` in `server/.env`.

## API

### POST /api/v1/auth/login

Request:

```json
{
  "email": "admin@example.edu",
  "password": "your-account-password"
}
```

A successful response includes `data.accessToken`, `data.tokenType`, `data.expiresIn`, and a safe user profile. Invalid credentials return the same generic message to avoid disclosing whether an email exists.

### GET /api/v1/auth/me

Send the access token in the request header:

```http
Authorization: Bearer <access-token>
```

Returns the authenticated user's safe profile. Missing, invalid, expired, or inactive-account tokens return HTTP 401.

## Authorization building block

Use `authenticate(config)` before protected routes. Use `authorize("institution_admin", "super_admin")` after authentication to restrict a route to specified roles. Role enforcement is a building block; business routes are protected as they are implemented in their respective phases.

## Verification

From the repository root:

```powershell
cd server
npm install
npm test
```

The test suite runs without a live database. Login against a real user requires MongoDB and a provisioned user account; user provisioning is added with administration workflows.

## Security notes and current limitations

- Passwords are never returned in API responses and are excluded from ordinary Mongoose queries.
- JWTs are signed with the configured secret and have a finite expiry.
- This initial release uses bearer access tokens. Refresh-token rotation, password reset, MFA, account lockout, session revocation, and audit events are follow-up security work and must be completed before production use.
- The token is a bearer credential: keep it private and use HTTPS in deployed environments.
- Do not use the development fallback JWT secret in production. Production startup requires `JWT_SECRET` and `MONGODB_URI`.
