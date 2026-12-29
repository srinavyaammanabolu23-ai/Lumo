# Deployment and environments

Reviewed 15 October 2026. Current architecture: Next.js on Vercel with Firebase Auth and Firestore. The previous proposal is [historical](history/DEPLOYMENT_2026-10-14.md).

## Verified staging

- Owner team: srinavyaammanabolu23-ais-projects.
- Project: lumo, prj_LaURwq3ZecyV5Rm7fbfoIMCA9ANn.
- READY deployment: dpl_2AnZZKxCpuLgYb3WChfjnKexC59T, target staging.
- Stable address: https://lumo-staging-srinavyaammanabolu23-ai.vercel.app/.
- Firebase: lumo-staging-1bb80; Standard Firestore, asia-south1, Spark.
- Deployment Protection remains enabled; verification used normal owner SSO.
- Exact stable host is authorized in Firebase. No wildcard was added.
- Hosted Google/email controls remain disabled pending live verification.

Direct owner-connector upload supplied 140 build files. This deployment is not GitHub-backed. The owner GitHub integration reads metadata but writes returned 403. Repository/workflow CLI authorization is approved, awaiting the owner's official sign-in. The intended repository is https://github.com/srinavyaammanabolu23-ai/Lumo, public by owner choice. No source has been pushed.

## Configuration and CI

Use Node 24, npm 11 and npm ci. Keep environment files, private keys, service accounts, provider tokens and verification artifacts out of Git/hosting uploads. Firebase web identifiers are public SDK configuration; they do not grant database access.

LUMO_ENV selects development/test/staging/production. Hosted configuration requires complete SDK fields and an exact non-loopback HTTPS origin. Conflicting platform overrides, hosted emulators and production use of a staging-labelled project are rejected. Exact reviewed public metadata is allowlisted; unsupported names are reported without values. NEXT_PUBLIC configuration is bundled at build time and requires rebuilding when changed.

Review candidate files/history for credentials and unrelated owner data. Preserve existing work. Use a codex/ review branch and protected main with required checks. The existing CI workflow has read-only repository permissions and no deployment secrets. Remote CI has not run; local results do not prove a GitHub workflow result.

## Public launch gates

Verify real Google/email sign-in, setup, saving/reload, sign-out, second-account isolation and failure recovery on the reviewed host. Verify hosted headers, callbacks and logs. Review abuse/quota controls, App Check/CSP, owner MFA/least privilege, retention/deletion, backups/restore, final operator/policies and independent content accuracy.

Then create a separate production Firebase project, publish reviewed rules/providers and rebuild with production configuration. Repeat hosted checks and invite a supervised adult pilot. No production promotion or paid upgrade has occurred.

Keep known-good deployment IDs for rollback. App rollback does not recover deleted database records or reverse schema changes. Test database recovery separately.

See [release evidence](LAUNCH_REVIEW_2026-10-15.md) and [owner guide](OWNER_LAUNCH_GUIDE.md).
