import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests/account-e2e",
  outputDir: "verification-artifacts/account-e2e",
  workers: 1,
  timeout: 90000,
  expect: { timeout: 30000 },
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:3200",
    ...(process.env.CI ? {} : { channel: "msedge" }),
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  webServer: {
    command:
      "node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3200",
    url: "http://127.0.0.1:3200",
    reuseExistingServer: false,
    timeout: 60000,
    env: { LUMO_BUILD_DIR: ".next-account-test" },
  },
});
