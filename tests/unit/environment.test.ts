import { describe, expect, it } from "vitest";
import { parseEnvironment } from "../../src/lib/env/config";
const firebaseConfig = {
  NEXT_PUBLIC_FIREBASE_API_KEY: "test-public-key",
  NEXT_PUBLIC_FIREBASE_PROJECT_ID: "lumo-test",
  NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: "lumo-test.firebaseapp.com",
  NEXT_PUBLIC_FIREBASE_APP_ID: "1:123:web:test",
};

describe("application environment boundary", () => {
  it("starts locally without external credentials", () => {
    expect(parseEnvironment({})).toEqual({
      name: "development",
      appOrigin: "http://localhost:3000",
    });
  });

  it("does not confuse a local production build with a hosted environment", () => {
    expect(parseEnvironment({ NODE_ENV: "production" }).name).toBe(
      "development",
    );
  });

  it.each(["development", "test", "staging", "production"])(
    "accepts the explicit %s environment",
    (name) => {
      expect(
        parseEnvironment({
          ...firebaseConfig,
          LUMO_ENV: name,
          NEXT_PUBLIC_APP_ORIGIN: "https://lumo.example.test/",
        }),
      ).toEqual({
        name,
        appOrigin: "https://lumo.example.test",
      });
    },
  );

  it.each(["", "prod", "preview", "unexpected"])(
    "rejects invalid environment %j",
    (name) => {
      expect(() => parseEnvironment({ LUMO_ENV: name })).toThrow("LUMO_ENV");
    },
  );

  it.each(["staging", "production"])(
    "requires an explicit origin for %s",
    (name) => {
      expect(() => parseEnvironment({ LUMO_ENV: name })).toThrow("required");
    },
  );

  it.each([
    "not a URL",
    "",
    "javascript:alert(1)",
    "https://user:private-value@example.test",
    "https://example.test/path",
    "https://example.test/?token=private-value",
    "https://example.test/#private-value",
  ])("rejects a non-origin value without echoing it: %j", (origin) => {
    expect(() => parseEnvironment({ NEXT_PUBLIC_APP_ORIGIN: origin })).toThrow(
      "NEXT_PUBLIC_APP_ORIGIN",
    );
    try {
      parseEnvironment({ NEXT_PUBLIC_APP_ORIGIN: origin });
    } catch (error) {
      expect(String(error)).not.toContain("private-value");
    }
  });

  it.each([
    "http://lumo.example.test",
    "https://localhost",
    "https://runner.localhost",
    "https://127.0.0.1",
    "https://[::1]",
    "https://0.0.0.0",
  ])("rejects unsafe hosted origin %s", (origin) => {
    expect(() =>
      parseEnvironment({
        ...firebaseConfig,
        LUMO_ENV: "production",
        NEXT_PUBLIC_APP_ORIGIN: origin,
      }),
    ).toThrow("non-loopback HTTPS");
  });

  it.each([
    ["production", "production"],
    ["preview", "staging"],
  ])("derives %s Vercel mode as %s", (vercel, expected) => {
    expect(
      parseEnvironment({
        ...firebaseConfig,
        VERCEL_ENV: vercel,
        NEXT_PUBLIC_APP_ORIGIN: "https://lumo.example.test",
      }).name,
    ).toBe(expected);
  });

  it("does not let local defaults bypass hosted validation", () => {
    expect(() => parseEnvironment({ VERCEL_ENV: "production" })).toThrow(
      "required",
    );
    expect(() =>
      parseEnvironment({ VERCEL_ENV: "preview", LUMO_ENV: "development" }),
    ).toThrow("conflicts");
  });

  it("rejects unapproved public keys without echoing their values", () => {
    expect(() =>
      parseEnvironment({
        NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY: "private-value",
      }),
    ).toThrow(
      "Unapproved public environment variable: NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY",
    );
  });

  it("returns only approved configuration, not the input environment", () => {
    const parsed = parseEnvironment({ DATABASE_PASSWORD: "private-value" });
    expect(Object.keys(parsed)).toEqual(["name", "appOrigin"]);
    expect(JSON.stringify(parsed)).not.toContain("private-value");
    expect(Object.isFrozen(parsed)).toBe(true);
  });
  it("accepts hosted public metadata without treating it as application configuration", () => {
    const parsed = parseEnvironment({
      ...firebaseConfig,
      VERCEL_ENV: "preview",
      NEXT_PUBLIC_APP_ORIGIN: "https://lumo.example.test",
      NEXT_PUBLIC_VERCEL_PROJECT_ID: "prj_test",
      NEXT_PUBLIC_VERCEL_DEPLOYMENT_ID: "dpl_test",
      NEXT_PUBLIC_VERCEL_SKEW_PROTECTION_ENABLED: "1",
      NEXT_PUBLIC_VERCEL_OBSERVABILITY_CLIENT_CONFIG: "{}",
      NEXT_PUBLIC_VERCEL_TARGET_ENV: "preview",
      NEXT_PUBLIC_VERCEL_URL: "lumo.example.test",
      NEXT_PUBLIC_VERCEL_GIT_COMMIT_REF: "codex/release",
      NEXT_PUBLIC_VERCEL_GIT_PREVIOUS_SHA: "previous-public-commit-id",
    });
    expect(parsed).toEqual({
      name: "staging",
      appOrigin: "https://lumo.example.test",
    });
    expect(JSON.stringify(parsed)).not.toContain("prj_test");
  });
  it("does not allow credential names under the platform prefix", () => {
    expect(() =>
      parseEnvironment({ NEXT_PUBLIC_VERCEL_TOKEN: "private-value" }),
    ).toThrow("Unapproved public environment variable");
    expect(() =>
      parseEnvironment({ NEXT_PUBLIC_VERCEL_PRIVATE_KEY: "private-value" }),
    ).toThrow("Unapproved public environment variable");
  });
  it("reports all unsupported public names without logging their values", () => {
    const values = {
      NEXT_PUBLIC_PRIVATE_A: "secret-a",
      NEXT_PUBLIC_PRIVATE_B: "secret-b",
    };
    try {
      parseEnvironment(values);
      throw new Error("Validation should fail");
    } catch (error) {
      expect(String(error)).toContain(
        "NEXT_PUBLIC_PRIVATE_A, NEXT_PUBLIC_PRIVATE_B",
      );
      expect(String(error)).not.toContain("secret-a");
      expect(String(error)).not.toContain("secret-b");
    }
  });
});

it("rejects hosted emulators and staging data in production", () => {
  expect(() =>
    parseEnvironment({
      ...firebaseConfig,
      LUMO_ENV: "staging",
      NEXT_PUBLIC_APP_ORIGIN: "https://lumo.example.test",
      NEXT_PUBLIC_FIREBASE_EMULATORS: "true",
    }),
  ).toThrow("emulators");
  expect(() =>
    parseEnvironment({
      ...firebaseConfig,
      LUMO_ENV: "production",
      NEXT_PUBLIC_APP_ORIGIN: "https://lumo.example.test",
      NEXT_PUBLIC_FIREBASE_PROJECT_ID: "lumo-staging",
      NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: "lumo-staging.firebaseapp.com",
    }),
  ).toThrow("separate production");
  expect(() =>
    parseEnvironment({ NEXT_PUBLIC_EMAIL_SIGNIN_ENABLED: "yes" }),
  ).toThrow("true or false");
});
