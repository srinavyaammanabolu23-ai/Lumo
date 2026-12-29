# Current architecture

Reviewed 15 October 2026. This document describes implemented behavior. The earlier proposal is retained in [history](history/ARCHITECTURE_2026-10-14.md).

LUMO is one Next.js application with React and TypeScript, hosted as a protected staging deployment on Vercel. Firebase Authentication establishes learner identity; Cloud Firestore stores private records. A separate Render service is not needed for current features. No Admin SDK, learner-code execution service, custom account API or authoritative grading backend is implemented.

## Routes and learning

Public homepage, code-free Guest Mode and eight read-only syllabuses lead to distinct Login and Create Account pages. Selecting a topic preserves a bounded internal destination through identity and onboarding. Unsupported, external, encoded and administrator destinations fall back to the dashboard.

Real work lives under /app. AccountGate waits for verified identity, the adult-pilot acknowledgement and account records before mounting private components. New learners get empty records, nickname setup and optional starting preferences. Account navigation and the logo stay inside the workspace. Labelled /preview design work uses separate browser records and is rejected in production; those records are never silently imported.

The shared course model serves 192 authored topics across eight subjects. Explanation and example lead to three concept games, notes, MCQ practice, two written coding assignments with self-review, and summary. Standalone games do not require completing a lesson. These results are learning feedback, not certified grades.

## Private persistence

The official Firebase browser SDK uses Auth browser-session persistence and Firestore memory caching. Private records live below users/{verified uid}. Deployed Firestore rules enforce verified identity, ownership, policy acknowledgement, exact fields, supported keys, bounded payloads, revision and server timestamp independently of the interface.

Writes enter an account memory queue and use serial revision-checked transactions. Saved appears only after acknowledgement. Failed changes stay pending for retry/download. Conflicts refuse stale overwrites. Logout waits for pending changes. Records refresh on sign-in/reload; there is no continuous cross-device listener, automatic merge or offline learning database.

Marketing/shared components own public presentation. Catalog/curriculum own content; games own reusable activities; workspace owns practice, notes, progress and planning. AccountProvider, AccountGate, schema and storage adapters own identity/loading/saving. AppLink maps shared links to the correct namespace.

Content ships with the app rather than being duplicated per learner. Firestore rules and client state keys are generated together. Catalogue changes require regeneration, review and integration tests.

## Future services

Public configuration is explicitly allowlisted, never copied wholesale from process.env. Hosting requires complete SDK configuration and HTTPS; hosted emulator mode is rejected. Production cannot use a staging-labelled Firebase project.

Deletion jobs, authoritative assessment, reliable background notifications and isolated code execution need separately designed trusted services. Admin SDK calls bypass client rules and need their own authorization. None is currently represented as ready.

See [database](DATABASE.md), [authentication](AUTHENTICATION.md), [API](API.md) and [release evidence](LAUNCH_REVIEW_2026-10-15.md).
