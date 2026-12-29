# Authentication - implemented account flow

Reviewed 15 October 2026. Firebase replaces the historical Supabase proposal for the current implementation.

Public routes `/login` and `/register` use the Firebase browser SDK. Launch methods are Google and password-free email links. Microsoft is deferred until a separate Microsoft application registration and callback review. There is no custom password database. New verified users complete `/onboarding`; returning users enter their selected internal destination or `/app/dashboard`. Nickname and optional learning preferences are saved privately in Firestore. The first pilot requires an explicit 18+ acknowledgement; it is not age verification.

Firebase session persistence lasts for the browser session. Firestore uses memory caching. The account workspace mounts only after identity, eligibility and account records load. A client gate controls navigation; deployed Firestore rules independently control data access. Public HTML does not include personal learning records. The UI never substitutes mock records when cloud access fails.

Email-link completion asks for the original email again and never trusts an email in a URL. It rejects invalid or reused links. The completion route uses no-referrer and no-store headers. Authentication codes must never be added to documentation, analytics, logs or support messages. Google requests account selection. Logout flushes writes, refuses to discard pending changes, then clears mounted state with a new document.

The isolated `/preview` namespace retains prior browser-local design work, clearly labels it and is disabled when LUMO_ENV is production. No automatic preview import is implemented. Never use local profile records or editable practice scores as identity, admin rights or certified achievement.

Cloud status and release gates are recorded in `ACCOUNT_INTEGRATION_REVIEW.md`. A successful emulator test is not a live OAuth or email delivery test. Before release, verify both providers on the exact hosted domain, signed-out denials, account isolation and recovery. Protect owner/provider accounts with MFA and least privilege. Do not share service-account keys or hosting tokens in chat.

## Verified staging configuration

Google and Firebase email-link providers are configured in lumo-staging-1bb80. Email/Password must be enabled at the provider level for email links; LUMO has no password form. Localhost, 127.0.0.1 and lumo-staging-srinavyaammanabolu23-ai.vercel.app are authorized. Local staging controls are enabled for owner testing; hosted controls remain off. Live Google consent, email delivery and private cloud persistence are still unverified. No production project or paid upgrade exists. Spark email-link sends are limited to five per day.

A bounded internal /app destination carries course/topic selection through login, registration, email completion and onboarding. External, encoded, unsupported and admin targets fall back to dashboard. See LAUNCH_REVIEW_2026-10-15.md for dated evidence and launch gates.
