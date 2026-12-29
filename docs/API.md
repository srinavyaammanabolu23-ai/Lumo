# Implemented service boundaries

Reviewed 15 October 2026. The app has no custom account API, Admin SDK, code-execution endpoint or authoritative grading endpoint. The previous server plan is [historical](history/API_2026-10-14.md).

## Authentication

The official Firebase browser SDK handles Google sign-in, sending/completing email links, session observation and sign-out. LUMO asks for the original email at completion and rejects invalid/reused links. The completion route uses no-referrer and no-store. Tokens, action codes and emails must not enter analytics or support logs.

An allowlisted internal next destination controls navigation only; it never establishes identity or authorization.

## Firestore contract

Reads and serial transactional writes use users/{verified uid}/state/{supported key}. The immutable adult-policy acknowledgement is separate. Each state envelope contains version, revision, bounded JSON value and server timestamp. Unsupported paths, roles and keys are denied. See [the schema](DATABASE.md) and firebase/firestore.rules for exact limits.

Saved means acknowledgement. Retryable failure stays pending; a revision conflict stops the overwrite and offers download/recovery. Client-owned scores cannot grant certifications or administrative permissions.

## Future boundaries

No public sharing, upload API, server email service, deletion job or automated backup is implemented. A future endpoint must verify identity/ownership, validate shape and size, limit abuse, avoid sensitive logs and define retry/idempotency behavior. Secrets must never enter NEXT_PUBLIC configuration.

A future code runner requires isolation, restricted credentials/networking and resource termination. Submitted code must never execute in the application server or against the learner database.
