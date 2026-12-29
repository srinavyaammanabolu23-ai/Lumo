# Account integration review

Reviewed 15 October 2026. This describes the current account architecture; dated baseline evidence is retained below. Earlier milestone and preview reviews are historical.

## 14-15 October continuation

Public entry now offers read-only syllabuses for all eight current courses. Course/topic selection is kept through login, registration, email-link completion and first-time setup using a bounded allowlist of internal `/app` paths. Invalid, external, encoded and admin return targets fall back to the account dashboard. The signup form still establishes identity through Firebase; return paths do not authorize access.

The owner changed the empty Lumo repository to public. The owner plugin now reads metadata, but a source-write probe returned `403 Resource not accessible by integration`. No source was uploaded. A GitHub CLI owner sign-in is pending. The approved Vercel owner team is `srinavyaammanabolu23-ais-projects`. The `lumo` project and protected staging configuration have been created; direct owner-connector source upload produced READY protected staging deployment dpl_2AnZZKxCpuLgYb3WChfjnKexC59T. The stable staging hostname is assigned and authorized in Firebase. The final hosted state is recorded in the owner guide and release review. Firebase permissions were resolved and staging Google and email-link providers are configured. Localhost and 127.0.0.1 are authorized. Local sign-in controls are enabled for an owner test; hosted controls remain disabled pending live verification. Spark email-link sending is limited to five messages per day; no billing change has been made.

The evidence below is the 11 October baseline. New navigation checks passed: ten targeted desktop/mobile cases in a single final run, plus two account browser cases and five rule cases. The new internal-destination tests are included in the 208-case final unit result; final platform metadata checks are recorded in the release review.

## Release decision

Local review is available; public registration is not ready for release. Firebase staging database rules are published and Google/email providers configured; live sign-in, real email delivery and cloud persistence remain unverified. That older console loading problem was resolved on 14 October. Live sign-in and persistence remain unverified. The current hosting and source-access changes are recorded above.

## Implemented journey

The homepage connects to `/register`, `/login` and the code-free Guest Mode. A verified Firebase identity enters `/onboarding` on first use, acknowledges the adult pilot and creates a personal profile. Account routes use `/app`, maintain the approved interface, and keep navigation and the logo inside the account. There is no account administrator preview.

Real accounts begin without sample notes, scores, calendar plans or progress. `/preview` remains an explicitly labelled local design environment, with separate browser records. Those records are not silently copied into a real account. The production layout rejects preview routes.

Google uses the official Firebase popup provider. Email sign-in uses Firebase's single-use email links and asks for the original email again at completion. Authentication is session-persistent. Private Firestore cache is memory-only; there is no learning-state fallback to browser localStorage when a real account fails to load.

## Database boundary

Current staging: `lumo-staging-1bb80`, Standard Firestore `(default)`, `asia-south1`, Spark. The web app is LUMO Web Staging. No billing upgrade or analytics integration was enabled. The earlier `lumo-staging-6d98f` project is not the active local configuration and has not been deleted or migrated.

Rules published in staging were compared with the generated local rules before publication. Verified identity, owner UID and the adult-policy record are required. State writes require an allowlisted key, exact envelope, bounded value, server timestamp and next revision. Unsupported collections and another user's records are denied. The acknowledgement is not proof of age, and client-owned practice records are not authoritative grades.

Account saves are serial, acknowledged transactions. Failed writes remain pending. Revision conflicts stop a stale tab from overwriting another tab's record. Retry and a local JSON download preserve the learner's opportunity to recover drafts. There is no automatic conflict merge, background offline saving or continuous cross-device listener.

## Repeatable checks

Run `npm run rules:build` after changes to the course catalogue or storage keys. Commit both `firebase/firestore.rules` and `src/modules/account/state-keys.json`; CI regenerates them and checks for drift.

Run `npm run check`, `npm run build`, `npm run test:smoke` and `npm run test:e2e` for the application. Unit content execution needs `LUMO_TEST_PYTHON` set to a supported Python executable. Local Windows browser checks use installed Edge; CI installs Chromium.

With Java 21 available, run `npm run test:rules` for ownership and envelope denials. Run `node scripts/test-accounts.mjs` for a separate production-format build with disposable Auth/Firestore emulators. It verifies/warms the rules before starting the browser, and uses a separate artifact folder so it cannot remove the main suite's traces. It overrides all Firebase values to `demo-lumo`, uses `.next-account-test` and port 3200, and must never use real identities. The ordinary browser suite uses port 3100. Restore the normal build after the isolated run before starting port 3000.

## Evidence recorded

All 188 unit tests passed. Five Firestore emulator tests passed, including allowed owner updates and denied cross-user, anonymous, unverified, unsupported and stale-revision operations. The final account browser pass verified first-time/returning email-link users, saving/reload, two-account separation, preview-record separation, invalid/reused links, inaccessible account administration, every navigation entry, data downloads, saved lesson reset and no page errors. The broad 94-case run passed 85 and failed nine; all previously failed scenarios passed within 14 focused desktop/mobile rechecks on the final build. All 94 distinct scenarios have passing coverage across these runs, rather than a new single full-suite pass. Formatting, lint, types, the 862-route/page build and HTTP smoke pass.

Runtime dependency audit reports zero known vulnerabilities at this review. The full audit retains development-tool advisories; see the owner guide for the disposition. A formal security scan failed at startup and did not produce a completed assessment. These checks are not a security certification or proof of live cloud identity delivery.

## Issues resolved in this review

- A deferred React save-status updater read a store that logout had already closed. Captured status and matching-store checks fix the account-switch error. The final three-sign-in journey reports no page errors.
- A lesson reset previously deleted its cloud document and restarted the revision sequence when recreated. Real-account resets now write fresh progress to the existing revisioned record; preview reset behavior is preserved.
- Dark-mode age-policy links now have underlines rather than relying on color alone. Final desktop/mobile accessibility checks pass.
- Real account notes and profile/navigation labels no longer claim to be demo data. A user-initiated JSON download includes pending drafts without uploading them.
- The rule allowlist is generated as compact JSON for the client rather than pulling the full course catalogue into account startup. Tests check catalogue/allowlist consistency.
- Google and email feature flags stay false until providers are confirmed; no clickable stub claims that cloud authentication is configured.

## Remaining release gates

1. Recover owner console access; enable and confirm Google and email-link providers and exact staging domains. Only then enable their public feature flags.
2. Test real staging sign-in, delivery, expiry/reuse, sign-out, account separation and cloud saving. Emulator success does not replace this.
3. Connect the owner GitHub repository and Vercel team. Publish a reviewed private branch and staging deployment first, with environment-specific Firebase configuration and exact HTTPS callback origin.
4. Create a separate production project before public launch. Production configuration rejects staging IDs and emulator mode.
5. Approve the legal operator, adult-only policies, retention, verified export/deletion process, abuse/quota controls, account security, backup/restore procedure and operational support. Self-service deletion and scheduled backups are not implemented.
6. Review remaining tool advisories, CSP/App Check and provider abuse controls. Check hosted headers, secrets/history, CI, rollback and an actual restore before inviting learners.

No Render backend is needed for current browser SDK functionality. A future trusted backend is needed only for defined jobs such as recursive account deletion, authoritative assessment, background messaging or safely isolated code execution.
