# Release review - 15 October 2026

Decision: protected staging is deployed and reviewable. Public learner registration and production promotion are not approved as ready. This report distinguishes source behavior, emulator evidence and cloud configuration.

## Implemented and tested

Homepage, Guest Mode, Login and Create Account are connected. All eight public syllabuses expose 192 topic titles without full guest lesson access. Selected course/topic destinations survive account entry and first-time setup through a bounded internal allowlist. New accounts begin empty; preview records are not imported. Account logo/navigation stay inside /app.

Final units: 208/208 passed, with Python examples enabled. Environment subset: 34/34 passed. Account integration: 2/2 browser cases; Firestore rules: 5/5 cases. Targeted public desktop/mobile journeys: 10/10 passed in one final run. Optimized builds generated 869 routes/pages.

The older October 11 broad browser run passed 85 of 94; fixes then passed all 14 focused rechecks. All 94 distinct scenarios have passing evidence across those runs, but that full suite was not rerun after the final continuation. Do not call it a clean final 94-case run.

Initial targeted public failures involved navigation/title timing; waits were added without removing assertions. Python cold-import execution exceeded the old five-second budget; the bounded allowance is fifteen seconds with exact output checks retained.

## Actual cloud state

Firebase lumo-staging-1bb80 has Standard Firestore in Mumbai, Spark, and published owner-scoped rules. Google is enabled; the approved owner email is the staging OAuth support address. Website support remains lumosupport01@gmail.com. Email/Password and email-link are enabled as Firebase requires; LUMO offers no password form. Localhost, 127.0.0.1 and the exact stable Vercel staging host are authorized.

Vercel team srinavyaammanabolu23-ais-projects owns lumo, prj_LaURwq3ZecyV5Rm7fbfoIMCA9ANn. Deployment dpl_2AnZZKxCpuLgYb3WChfjnKexC59T is READY, target staging.

Stable reviewed URL: https://lumo-staging-srinavyaammanabolu23-ai.vercel.app/

Deployment Protection stays enabled. Normal owner SSO opened the app. Browser review confirmed homepage, eight syllabuses/counts, signup/login destination links, code-free guest content and four support/policy pages. No LUMO-origin runtime error was observed in that review. Hosted sign-in buttons remain disabled pending live identity/data verification. No bypass link was created and protected response headers were not directly checked.

Hosting received 140 build files (3,206,831 bytes at the initial upload), excluding env files, documents and private test artifacts. Subsequent environment-allowlist fixes updated the source upload. This is a manual staging deployment, not a GitHub release.

## Security evidence and limitations

October 14 runtime audit: zero known vulnerabilities. Full audit: ten development-tool entries, six high/four moderate, including transitive chains. Compatible patches were applied where available; unresolved entries remain. The formal Codex Security scan failed during startup and yielded no completed assessment.

A limited selected-pattern scan of 251 publish candidates found no matches. This is not a full history/secret audit. Firestore integration verifies anonymous/unverified denial, ownership, schema/limits, timestamps/revisions, roles and cross-account separation using disposable emulators.

Live Google consent, email delivery/quotas and real cloud account persistence still require owner identity testing. A test nickname cannot substitute for consent or establish an adult learner identity. The first pilot is adults 18+, initially India.

## Access and deployment history

The empty GitHub Lumo repository became public by owner choice. Owner integration metadata is readable but writes returned 403 Resource not accessible by integration. CLI owner repository/workflow authorization is approved and awaits completion. No source or remote CI run exists yet.

An unsupported preview target returned production and failed before a usable build. Cancellation was attempted after ERROR. An omitted-target retry was rejected. Explicit staging targets were then used. Hosted metadata failures led to exact reviewed allowlist additions; unknown public names are reported without values. Only the READY staging build is release evidence.

Automatic review initially rejected workflow scope, custom hostname rebinding and a temporary deployment-protection bypass. Explicit owner approval subsequently allowed repository/workflow authorization and the exact staging hostname. Binding/domain addition are now complete. No bypass was retried; normal owner SSO was used. No production promotion or billing upgrade occurred.

## Before inviting learners

Complete live provider and hosted data flows, final regression, header/log review, abuse/quota/App Check/CSP decisions, owner account security, retention/deletion, backups and restore drill, operator/policy approval and independent course review. Create separate production services after staging passes. Keep credentials out of chat and documentation.

The PDF owner handover explains maintenance, support, architecture, evidence and future phases in plain language.
