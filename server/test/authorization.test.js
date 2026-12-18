import test from "node:test";
import assert from "node:assert/strict";
import express from "express";
import { createServer } from "node:http";
import { authorizePermissions, enforceInstitutionScope, institutionQueryScope } from "../src/modules/auth/authorization.middleware.js";
import { PERMISSIONS, hasPermissions } from "../src/modules/auth/permissions.js";

async function withApp(app, run) {
  const server = createServer(app);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  try { await run(baseUrl); }
  finally { await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())); }
}

test("faculty role receives attendance marking permission", () => {
  assert.equal(hasPermissions({ roles: ["faculty"] }, [PERMISSIONS.ATTENDANCE_MARK]), true);
});

test("student role cannot manage finance", () => {
  assert.equal(hasPermissions({ roles: ["student"] }, [PERMISSIONS.FINANCE_MANAGE]), false);
});

test("super administrator bypasses permission list", () => {
  assert.equal(hasPermissions({ roles: ["super_admin"] }, [PERMISSIONS.USER_MANAGE]), true);
});

test("permission middleware rejects missing permission", async () => {
  const app = express();
  app.get("/finance", (req, res, next) => { req.user = { roles: ["student"] }; next(); },
    authorizePermissions(PERMISSIONS.FINANCE_MANAGE), (req, res) => res.json({ success: true }));
  await withApp(app, async (baseUrl) => {
    const response = await fetch(`${baseUrl}/finance`);
    assert.equal(response.status, 403);
  });
});

test("institution scope rejects cross-institution access", async () => {
  const app = express();
  app.get("/institutions/:institutionId/private", (req, res, next) => {
    req.user = { roles: ["institution_admin"], institution: "college-a" }; next();
  }, enforceInstitutionScope(), (req, res) => res.json({ success: true }));
  await withApp(app, async (baseUrl) => {
    const response = await fetch(`${baseUrl}/institutions/college-b/private`);
    assert.equal(response.status, 403);
  });
});

test("institution query scope prevents cross-institution reads", () => {
  const scoped = institutionQueryScope({ roles: ["faculty"], institution: "college-a" }, { status: "active" });
  assert.deepEqual(scoped, { status: "active", institution: "college-a" });
});
