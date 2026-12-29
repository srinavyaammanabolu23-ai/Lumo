type EnvironmentName = "development" | "test" | "staging" | "production";
type EnvironmentInput = Readonly<Record<string, string | undefined>>;
const publicFields = [
  "NEXT_PUBLIC_APP_ORIGIN",
  "NEXT_PUBLIC_FIREBASE_API_KEY",
  "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
  "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
  "NEXT_PUBLIC_FIREBASE_APP_ID",
  "NEXT_PUBLIC_FIREBASE_EMULATORS",
  "NEXT_PUBLIC_EMAIL_SIGNIN_ENABLED",
  "NEXT_PUBLIC_GOOGLE_SIGNIN_ENABLED",
];
// Vercel adds public framework metadata during hosted builds. These exact
// names are metadata, not a blanket exception for NEXT_PUBLIC_VERCEL_*.
const platformPublicFields = [
  "NEXT_PUBLIC_VERCEL_PROJECT_ID",
  "NEXT_PUBLIC_VERCEL_DEPLOYMENT_ID",
  "NEXT_PUBLIC_VERCEL_SKEW_PROTECTION_ENABLED",
  "NEXT_PUBLIC_VERCEL_OBSERVABILITY_CLIENT_CONFIG",
  "NEXT_PUBLIC_VERCEL_ENV",
  "NEXT_PUBLIC_VERCEL_TARGET_ENV",
  "NEXT_PUBLIC_VERCEL_URL",
  "NEXT_PUBLIC_VERCEL_BRANCH_URL",
  "NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL",
  "NEXT_PUBLIC_VERCEL_HASH_SALT",
  "NEXT_PUBLIC_VERCEL_GIT_PROVIDER",
  "NEXT_PUBLIC_VERCEL_GIT_REPO_SLUG",
  "NEXT_PUBLIC_VERCEL_GIT_REPO_OWNER",
  "NEXT_PUBLIC_VERCEL_GIT_REPO_ID",
  "NEXT_PUBLIC_VERCEL_GIT_COMMIT_REF",
  "NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA",
  "NEXT_PUBLIC_VERCEL_GIT_PREVIOUS_SHA",
  "NEXT_PUBLIC_VERCEL_GIT_COMMIT_MESSAGE",
  "NEXT_PUBLIC_VERCEL_GIT_COMMIT_AUTHOR_LOGIN",
  "NEXT_PUBLIC_VERCEL_GIT_COMMIT_AUTHOR_NAME",
  "NEXT_PUBLIC_VERCEL_GIT_PULL_REQUEST_ID",
];

export type AppEnvironment = Readonly<{
  name: EnvironmentName;
  appOrigin: string;
}>;

function isEnvironmentName(value: string): value is EnvironmentName {
  return ["development", "test", "staging", "production"].includes(value);
}

/** Configuration errors name fields, never their potentially sensitive values. */
export function parseEnvironment(input: EnvironmentInput): AppEnvironment {
  const unapprovedPublicFields = Object.keys(input).filter(
    (key) =>
      key.startsWith("NEXT_PUBLIC_") &&
      !publicFields.includes(key) &&
      !platformPublicFields.includes(key),
  );
  if (unapprovedPublicFields.length) {
    throw new Error(
      `Unapproved public environment variable: ${unapprovedPublicFields.join(", ")}`,
    );
  }

  const hostedName =
    input.VERCEL_ENV === "production"
      ? "production"
      : input.VERCEL_ENV === "preview"
        ? "staging"
        : undefined;
  const name = input.LUMO_ENV ?? hostedName ?? "development";

  if (!isEnvironmentName(name)) {
    throw new Error(
      "LUMO_ENV must be development, test, staging or production.",
    );
  }
  if (hostedName && name !== hostedName) {
    throw new Error(
      "LUMO_ENV conflicts with the Vercel deployment environment.",
    );
  }

  const hosted = name === "staging" || name === "production";
  for (const flag of [
    "NEXT_PUBLIC_FIREBASE_EMULATORS",
    "NEXT_PUBLIC_EMAIL_SIGNIN_ENABLED",
    "NEXT_PUBLIC_GOOGLE_SIGNIN_ENABLED",
  ]) {
    if (input[flag] && !["true", "false"].includes(input[flag]!))
      throw new Error(`${flag} must be true or false.`);
  }
  if (hosted && input.NEXT_PUBLIC_FIREBASE_EMULATORS === "true")
    throw new Error(
      "Firebase emulators must not be enabled on hosted deployments.",
    );
  const firebaseKeys = publicFields.filter(
    (key) =>
      key.startsWith("NEXT_PUBLIC_FIREBASE_") && !key.endsWith("EMULATORS"),
  );
  const configured = firebaseKeys.some((key) => !!input[key]);
  if ((hosted || configured) && firebaseKeys.some((key) => !input[key]))
    throw new Error("Complete Firebase public web configuration is required.");
  if (
    configured &&
    !/^[a-z][a-z0-9-]{4,62}$/.test(input.NEXT_PUBLIC_FIREBASE_PROJECT_ID!)
  )
    throw new Error("Invalid Firebase project ID.");
  if (
    configured &&
    input.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN !==
      `${input.NEXT_PUBLIC_FIREBASE_PROJECT_ID}.firebaseapp.com`
  )
    throw new Error("Firebase auth domain must match the configured project.");
  if (
    name === "production" &&
    input.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.includes("staging")
  )
    throw new Error(
      "Production must use a separate production Firebase project.",
    );
  const rawOrigin = input.NEXT_PUBLIC_APP_ORIGIN;
  if (hosted && !rawOrigin) {
    throw new Error(
      "NEXT_PUBLIC_APP_ORIGIN is required for staging/production.",
    );
  }

  let url: URL;
  try {
    url = new URL(rawOrigin ?? "http://localhost:3000");
  } catch {
    throw new Error("NEXT_PUBLIC_APP_ORIGIN must be a valid HTTP(S) origin.");
  }

  if (
    !["http:", "https:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      "NEXT_PUBLIC_APP_ORIGIN must contain only an HTTP(S) origin.",
    );
  }

  const loopback =
    url.hostname === "localhost" ||
    url.hostname.endsWith(".localhost") ||
    url.hostname.startsWith("127.") ||
    url.hostname === "[::1]" ||
    url.hostname === "0.0.0.0";
  if (hosted && (url.protocol !== "https:" || loopback)) {
    throw new Error(
      "NEXT_PUBLIC_APP_ORIGIN must use non-loopback HTTPS when hosted.",
    );
  }

  return Object.freeze({ name, appOrigin: url.origin });
}
