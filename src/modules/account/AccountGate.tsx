"use client";
import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { accountEntryHref } from "./destination";
import { useAccount } from "./AccountProvider";
import { downloadAccountCopy } from "./export";
import { parseProfile, profileKey } from "@/modules/marketing/profile";
import { PlannerNotifications } from "@/modules/workspace/Planner";
export function AccountGate({
  children,
  setup = false,
  returnTo,
}: {
  children: ReactNode;
  setup?: boolean;
  returnTo?: string;
}) {
  const a = useAccount();
  const router = useRouter();
  const pathname = usePathname();
  const profile = a.storage
    ? parseProfile(a.storage.getItem(profileKey))
    : null;
  useEffect(() => {
    if (
      !process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ||
      a.status === "signed-out"
    )
      router.replace(accountEntryHref("/login", returnTo ?? pathname));
    else if (a.status === "ready" && !setup && !profile)
      router.replace(accountEntryHref("/onboarding", pathname));
  }, [a.status, setup, profile, router, pathname, returnTo]);
  if (a.status === "error")
    return (
      <main id="main-content" className="account-page">
        <section className="account-card">
          <h1>Your workspace is unavailable</h1>
          <p role="alert">{a.error}</p>
          <button className="button" onClick={a.retry}>
            Try again
          </button>
          <Link className="text-link" href="/help">
            Contact support
          </Link>
          <Logout />
        </section>
      </main>
    );
  if (a.status === "eligibility")
    return (
      <main id="main-content" className="account-page">
        <section className="account-card">
          <h1>The first LUMO pilot is for adults</h1>
          <p>
            Accounts are currently for learners aged 18 or over. This
            acknowledgement is not proof of age.
          </p>
          <button className="button" onClick={a.authorize}>
            I am 18 or over; continue
          </button>
          <Logout />
        </section>
      </main>
    );
  if (a.status !== "ready" || (!setup && !profile))
    return (
      <main id="main-content" className="account-page">
        <p role="status">Opening your private learning workspace…</p>
      </main>
    );
  return (
    <div key={a.user!.uid}>
      <PlannerNotifications />
      <div className="ref-preview-banner" role="status">
        <strong>
          {a.saving === "saving"
            ? "Saving your changes…"
            : a.saving === "error"
              ? "Changes are not saved. Keep this tab open and retry."
              : "Private account · Changes saved"}
        </strong>
        {a.saving === "error" && (
          <>
            <button onClick={() => void a.storage?.flush()}>
              Retry saving
            </button>
            <button onClick={() => a.storage && downloadAccountCopy(a.storage)}>
              Download a copy
            </button>
            <span>
              If another device changed this record, keep a copy before
              reloading.
            </span>
          </>
        )}
        <Logout />
      </div>
      {children}
    </div>
  );
}
export function Logout() {
  const a = useAccount();
  return (
    <button
      className="text-button"
      onClick={() =>
        void a
          .logout()
          .catch(() =>
            window.alert(
              "Some changes are not saved. Please retry saving before signing out.",
            ),
          )
      }
    >
      Sign out
    </button>
  );
}
