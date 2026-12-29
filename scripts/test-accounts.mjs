import { spawnSync } from "node:child_process";

// This command always uses disposable emulators and a separate build directory.
// No owner configuration or real learner account is used by these tests.
const env = {
  ...process.env,
  NEXT_TELEMETRY_DISABLED: "1",
  FIREBASE_CLI_DISABLE_UPDATE_CHECK: "true",
  LUMO_ENV: "test",
  LUMO_BUILD_DIR: ".next-account-test",
  NEXT_PUBLIC_APP_ORIGIN: "http://127.0.0.1:3200",
  NEXT_PUBLIC_FIREBASE_API_KEY: "fake-lumo-emulator-key",
  NEXT_PUBLIC_FIREBASE_PROJECT_ID: "demo-lumo",
  NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: "demo-lumo.firebaseapp.com",
  NEXT_PUBLIC_FIREBASE_APP_ID: "1:123456789:web:emulator",
  NEXT_PUBLIC_FIREBASE_EMULATORS: "true",
  NEXT_PUBLIC_EMAIL_SIGNIN_ENABLED: "true",
  NEXT_PUBLIC_GOOGLE_SIGNIN_ENABLED: "false",
};
for (const args of [
  ["node_modules/next/dist/bin/next", "build"],
  [
    "node_modules/firebase-tools/lib/bin/firebase.js",
    "emulators:exec",
    "--project",
    "demo-lumo",
    "--only",
    "auth,firestore",
    "node scripts/account-test-runner.mjs",
  ],
]) {
  const result = spawnSync(process.execPath, args, { env, stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
