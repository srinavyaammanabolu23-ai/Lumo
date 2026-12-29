# Firebase staging handover

Created 10 October 2026 in the owner's signed-in Google account:

- Project: **LUMO Staging**, ID `lumo-staging-6d98f`.
- Plan: Spark. No billing upgrade, optional Analytics or AI enrollment was enabled.
- Web app: **LUMO Web Staging**, app ID `1:787291593422:web:40c0f722b194bdd6454e9f`.
- Authentication initialized; Google provider saved and confirmed **Enabled**.
- Public-facing authentication project name: LUMO Staging.
- Support contact: `lumosupport01@gmail.com`.
- Microsoft and email providers remain unconfigured.
- Cloud Firestore Standard `(default)` database created in `asia-south1` (Mumbai), in Production mode with all client reads/writes denied. No learner documents were added.
- Scheduled backups remain disabled: the console requires Blaze billing for them. No billing upgrade was authorized or made.
- Deployed rules inspected in the console. Rules playground confirmed denied anonymous reads, simulated signed-in reads and simulated signed-in creates. Synthetic IDs only; no learner records or real test accounts created. This is not final per-user authorization coverage.

The web configuration can be retrieved from Firebase project settings. It is public app identification, not an authorization mechanism. No privileged keys were downloaded or stored. Application SDK integration, session verification and private persistence are not implemented. The existing registration screen remains a labelled preview.

`firestore.rules` matches the deny-all bootstrap chosen during database creation; it is not a final per-user policy. `storage.rules` is only a local bootstrap: Cloud Storage was not provisioned. Do not choose test mode. Never grant a collection to all signed-in users just to make a screen work.

See [the owner guide](../docs/OWNER_LAUNCH_GUIDE.md) for the integration contract, child-data requirements, staging tests and production release gates. Do not enable production registration until these gates pass.
