"use client";
import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Brand } from "@/components/ui";
import { useAccount } from "@/modules/account/AccountProvider";
import { getFirebase } from "@/modules/account/firebase";
import {
  accountDestination,
  accountEntryHref,
} from "@/modules/account/destination";
import {
  GoogleAuthProvider,
  signInWithPopup,
  sendSignInLinkToEmail,
} from "firebase/auth";
export function Registration({
  mode = "register",
  returnTo = "/app/dashboard",
}: {
  mode?: "register" | "login";
  returnTo?: string;
}) {
  const registering = mode === "register";
  const a = useAccount();
  const router = useRouter();
  const destination = accountDestination(returnTo);
  const [adult, setAdult] = useState(false);
  const [emailForm, setEmailForm] = useState(false);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (a.status === "ready") router.replace(destination);
  }, [a.status, router, destination]);
  async function google() {
    if (!adult) {
      setMessage("Please confirm you are 18 or over before signing in.");
      return;
    }
    setBusy(true);
    setMessage("");
    a.authorize();
    try {
      const { auth } = await getFirebase();
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      await signInWithPopup(auth, provider);
      router.replace(destination);
    } catch {
      setMessage(
        "Sign-in did not finish. Allow the Google sign-in window and try again, or use email.",
      );
    } finally {
      setBusy(false);
    }
  }
  async function sendEmail(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!adult) {
      setMessage("Please confirm you are 18 or over first.");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      const { auth } = await getFirebase();
      await sendSignInLinkToEmail(auth, email.trim(), {
        url: new URL(
          accountEntryHref("/login/email", destination),
          process.env.NEXT_PUBLIC_APP_ORIGIN ?? window.location.origin,
        ).href,
        handleCodeInApp: true,
      });
      setMessage(
        "If the request can be processed, a sign-in link will arrive in your inbox. Check spam too. Open it and confirm your email to finish.",
      );
    } catch {
      setMessage(
        "We could not send a sign-in link. Check your connection and try again later.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <main id="main-content" className="account-page">
      <div className="account-layout">
        <section className="account-story">
          <p className="marketing-kicker">
            {registering ? "YOUR FIRST CHAPTER" : "YOUR NEXT SMALL STEP"}
          </p>
          <h2>
            {registering
              ? "A little curiosity goes a long way."
              : "Your learning rhythm is waiting."}
          </h2>
          <p>
            A clear explanation. A playful challenge. A note in your own words.
            Build understanding, one concept at a time.
          </p>
          <div className="account-path">
            <span>Learn</span>
            <span>Play</span>
            <span>Remember</span>
          </div>
          <p className="marketing-caption">
            The first account pilot is for adults aged 18 or over. Younger
            learners can explore the code-free Guest Mode without creating an
            account.
          </p>
          <Link href="/guest" className="text-link">
            Try Guest Mode →
          </Link>
        </section>
        <section className="account-card">
          <Brand />
          <h1>
            {registering ? "Create your LUMO account" : "Welcome back to LUMO"}
          </h1>
          <p>
            {registering
              ? "Sign in securely, then choose your starting point."
              : "Sign in to return to your own topics, notes and progress."}
          </p>
          <label className="account-eligibility">
            <input
              type="checkbox"
              checked={adult}
              onChange={(e) => setAdult(e.target.checked)}
            />
            I am 18 or over and have read the <Link href="/terms">Terms</Link>{" "}
            and <Link href="/privacy">Privacy information</Link>.
          </label>
          <button
            className="ref-auth-button"
            disabled={
              busy ||
              !adult ||
              process.env.NEXT_PUBLIC_GOOGLE_SIGNIN_ENABLED !== "true"
            }
            onClick={() => void google()}
          >
            <span className="google-letter" aria-hidden="true">
              G
            </span>
            Continue with Google
          </button>
          <button
            className="ref-auth-button"
            disabled={busy}
            aria-expanded={emailForm}
            aria-controls="account-email"
            onClick={() => setEmailForm(!emailForm)}
          >
            <span aria-hidden="true">✉</span>Continue with Email
          </button>
          {emailForm && (
            <form
              id="account-email"
              className="account-email"
              onSubmit={sendEmail}
            >
              <p>
                We’ll send a secure sign-in link. No password is needed. You’ll
                confirm this email again when opening the link.
              </p>
              <label htmlFor="account-email-address">Email address</label>
              <input
                id="account-email-address"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                className="button"
                disabled={
                  busy ||
                  !adult ||
                  process.env.NEXT_PUBLIC_EMAIL_SIGNIN_ENABLED !== "true"
                }
              >
                {busy ? "Please wait…" : "Send sign-in link"}
              </button>
              {process.env.NEXT_PUBLIC_EMAIL_SIGNIN_ENABLED !== "true" && (
                <p>
                  Email sign-in is being configured. Please check back shortly.
                </p>
              )}
            </form>
          )}
          <p role="status">{message}</p>
          {process.env.NEXT_PUBLIC_GOOGLE_SIGNIN_ENABLED !== "true" &&
            process.env.NEXT_PUBLIC_EMAIL_SIGNIN_ENABLED !== "true" && (
              <p>
                Account sign-in is being configured. Guest Mode is available
                while we finish setup.
              </p>
            )}
          <p>
            {registering ? "Already have an account?" : "New to LUMO?"}{" "}
            <Link
              className="text-link"
              href={accountEntryHref(
                registering ? "/login" : "/register",
                destination,
              )}
            >
              {registering ? "Log in" : "Create an account"}
            </Link>
          </p>
          <p className="marketing-caption">
            New learners complete a short profile setup. Returning learners go
            to their existing workspace. Sign-in lasts for this browser session;
            sign out on shared devices.
          </p>
        </section>
      </div>
      <Link className="back-link" href="/">
        ← Back to LUMO
      </Link>
    </main>
  );
}
