import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { createApp } from "../src/app.js";

const config = {
  nodeEnv: "test",
  clientUrl: "http://localhost:5173",
};

async function withServer(run) {
  const server = createServer(createApp(config));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;

  try {
    await run(baseUrl);
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
}

test("GET /api/v1/health returns a healthy API payload", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/v1/health`);
    const payload = await response.json();

    assert.equal(response.status, 200);
    assert.equal(payload.success, true);
    assert.equal(payload.data.application, "Campus360");
    assert.equal(payload.data.environment, "test");
    assert.equal(payload.data.status, "healthy");
    assert.ok(Number.isNaN(Date.parse(payload.data.timestamp)) === false);
  });
});

test("GET / returns the API welcome payload", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(baseUrl);
    const payload = await response.json();

    assert.equal(response.status, 200);
    assert.equal(payload.success, true);
    assert.equal(payload.message, "Welcome to Campus360 ERP API");
  });
});

test("unknown routes return a structured 404 response", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/v1/does-not-exist`);
    const payload = await response.json();

    assert.equal(response.status, 404);
    assert.equal(payload.success, false);
  });
});
