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

test("attendance session listing requires authentication", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/v1/institutions/507f1f77bcf86cd799439011/attendance/sessions`);
    assert.equal(response.status, 401);
  });
});

test("attendance marking requires authentication", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/v1/institutions/507f1f77bcf86cd799439011/attendance/sessions/507f1f77bcf86cd799439012/records`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ records: [] }),
    });
    assert.equal(response.status, 401);
  });
});
