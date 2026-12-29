"use client";
import Link from "next/link";
import { PreviewFrame } from "@/modules/reference/Preview";
import { ThemePreference } from "@/modules/workspace/preferences";
import { NotificationPreference } from "@/modules/workspace/Planner";
import { usePreviewProfile } from "@/modules/marketing/usePreviewProfile";
import { useAccount } from "./AccountProvider";
import { downloadAccountCopy } from "./export";
export function AccountSettings() {
  const a = useAccount();
  const p = usePreviewProfile();
  return (
    <PreviewFrame screen="settings">
      <h1>Profile & Settings</h1>
      <section className="ref-card">
        <h2>{p?.name ?? "Your profile"}</h2>
        <p>{a.user?.email}</p>
        <p>
          Verified identity is managed by Firebase Authentication. Your email is
          not copied into learning records.
        </p>
        <Link className="button button-secondary" href="/onboarding">
          Edit profile and learning preferences
        </Link>
        <section className="ref-settings-section">
          <h2>Appearance</h2>
          <ThemePreference />
        </section>
        <section className="ref-settings-section">
          <h2>Notifications</h2>
          <NotificationPreference />
          <p>
            Reminders appear while LUMO is open. Background email and push
            reminders are not available yet.
          </p>
        </section>
        <section className="ref-settings-section">
          <h2>Your data</h2>
          <p>
            Your notes, planner and learning activity are private to this
            account. Progress and badges describe practice completed; they are
            not qualifications or verified assessment results.
          </p>
          <p>
            Download your learning records and any unsaved changes as a local
            JSON file. Store it safely; it may contain your private notes.
          </p>
          <button
            className="button button-secondary"
            onClick={() => a.storage && downloadAccountCopy(a.storage)}
          >
            Download my learning data
          </button>
          <p>
            For a full account-data request or account deletion, contact{" "}
            <a href="mailto:lumosupport01@gmail.com">lumosupport01@gmail.com</a>{" "}
            from your account email. We will verify the request before making
            changes.
          </p>
          <Link href="/privacy">Read the privacy information →</Link>
        </section>
      </section>
    </PreviewFrame>
  );
}
