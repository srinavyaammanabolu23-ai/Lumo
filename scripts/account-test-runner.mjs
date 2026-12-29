import { spawnSync } from "node:child_process";

// Verify and compile the emulator's rules before the first browser SDK request.
// Fixture UIDs differ from the disposable browser accounts.
for (const args of [
  ["--test", "tests/firebase/rules.mjs"],
  [
    "node_modules/@playwright/test/cli.js",
    "test",
    "--config",
    "playwright.account.config.ts",
  ],
]) {
  const result = spawnSync(process.execPath, args, { stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
