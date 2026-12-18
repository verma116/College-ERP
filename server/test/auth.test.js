import test from "node:test";
import assert from "node:assert/strict";
import express from "express";
import { createServer } from "node:http";
import { authenticate, authorize } from "../src/modules/auth/auth.middleware.js";
import { createApp } from "../src/app.js";

const config = {
  nodeEnv: "test",
  clientUrl: "http://localhost:5173",
  jwtSecret: "test-secret-that-is-long-enough-for-auth-tests",
  jwtExpiresIn: "8h",
};

async function withApp(app, run) {
  const server = createServer(app);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  try {
    await run(baseUrl);
  } finally {
    await new Promise((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve())),
    );
  }
}

test("GET /api/v1/auth/me rejects requests without a bearer token", async () => {
  await withApp(createApp(config), async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/v1/auth/me`);
    const payload = await response.json();
    assert.equal(response.status, 401);
    assert.equal(payload.success, false);
  });
});

test("GET /api/v1/auth/me rejects malformed bearer tokens", async () => {
  await withApp(createApp(config), async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/v1/auth/me`, {
      headers: { Authorization: "Bearer not-a-jwt" },
    });
    assert.equal(response.status, 401);
  });
});

test("authorize rejects authenticated users without the required role", async () => {
  const app = express();
  app.get(
    "/restricted",
    (req, res, next) => {
      req.user = { roles: ["student"] };
      next();
    },
    authorize("institution_admin"),
    (req, res) => res.json({ success: true }),
  );

  await withApp(app, async (baseUrl) => {
    const response = await fetch(`${baseUrl}/restricted`);
    const payload = await response.json();
    assert.equal(response.status, 403);
    assert.equal(payload.success, false);
  });
});

test("authorize allows a user with an explicitly permitted role", async () => {
  const app = express();
  app.get(
    "/restricted",
    (req, res, next) => {
      req.user = { roles: ["institution_admin"] };
      next();
    },
    authorize("institution_admin", "super_admin"),
    (req, res) => res.json({ success: true }),
  );

  await withApp(app, async (baseUrl) => {
    const response = await fetch(`${baseUrl}/restricted`);
    const payload = await response.json();
    assert.equal(response.status, 200);
    assert.equal(payload.success, true);
  });
});
