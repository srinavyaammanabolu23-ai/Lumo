# Firebase account database

Reviewed 11 October 2026. The current implementation uses Cloud Firestore Standard and Firebase Authentication. The historical relational/Supabase plan is superseded for implemented account persistence.

## Schema and authority

`users/{uid}/policy/adult-pilot` is an immutable eligibility acknowledgement: version `adult-pilot-2026-10-11`, adult true, and a server timestamp. It does not prove age.

`users/{uid}/state/{key}` contains version 1, an incrementing integer revision, a bounded JSON string value and a server timestamp. The 388 allowed record keys cover profile, notes, planner, last topic, 192 topic records and 192 standalone game records. Existing internal keys contain preview in their names for compatibility; account records live under the verified Firebase UID and are never copied from browser preview storage.

Firestore rules require a verified account, matching UID, acknowledgement, exact allowed fields, supported key, payload limits, server timestamp and the next revision. Unknown collections and roles are denied. A verified learner cannot read, list, write or delete another learner's records. Anonymous and unverified access is denied. No public course content or email is copied into these private records.

## Saving and recovery

The browser keeps a separate memory store for the signed-in UID. A serial queue coalesces edits and writes with Firestore transactions. Saved appears only after acknowledgement. Failed writes remain in memory for retry. A revision conflict stops an overwrite; download a copy and review the record before reloading. Downloaded JSON may contain private notes and must be stored safely. It is not an automatic backup or a full Firebase identity export.

Records load from the server at sign-in/reload. There is no continuous multi-device listener, offline persistent database or automatic preview migration. Own-account practice state is learner editable and cannot serve as certified assessment or administrative authorization.

## Operational limits

Staging database location is asia-south1 (Mumbai), in project lumo-staging-1bb80. No billing upgrade, scheduled backups or restore test has been completed. Before a public launch, approve retention, budget, backup/recovery targets and a tested export/delete process. Deleting an Auth user does not recursively delete Firestore subcollections: verify identity, disable access, remove all private documents using a trusted owner process and verify completion. Do not improvise deletion from the browser or make roles client writable.

Run `npm run rules:build` after changing the authored catalogue; it updates the compact client key list and local rules together. Run `npm run test:rules` before publishing. It targets demo-lumo only. Changes to local rules do not deploy them automatically.
