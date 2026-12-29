# Current security posture

Reviewed 15 October 2026. Earlier milestone guidance is retained in [history](history/SECURITY_2026-10-14.md).

Changing a URL, UID, record ID, browser state or client code must never allow one learner to access another learner's records. Firestore rules independently enforce verified identity, owner UID, immutable adult-policy acknowledgement, supported record keys, exact fields, bounded values, next revision and server timestamps. Other collections and injected roles are denied.

Private account records use memory caching and acknowledged revisioned transactions. Failed saves remain pending; conflicts stop stale overwrites. Sign-out flushes pending changes. No cloud error inserts demo records. Account routes contain no admin preview. Production rejects /preview. Client practice scores are not authoritative grades.

No submitted code is executed. Markup is treated as text; public configuration is explicitly allowlisted. Environment files and test artifacts are excluded from publishing. Firebase public SDK identifiers are not privileged secrets. Provider secrets, service-account keys and hosting tokens must stay outside browser bundles and Git.

## Evidence and limits

All 208 final unit cases passed, including Python examples. Two account browser cases and five Firestore emulator cases passed. Ten targeted public desktop/mobile journeys passed in one final run. The build generated 869 routes/pages. Broader October 11 results are recorded separately; the full broad suite was not repeated after all changes.

The October 14 runtime audit had zero known advisories; the full audit still had ten development-tool entries, six high and four moderate. A requested formal security scan failed at startup and produced no completed assessment. A limited scan of 251 publish candidates found no selected credential patterns; this is not a comprehensive secret/history audit or certification.

Protected hosted public pages were reviewed through normal owner SSO. Live Google/email sign-in, delivery, real cloud persistence and hosted headers are not yet verified. No protection bypass was created.

## Remaining launch gates

Review abuse/quota controls, App Check, CSP, owner MFA/least privilege, retention and verified deletion, backups and restore, final policies and independent content accuracy. Production must use a separate Firebase project. The first account pilot is adults 18+, initially India. The age acknowledgement is not age verification; minors require a separate reviewed process.

No public-note sharing, trusted admin, self-service account deletion, automated backup or isolated code runner is implemented. Do not imply these controls exist. Never add private notes, tokens or codes to logs or public issues.

Security concerns can be sent privately to lumosupport01@gmail.com. A support report should contain page, expected/actual behavior, browser and time, without credentials or private learning records. Final incident ownership and response procedures remain launch decisions.

See [release evidence](LAUNCH_REVIEW_2026-10-15.md), [database](DATABASE.md) and [owner guide](OWNER_LAUNCH_GUIDE.md).
