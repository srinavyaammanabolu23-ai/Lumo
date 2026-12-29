# LUMO

**From concepts to confidence.**

LUMO is a pastel, responsive programming learning platform built with Next.js, React, TypeScript and Firebase. It combines explanations, everyday examples, concept games, MCQ practice, written coding assignments and personal revision notes.

## Current release status

The first real-account pilot is for adults aged 18 or over. The Firebase staging project is `lumo-staging-1bb80`; Google and email-link providers and the local testing domains are configured. Per-user database rules and the account flow have passed local emulator tests. Live provider sign-in, hosted verification, production data configuration and operational launch gates still need completion. A configured provider is not a verified end-to-end launch.

Read the [owner and launch guide](docs/OWNER_LAUNCH_GUIDE.md) and [account integration review](docs/ACCOUNT_INTEGRATION_REVIEW.md) for dated evidence and outstanding work. The [PDF guide](output/pdf/LUMO_Owner_and_Launch_Guide.pdf) is generated from the editable owner guide. Earlier milestone documents preserve product history; their old counts and Supabase proposals are not the current architecture.

## Learner journey

- The public homepage introduces the six-step learning experience. All eight current course syllabuses can be browsed before sign-in.
- Guest Mode offers one code-free Python Variables guide with an explanation, notes and summary.
- Login and registration use Firebase identity. A chosen course/topic is preserved through sign-in and first-time setup.
- `/app` holds the real account workspace. New accounts begin without sample notes, scores or progress. Home resumes the saved subject, topic and stage.
- Games, Practice, Quick Test and Revision Notes have distinct entry points. Notes, learning progress, badges and calendar plans belong to the signed-in account.
- `/preview` is a labelled design environment with separate local demo records. It is rejected in production and is not imported into real accounts.

The current curriculum contains 192 authored topics across Python, C, C++, Java, JavaScript, Node.js, Express.js and SQL. Node.js is a runtime and Express.js is a framework. Rust, Kotlin, Swift, Docker and Jenkins have planned roadmaps, not completed courses. Topic content still needs independent subject review before claims of comprehensive coverage or accredited assessment.

## Start locally

Use Node 24 and npm 11, as pinned by `.nvmrc` and `package.json`.

```sh
npm ci
```

Copy `.env.example` to `.env.local`. Guest Mode and local previews need no account. Real-account testing requires the public Firebase web app configuration and correctly enabled providers. Do not place a service-account key, password, provider secret or hosting token in a `NEXT_PUBLIC_` variable. Environment files and verification artifacts are ignored by Git.

```sh
npm run dev
```

Open `http://127.0.0.1:3000/`. For a local optimized build, run `npm run build` and then `npm start`. Localhost is accessible only on the computer running the server.

## Verify changes

```sh
npm run check
npm run build
npm run test:smoke
npm run test:e2e
```

The content execution checks need `LUMO_TEST_PYTHON` set to a Python executable. Windows browser tests use installed Edge; CI uses Chromium. For account/database tests, install Java 21 and run:

```sh
npm run test:rules
node scripts/test-accounts.mjs
```

Account integration tests use disposable Auth and Firestore emulators, fake test identities and a separate build directory. They do not use owner credentials. See [testing](docs/TESTING.md) for evidence and scope. Changes to the curriculum or storage keys require `npm run rules:build` and renewed rule tests.

## Architecture and data boundary

Vercel hosts one Next.js application. Firebase Authentication handles identity and Firestore stores account state under the verified UID. Rules require verified email, ownership, adult-pilot acknowledgement, supported record keys, bounded envelopes, server timestamps and increasing revisions. An interface redirect alone is not authorization.

Private learning records use a memory cache and acknowledged write queue. Failed saves remain pending, conflicts stop stale overwrites, and a JSON download helps recover drafts. There is no automatic import of preview data, continuous cross-device merge or guaranteed background reminder delivery.

LUMO does not execute learner-submitted code. Written coding questions use worked examples and self-review. Badges and practice scores support learning and are not certified grades. No account admin portal, Microsoft provider, self-service deletion job or production backup/restore service is claimed.

A separate Render backend is not needed for these implemented features. Trusted server workloads such as deletion jobs, notifications, authoritative assessment or code execution require their own design, authorization, secret handling and tests.

## Documentation

Start with the [documentation index](docs/README.md), [architecture](docs/ARCHITECTURE.md), [authentication](docs/AUTHENTICATION.md), [database](docs/DATABASE.md), [security](docs/SECURITY.md), [deployment](docs/DEPLOYMENT.md) and [owner guide](docs/OWNER_LAUNCH_GUIDE.md).

Support is `lumosupport01@gmail.com`. The Help, Privacy, Terms and Security pages are connected from the footer. Final operator policies, retention/deletion, abuse controls, recovery, live authentication and production verification remain launch requirements. Never send passwords, tokens, sign-in codes or private notes in a support report.
