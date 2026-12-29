"use client";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { isSignInWithEmailLink, signInWithEmailLink } from "firebase/auth";
import { getFirebase } from "./firebase";
import { useAccount } from "./AccountProvider";
import { accountDestination, accountEntryHref } from "./destination";
export function EmailSignIn({
  returnTo = "/app/dashboard",
}: {
  returnTo?: string;
}) {
  const [email, setEmail] = useState("");
  const [adult, setAdult] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const a = useAccount();
  const router = useRouter();
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!adult) return;
    setBusy(true);
    setError("");
    try {
      const { auth } = await getFirebase();
      if (!isSignInWithEmailLink(auth, window.location.href))
        throw new Error("Invalid link");
      a.authorize();
      await signInWithEmailLink(auth, email.trim(), window.location.href);
      router.replace(accountDestination(returnTo));
    } catch {
      setError(
        "This sign-in link could not be used. Confirm the original email, or request a new link. Links expire and can only be used once.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <main id="main-content" className="account-page">
      <section className="account-card">
        <h1>Finish signing in</h1>
        <p>
          Enter the email address that received this link. It is not taken from
          the URL or saved separately by LUMO.
        </p>
        <form className="account-form" onSubmit={submit}>
          <label htmlFor="finish-email">Email address</label>
          <input
            id="finish-email"
            required
            type="email"
            autoComplete="email"
            maxLength={254}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label className="account-eligibility">
            <input
              required
              type="checkbox"
              checked={adult}
              onChange={(e) => setAdult(e.target.checked)}
            />
            I am 18 or over and have read LUMO’s{" "}
            <Link href="/terms">Terms</Link> and{" "}
            <Link href="/privacy">Privacy information</Link>.
          </label>
          <button className="button" disabled={busy || !adult}>
            Finish sign-in →
          </button>
        </form>
        <p role="status">{error}</p>
        <Link href={accountEntryHref("/login", returnTo)}>
          Request a new link
        </Link>
      </section>
    </main>
  );
}
