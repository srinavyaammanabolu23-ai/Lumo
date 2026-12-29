import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { setTimeout as delay } from "node:timers/promises";

// Run against a built app; start a private test process and always clean it up.
const port = await new Promise((resolve, reject) => {
  const reservation = createServer();
  reservation.once("error", reject);
  reservation.listen(0, "127.0.0.1", () => {
    const address = reservation.address();
    reservation.close((error) => {
      if (error) reject(error);
      else if (address && typeof address !== "string") resolve(address.port);
      else reject(new Error("Could not reserve a test port."));
    });
  });
});

const server = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    "start",
    "--hostname",
    "127.0.0.1",
    "--port",
    String(port),
  ],
  {
    stdio: ["ignore", "pipe", "pipe"],
    windowsHide: true,
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
  },
);
let output = "";
let startupError;
server.stdout.on("data", (chunk) => {
  output += chunk;
});
server.stderr.on("data", (chunk) => {
  output += chunk;
});
server.on("error", (error) => {
  startupError = error;
});

try {
  const base = `http://127.0.0.1:${port}`;
  let response;
  let html = "";
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    if (startupError) throw startupError;
    if (server.exitCode !== null)
      throw new Error(`Server exited before readiness.\n${output}`);
    try {
      const candidate = await fetch(base, {
        signal: AbortSignal.timeout(10_000),
      });
      const candidateHtml = await candidate.text();
      response = candidate;
      html = candidateHtml;
      break;
    } catch {
      await delay(100);
    }
  }
  assert.ok(response, `Server did not become ready.\n${output}`);
  assert.equal(response.status, 200);
  assert.match(html, /Try a Demo/);
  assert.match(html, /From concepts to confidence\./);
  assert.match(html, /name="robots" content="noindex, nofollow"/);
  assert.equal(response.headers.get("x-powered-by"), null);
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.equal(response.headers.get("referrer-policy"), "no-referrer");
  assert.equal(
    response.headers.get("permissions-policy"),
    "camera=(), microphone=(), geolocation=()",
  );
  const missing = await fetch(`${base}/not-a-lumo-route`, {
    signal: AbortSignal.timeout(10_000),
  });
  assert.equal(missing.status, 404);
  console.log(
    "Production HTTP smoke passed: home 200, expected content, noindex, no powered-by header, missing route 404.",
  );
} finally {
  if (server.exitCode === null && !startupError) {
    const exited = new Promise((resolve) => server.once("exit", resolve));
    server.kill();
    await exited;
  }
}
