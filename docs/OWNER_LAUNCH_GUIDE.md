# LUMO | Production handover

For the owner | 29 December 2026 | Adult pilot

Start here. These two pages replace the October deployment status. The remaining pages document the earlier staging review and the learning experience.

## Where the application lives

Open the live website: https://lumo-learn-in.onrender.com/

Open the public GitHub source: https://github.com/srinavyaammanabolu23-ai/Lumo

Manage the LUMO service on Render: https://dashboard.render.com/web/srv-dcps264ipgvc73bq4u7g

Manage production Firebase: https://console.firebase.google.com/project/lumo-production-bb8a6/overview

Render runs Next.js in Singapore. The browser connects directly to Firebase Authentication and Cloud Firestore. Production uses the default database in Mumbai. Keep development work in lumo-staging-1bb80. Never point a local test suite at production.

## What was checked

The public home, login and guest lesson returned HTTP 200. The preview dashboard returned 404. A signed-out request for a test record returned 403. All 208 local unit tests and five database rule tests passed. Production rules were published.

Google and email links are enabled. Google displays the approved owner address on its consent screen. The website uses lumosupport01@gmail.com. Firebase requires its password provider for email links. LUMO offers no password form.

## Before inviting learners

Check the latest automated run. The first run failed eight desktop and mobile redirect checks. A follow-up commit addresses the missing Firebase configuration in guest builds and checks the selected roadmap after redirect.

Review automated checks: https://github.com/srinavyaammanabolu23-ai/Lumo/actions

# Moving to another computer

## Keep control of your accounts

1. Copy LUMO-transfer.zip to private storage. Open it on the new computer and check the source, package lock, documentation and Firebase rules. The archive excludes passwords, local environment files, user records and installed packages.

2. Confirm access to GitHub, Render, Google, Firebase and the support mailbox on your new device. Set up two-step verification and keep recovery codes in a private password manager. No separate LUMO administrator password was issued.

3. After verifying access, sign out of GitHub CLI and Firebase CLI on the old laptop. Sign out of browser profiles, Codex and cloud sync. Give the next user a separate Windows profile. Keep your backup before removing personal data.

## Test a real account

Use an adult test account. Visit Get Started, review the acknowledgement and sign in with Google. Save a nickname, complete a lesson and save a harmless note. Sign out. Sign in again and confirm the note and progress return. Repeat with an email link using a separate address. Confirm that neither account sees the other’s records.

## Maintain the release

Clone the GitHub repository into a new directory. Use Node from .nvmrc and npm 11. Run npm ci. Copy .env.example to .env.local for local settings only. Read the staging web configuration from Firebase project settings. Run npm run check and npm run build before pushing.

Render deploys manually. Check GitHub Actions, select the reviewed commit in Render and verify login and the guest lesson after the build. Deploy Firestore rules separately with an explicit project ID. For rollback, restore the last working Render release and check rule compatibility separately.

The free service can take time to wake up. Review email quotas, error alerts, support and deletion procedures, backup recovery and privacy terms before expansion. The age acknowledgement is self-reported. Keep accounts restricted to adults.

# October 2026 archive | Staging review

From concepts to confidence.

Prepared for the product owner | 15 October 2026 | Version 1.3

This guide explains the implemented application, the Firebase staging setup, the evidence behind the current release decision, and the work needed before inviting real learners. It is an engineering handover, not a security certification or a guarantee of legal compliance.

## The decision today

The homepage, Guest Mode and approved learning interface are connected to a real Firebase account flow in the code. Local emulator testing has verified email-link sign-in, first-time profile setup, private saving, returning learners, sign-out and separation between two accounts. The cloud staging project and private database rules exist. Live Google sign-in, email delivery and cloud account persistence have not yet been verified. On 14 October the permission problem was resolved and staging Google and email-link providers were saved. Localhost and 127.0.0.1 are authorized. Live sign-in and persistence still require an owner test; provider configuration alone is not end-to-end verification.

Do not deploy this version as an open public registration service yet. Complete the live staging checklist, GitHub upload, production configuration, data handling and recovery steps in this guide first. The old design preview remains available locally and is clearly labelled; its sample records are not imported into accounts.

The first real-account pilot is for adults aged 18 or over, initially in India. LUMO is the selected operator/brand name, and lumosupport01@gmail.com is the public support address. The legal operator identity and final launch policies still need approval. Children and worldwide registration are future phases.

## Read this first

Sections 2-4 explain the product, code and accounts. Sections 5-7 explain the database, security and verification. Sections 8-10 give deployment, support and maintenance steps. Section 11 describes future work, and section 12 links the primary technical references. Keep this guide with the editable Markdown source and update both whenever the implementation or cloud configuration changes.

# 2. The learner experience

## Public entry and Guest Mode

The public homepage presents LUMO with the approved pastel colours, clear brand, subject catalogue and six-step learning story. Desktop scrolling advances the illustrated story. Step buttons, a text alternative, small-screen layouts and reduced-motion behaviour make the same information available without relying on animation.

Guest Mode introduces Variables using a game-score example, overview, notes and summary. It does not expose a code editor, full games or a graded test. It explains what a registered learner will receive in each topic. Login and Create Account are separate routes; both use verified identity rather than a demo-account shortcut. All eight current course syllabuses can be browsed before sign-in. Selecting a full topic or course preserves its internal destination through login, email-link completion and first-time setup. External URLs and unsupported destinations are rejected.

## The account workspace

Learn offers Python, C, C++, Java, JavaScript, Node.js, Express.js and SQL, with 192 authored topics in total. Node.js is a runtime and Express.js is a framework; they are learning subjects rather than additional programming languages. Rust, Kotlin, Swift, Docker and Jenkins have separate planned roadmaps. A roadmap is not a finished course.

A topic moves through an explanation and concrete example, three concept games, optional notes, MCQ practice, two written coding assignments with self-review, and a summary. The platform does not execute learner-submitted code. Practice results and badges support learning; they are not accredited certificates or independently verified grades.

Learners may also enter the Games library directly. Home resumes the saved subject, topic and stage. Notes, progress, earned badges and calendar plans belong to the account. Practice, Quick Test and Revision Notes have distinct routes. Revision offers short reading cards and optional browser read-aloud. Calendar reminders work while the application is open and require browser permission; there is no guaranteed background or email delivery.

Settings offers learning preferences, themes, reminder preferences and a local download of learning records. Light, dark and system themes are supported. The calculator parses a bounded expression rather than executing JavaScript. The demo administration page is excluded from account navigation and disabled in production.

# 3. How the application is organised

## One application with managed services

The repository is a Next.js application using React and TypeScript. GitHub will hold the source and change history; Vercel will host the application. Firebase Authentication manages identities and Cloud Firestore stores private learning state. The browser uses the official Firebase SDK, and Firestore rules enforce ownership independently of the interface.

A separate Render backend is not required for the current features. Add a trusted server service only for a defined workload such as account-deletion jobs, authoritative assessment, notifications or safely sandboxed code execution. Do not add a server merely to call it a backend. Any future Admin SDK service bypasses client database rules and therefore needs its own verified identity, authorization and secret management.

## Where to make changes

Public presentation is in src/modules/marketing and src/components. The approved learning interface is in src/modules/reference. Course content and guided learning are in src/modules/curriculum; standalone activities are in src/modules/games; shared practice, calendar and learning summaries are in src/modules/workspace.

The real account boundary is in src/modules/account. AccountProvider observes verified identity and loads private records. AccountGate mounts the workspace only after those records are ready. The storage adapter queues and confirms writes. The schema validates supported records. AppLink keeps shared interface links inside the correct account or preview namespace.

Public routes include /, /guest, /login, /register and /login/email. First-time setup is /onboarding. Real work uses /app/dashboard and other /app routes. Local design work uses /preview. A production environment rejects the preview namespace. Earlier milestone and Supabase proposal documents are historical; AUTHENTICATION.md and DATABASE.md describe the current implementation.

# 4. Sign-in and first-time setup

## Implemented flow

The launch methods are Google and password-free email links. A learner acknowledges the adult pilot before proceeding. Firebase establishes identity; a local display-name record cannot authenticate anyone. Email-link completion asks for the original email address again rather than trusting an email in the URL. Invalid and reused links are rejected. New verified learners choose a nickname and optional starting level and subject, then open an empty personal dashboard or the course/topic they selected before sign-in. Returning learners see their name and their saved position.

LUMO does not maintain a password database. Firebase processes the identity email; learning records do not duplicate it. Authentication uses browser-session persistence. Firestore private records are kept in memory while the page is open, without an offline IndexedDB database. Sign out on a shared device. Session persistence reduces exposure but is not protection against an unlocked device or stolen browser session.

Logout waits for pending changes and refuses to discard unsaved work. An unavailable cloud service shows an error instead of inserting demo records. Old browser-local notes and preferences stay separate. No silent migration or automatic import is implemented.

## Firebase staging and remaining setup

The current owner staging project is lumo-staging-1bb80, with the LUMO Web Staging app and a Standard Firestore database in asia-south1, Mumbai. It uses Spark, with no billing upgrade, analytics integration or scheduled backups enabled. The owner approved Google and email-link sign-in, local domains and per-user rules. The tested database rules were published after comparing the editor contents with the local file.

The old lumo-staging-6d98f project belongs to an earlier account context. Its credentials are no longer the active local configuration. Do not mix the two projects or delete the old one without verifying its owner and data. No cloud data migration has occurred.

Google is confirmed enabled with the public name LUMO Staging and the approved owner account as its OAuth support email. The website support address remains lumosupport01@gmail.com. Email/Password and its email-link option were saved, as Firebase requires the email/password provider for email links. LUMO offers no password form; do not describe the provider-level password capability as disabled. Rules reject unverified identities. Localhost and 127.0.0.1 are confirmed in the staging allowlist. The exact protected staging host lumo-staging-srinavyaammanabolu23-ai.vercel.app was added to the authorized-domain list and verified on 15 October. No production Firebase project has been configured.

Local staging sign-in controls are enabled for the owner test at http://127.0.0.1:3000/login. Hosted staging controls remain disabled until live verification. Review the adult-pilot acknowledgement and complete Google identity and any provider consent personally. An emulator cannot prove real OAuth consent, domain handling or email delivery. Use an exact reviewed HTTPS host for the later hosted test; do not authorize wildcard callbacks or local domains in production.

Spark currently allows only five email-link sign-in messages per day. This is suitable for a small staging test, not a normal public email-login service. Google can be the primary pilot method; expand password-free email only after a reviewed quota, cost and abuse-protection decision. No paid upgrade is authorized.

Microsoft is deferred. It requires a Microsoft application registration, reviewed tenant/account audience, client ID, protected client secret and matching Firebase redirect configuration. Never place its secret in a NEXT_PUBLIC variable or paste it into chat. Test account linking and sign-out before exposing another provider.

# 5. Private data and saving

## What is stored

Private documents live below users/{uid}, where uid comes from the verified Firebase session. The policy/adult-pilot record contains the policy version, an 18+ acknowledgement and a server timestamp. This acknowledgement is not proof of age. The state collection contains a version, incrementing revision, bounded JSON value and server timestamp for each supported record.

There are 388 allowed state keys: four general records, 192 topic records and 192 standalone game records. The general records hold learning preferences, notes, calendar plans and the last topic. Existing internal key names contain preview for compatibility; the real records are isolated under the authenticated UID. Course content is shipped with the application and is not copied into every learner's private collection.

Rules require a verified email, matching owner UID, policy acknowledgement, supported key, exact outer fields, size limit, next revision and server timestamp. All other collections and roles are denied. Learners cannot read, list, write or delete another account's records. They cannot turn a practice record into an administrator role.

## Saving, conflicts and downloads

Edits first enter an account-specific memory queue, then reach Firestore through serial transactions. Saved appears only after acknowledgement. A failed write stays available for retry. Keep the tab open while saving. Reloading an unsaved draft can lose it; the browser warns before leaving and a download option lets the learner keep a local copy.

When another tab or device has changed the same record, revision checking stops the overwrite. Download a copy, reload the current server record and reconcile the work. There is no automatic merge or continuous cross-device listener. Records are refreshed on sign-in and reload. The downloaded JSON includes learning records and identifies unsaved keys. It may contain private notes and should be stored safely; it is not an automated backup or full Firebase identity export.

The owner must approve retention and deletion procedures before public launch. Clearing browser data does not remove cloud records. Deleting an Auth user does not recursively delete Firestore subcollections. A trusted deletion process must verify the requester, stop access, remove the private records and confirm completion. No self-service account-deletion job has been implemented.

# 6. Security: protections and limits

## Implemented protections

The application bounds and reconstructs saved records, treats markup as text, avoids executing learner code and restricts the public environment-variable allowlist. Hosted environments require complete Firebase configuration and HTTPS. Hosted emulator mode is rejected; production cannot use a project whose ID identifies it as staging. Environment files and verification artifacts are excluded from Git.

Responses disable content sniffing and framing and restrict camera, microphone and location permissions. The email-link completion page uses no-referrer and no-store headers. Account identity, codes, tokens and private notes must not be copied into logs or support messages. The account gate prevents private components from mounting before loading, but the database rules are the security boundary.

The Firebase API key and web app identifiers are public SDK configuration, not server credentials. Their visibility does not grant database access. Service-account keys, provider client secrets and hosting tokens are private and must remain in protected provider settings. No Admin SDK credential has been requested for the current browser SDK design.

## Evidence and unresolved risks

The runtime dependency audit on 14 October reports no known vulnerabilities. The full audit and hosted installation still report ten development-tool entries: six high and four moderate, including transitive entries. A compatible basic-ftp development-tool patch was applied. Other development-only advisories remain, including braces with no patched compatible version reported by the registry. Do not run an automatic forced downgrade of Next.js or Firebase tools. Track advisories, assess the actual exposure and update compatible versions before release.

A requested Codex Security scan failed during tool startup and did not produce a completed assessment. The emulator, source review and dependency checks are useful evidence, but must not be described as an independent comprehensive security certification. No system can honestly promise perfect security.

Before public registration, complete abuse protection and rate/quota planning, App Check evaluation, a reviewed content security policy, retention/deletion operations, backups and a restore drill, live provider tests, and owner/provider account security. Practice state remains editable by its owner and is not authoritative grading. A future admin system must use trusted authorization. Children's registration requires a separate reviewed guardian and privacy process.

# 7. What has been verified

## Local account and database evidence

The 11 October baseline had 188 passing unit tests, including private-record validation, failed-save recovery and a reset that preserves its revisioned account record. Formatting, lint and strict TypeScript checks also passed on that baseline. The Next.js build generated 862 routes/pages. Five real Firestore emulator test cases passed, including anonymous and unverified denial, required immutable eligibility, owner CRUD and listing, cross-account denial, unknown fields/keys, oversized payloads, fake timestamps, stale revisions and injected roles.

The account browser test used local Firebase Auth and Firestore emulators with disposable example.test identities. It verified a password-free sign-in link, first-time setup, empty account records, a private note saved and recovered after reload, saved Java learning position, denial of the admin route, sign-out, refusal of a reused link, a second account with no inherited notes or progress, and returning access to the original records. The final run also checks every account navigation link and active state, local JSON downloads, no private-note writes to localStorage, a saved lesson reset and preservation of unrelated notes. It completed without page errors. The notes screen passed the included automated accessibility check.

The complete 94-case desktop/mobile run passed 85 cases and failed nine. The failures exposed missing underlines on dark-mode policy links, outdated public-entry/support expectations, two test time budgets and a collision between test artifact folders. These were corrected without removing assertions. All 14 focused desktop/mobile rechecks passed on the final build, including every previously failed scenario. Thus all 94 distinct scenarios have passing coverage across these runs; the full 94-case suite was not repeated after the final fixes. Build and HTTP smoke also pass. This evidence does not prove live cloud authentication.

## 14-15 October continuation

The final combined run on 15 October passed all 208 unit cases, including authored Python examples. The environment subset also passed all 34 cases. Both account browser tests and all five rule tests passed. The new account case verifies an actual emulator email callback preserves the chosen Java topic through first-time setup. All ten targeted desktop/mobile journeys passed in one final run, including eight public syllabuses, account-entry navigation, guest restrictions, page titles, accessibility, both themes and no-script fallback. The build generated 869 routes/pages.

The first public recheck failed three cases because two URL assertions read before client navigation completed and one accessibility scan ran before a streamed page title settled. Navigation/title waits were added while retaining the behavior and accessibility assertions. Windows Python cold imports exceeded the old five-second budget; the bounded execution allowance is now fifteen seconds with the same exact output assertions.

## The live staging test to complete

After provider setup, open the app on its exact configured origin. Create an adult test account using Google; complete setup; save a note and learning position; sign out; return and verify persistence. Repeat with a real email link, including an expired or reused link. Check delivery, spam handling, support identity and the action URL. Do not share codes in chat.

Use a second independent test account and confirm that the first account's records are absent. Test unauthorized database access directly as well as through the interface. Test save failure, conflict, sign-out with pending changes, mobile layout, dark/light themes and recovery after a disconnected network. Record the commit, configuration, rules version and results without recording personal notes or tokens.

# 8. Deployment: the order to follow

## Prepare source and hosting access

The intended repository is https://github.com/srinavyaammanabolu23-ai/Lumo. On 14 October it was visible as an empty private repository in the owner browser; the owner then changed it to public. The plugin can read its metadata but its upload attempt was denied with Resource not accessible by integration. GitHub CLI repository/workflow authorization is approved, but the owner must complete official sign-in before upload. Public visibility is not a substitute for authenticated write access. No source has yet been uploaded.

The selected Vercel owner connection created lumo in srinavyaammanabolu23-ais-projects, team_Grrzuq6Aiyja9XTPA6LY2YFo. The project ID is prj_LaURwq3ZecyV5Rm7fbfoIMCA9ANn. Deployment Protection is enabled. The stable staging hostname is lumo-staging-srinavyaammanabolu23-ai.vercel.app; it has been reserved, verified and assigned to the READY staging deployment. It opened successfully through normal owner SSO, without a protection bypass. Preview-only environment configuration uses the staging Firebase project, HTTPS, emulator mode off and hosted sign-in buttons off. Source was uploaded directly through the owner Vercel connection, excluding environment files and private test artifacts. It has not yet been uploaded to GitHub.

An initial request using a preview target returned a production target and failed during environment validation. Cancellation was attempted after it had already failed. An omitted-target retry was rejected by automatic approval review. Explicit staging requests were accepted. Hosted builds revealed public platform metadata missing from LUMO's allowlist; the check now recognizes exact reviewed public metadata names, rejects credential-like names and lists all unsupported names without logging values. Failed builds are not release evidence. The final deployment dpl_2AnZZKxCpuLgYb3WChfjnKexC59T is READY with target staging. Hosted browser review confirmed all eight syllabuses and 192 topic titles, guest restrictions, selected-topic signup/login links and four support/policy pages. Hosted sign-in controls remain disabled. Protected response headers, live OAuth, email delivery and cloud persistence are not verified. No production promotion occurred.

A limited scan of 251 publish candidates found no selected credential patterns; this is not a complete secret/history audit. Direct hosting upload included 140 build files, excluding environment files, documents and test artifacts. Before pushing, review files/history, confirm that .env.local, service-account files, test artifacts and tokens are excluded, and preserve unrelated owner work. Commit reviewed source, lockfile, rules, tests and documentation. Use a review branch and protected main branch with required CI checks. Do not reset or discard the existing dirty workspace.

## Stage before production

The protected staging deployment already uses the staging Firebase configuration and a stable reviewed HTTPS origin. Configure the public SDK fields in the correct Vercel environment and rebuild; NEXT_PUBLIC values are included at build time. Never enable the emulator flag on hosting. The exact staging host is now authorized in Firebase. Complete live staging tests before enabling hosted sign-in. Keep indexing disabled while launch gates remain open.

Create a separate production Firebase project and database once staging passes. Do not share staging learner records with production. Publish reviewed rules and provider settings, configure the production origin, verify headers and account isolation on the hosted build, and review logs for accidental personal data. Protect provider ownership with MFA and least privilege. Approve the budget and recovery plan before any paid upgrade.

## Release and rollback

Invite a small supervised adult pilot first. Confirm login success, saving, learning navigation, support handling and recovery. Monitor provider quotas and application errors without capturing private notes or sign-in codes. Record the source commit and hosting deployment used for each release. Keep a known-good prior deployment available for rollback; an app rollback does not restore deleted database records or undo schema changes. Test database recovery separately.

# 9. Support, privacy and operations

The footer now gives direct Help, Privacy, Terms and Security links using the approved visual style. Support is lumosupport01@gmail.com. Do not add social links or newsletter collection without genuine destinations and a reviewed purpose. Never imply that an unimplemented service exists.

A support report should state the page, expected result, actual result, browser and approximate time. Ask learners not to send passwords, codes, tokens, credentials or private notes. Verify account-data requests before exporting or deleting records. Do not act on an email claiming another learner's identity without verification.

Before launch, identify the legal operator, approve the complaint and data-request workflow, retention period, incident owner and recovery targets. The current informational pages openly describe unresolved arrangements and are not final legal policies. Obtain appropriate professional review for the actual launch market and audience; this guide does not settle legal obligations.

Set a regular operational review for account failures, permissions, quotas, dependency advisories and support requests. If a data exposure is suspected, preserve minimal relevant evidence, restrict the affected access, investigate scope, recover safely and follow the approved communication process. Do not publish learner information in issue trackers or screenshots.

# 10. Local development and future maintenance

Use Node 24 and npm 11 as pinned by the repository. Install with npm ci, copy .env.example to .env.local, add the public staging web configuration, and start with npm run dev. Open http://127.0.0.1:3000/. Stop or restart only the verified LUMO process. Localhost is available only on the machine running the server and is not a deployment link.

Run npm run check for formatting, lint, types and unit tests. Run npm run build and npm run test:smoke. Run npm run test:e2e for desktop/mobile journeys. Firestore rule tests require Java 21 and use npm run test:rules against the disposable demo-lumo emulator project. Run node scripts/test-accounts.mjs for the account integration test. It builds separately in .next-account-test, checks rules before browser requests, and uses disposable Auth/Firestore emulators on port 3200. It never uses owner credentials or connects to a real cloud project. Its output folder is separate from the main browser suite.

Changing the catalogue requires npm run rules:build, which regenerates the compact client key list and Firestore rule allowlist. Review the resulting diff and rerun rule and account tests before publication. A local rule-file change does not deploy it. Keep private records compatible when changing versions; design and test a migration rather than silently dropping invalid records.

The editable source for this guide is docs/OWNER_LAUNCH_GUIDE.md. scripts/build-owner-guide.py generates the PDF. After updates, render the result, inspect layout and verify extracted text. Retain dated evidence so future maintainers can distinguish implemented features from proposals.

# 11. A practical future roadmap

First finish the live staging and production gates: live provider verification, full regression results, recovery, deletion operations, support policies, hosting ownership and supervised pilot. Adding more visual features must not delay these basic protections.

Next improve multi-device conflict handling, user-visible record recovery, automated account deletion with recent identity verification, support administration with trusted roles, quota monitoring and a reviewed abuse-control design. Give each change an owner and testable acceptance criteria.

Extend learning content after independent subject review. Planned languages and DevOps roadmaps can become full courses with the same explanation, games, practice and summary structure. Add authoritative assessment or code execution only through a reviewed isolated service with limits; never execute submitted code in the app server. Real background reminders require a separate consent, delivery and operational design.

Microsoft login, additional providers, multilingual content, AI assistance and younger learners are separate releases. Review data use, provider credentials, account linking, guardian requirements, cost and failure behaviour before enabling them. Do not claim that the existing adult acknowledgement makes a children's launch ready.

# 12. Primary technical references

Firebase email-link authentication: https://firebase.google.com/docs/auth/web/email-link-auth

Firebase Google authentication: https://firebase.google.com/docs/auth/web/google-signin

Firebase Authentication limits and email quotas: https://firebase.google.com/docs/auth/limits

Firebase session persistence: https://firebase.google.com/docs/auth/web/auth-state-persistence

Firestore rule conditions and ownership: https://firebase.google.com/docs/firestore/security/rules-conditions

Firebase emulator testing: https://firebase.google.com/docs/emulator-suite

Firebase Microsoft authentication: https://firebase.google.com/docs/auth/web/microsoft-oauth

Firebase App Check: https://firebase.google.com/docs/app-check

Firebase console troubleshooting: https://firebase.google.com/support/faq/#console-troubleshoot-loading

Vercel public framework metadata: https://vercel.com/docs/environment-variables/framework-environment-variables

Vercel deployment documentation: https://vercel.com/docs/deployments

These references explain provider behaviour. The implementation and dated tests, rather than provider documentation alone, establish what this LUMO revision actually does.
