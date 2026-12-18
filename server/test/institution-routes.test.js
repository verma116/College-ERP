import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { createApp } from "../src/app.js";

const config = {
  nodeEnv: "test",
  clientUrl: "http://localhost:5173",
  jwtSecret: "test-secret-that-is-long-enough-for-auth-tests",
  jwtExpiresIn: "8h",
};

async function withServer(run) {
  const server = createServer(createApp(config));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  try { await run(baseUrl); }
  finally { await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())); }
}

test("institution administration rejects unauthenticated reads", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/v1/institutions/507f1f77bcf86cd799439011`);
    const payload = await response.json();
    assert.equal(response.status, 401);
    assert.equal(payload.success, false);
  });
});

test("institution creation rejects non-super-admin requests without database access", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/v1/institutions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer malformed" },
      body: JSON.stringify({ name: "Untrusted", code: "BAD", slug: "untrusted" }),
    });
    assert.equal(response.status, 401);
  });
});
