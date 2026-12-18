# Phase 03 — Database foundation

## Scope

This milestone introduces the first institution-scoped domain models:

- `Institution`: configurable institution identity and academic settings.
- `Department`: department belonging to one institution.
- `AcademicYear`: institution-specific academic year with date-range validation.
- `Program`: institution- and department-linked academic program.

The model deliberately does not hardcode a university, regulation, grading scheme, semester count, or academic calendar. Those values are institution data.

## Files

- `server/src/models/Institution.js`
- `server/src/models/Department.js`
- `server/src/models/AcademicYear.js`
- `server/src/models/Program.js`
- `server/src/scripts/seed.js`
- `server/test/database-models.test.js`

## Install and configure (Windows PowerShell)

Run from the repository root:

```powershell
cd server
npm install
Copy-Item .env.example .env -ErrorAction SilentlyContinue
```

Edit `server/.env` and set `MONGODB_URI` to a local MongoDB instance or your own MongoDB Atlas connection string. Never commit the real `.env` file or credentials.

Example local value:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/campus360_erp
```

## Run schema tests

These tests validate Mongoose schemas and declared indexes without requiring a running MongoDB service:

```powershell
npm test
```

Expected result: all tests in `server/test` pass.

## Seed the demo institution

Start MongoDB first, then run:

```powershell
npm run seed
```

The seed uses an upsert keyed by `slug`, so repeating the command does not create duplicate demo institutions.

## Verify the database connection

With MongoDB running and `MONGODB_URI` configured:

```powershell
npm run dev
```

The API should log `MongoDB connection established.` and then listen on port 5000. Verify:

```powershell
Invoke-RestMethod http://localhost:5000/api/v1/health
```

The current health endpoint reports API process health; it is not yet a database-readiness endpoint. Database readiness checks are a follow-up hardening task.

## Verification boundary

GitHub Actions runs schema tests as part of the backend test command. A passing CI run verifies JavaScript execution, schema validation and index declarations. It does not prove connectivity to your private/local MongoDB instance, nor does it verify Atlas credentials or network allowlists.

## Exit criteria

- [x] Core institution-scoped schema definitions committed.
- [x] Schema validation and index declaration tests committed.
- [x] Repeatable demo seed command committed.
- [ ] CI run for this phase passes.
- [ ] Database CRUD and unique-index behavior tested against a real MongoDB instance.
- [ ] Startup/readiness behavior tested with MongoDB unavailable and available.
