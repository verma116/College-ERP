# Contributing to Campus360

Campus360 is being developed incrementally. Contributions should preserve clear module boundaries, security, data integrity and documentation accuracy.

## Before making changes
- Read the root [README](README.md).
- Review [requirements](docs/requirements/README.md), [architecture](docs/architecture/README.md) and [module specifications](docs/modules/README.md).
- Check the [roadmap](docs/roadmap/README.md) for dependencies and acceptance criteria.
- For a new feature, describe the user problem, scope, permission requirements and data impact before implementation.

## Development conventions
- Keep frontend and backend concerns separated.
- Organize code by domain module.
- Validate untrusted input at API boundaries.
- Enforce authorization in backend services/routes; UI hiding is not authorization.
- Keep secrets and real personal data out of Git.
- Prefer explicit status transitions over arbitrary status updates.
- Add indexes and uniqueness constraints for important invariants.
- Use idempotency for retryable financial operations.
- Keep error responses consistent and avoid leaking internals.

## Tests
Add or update unit, API, integration and UI tests as appropriate. Include negative authorization tests and edge cases for concurrent operations where relevant. Use synthetic test data.

## Documentation
Update relevant module, API, database, workflow, security and deployment documents when behavior or contracts change. Update the roadmap only when a milestone's exit criteria are actually met.

## Pull requests
A pull request should include:
- Problem and intended behavior.
- Scope and affected modules.
- Screenshots for meaningful UI changes.
- API/data model changes.
- Tests run and results.
- Security/privacy considerations.
- Documentation updates.

Do not describe planned or mocked functionality as complete. Do not commit credentials, environment files, real student data or private documents.
