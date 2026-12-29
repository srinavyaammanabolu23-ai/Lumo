"use client";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Brand } from "@/components/ui";
import {
  cleanName,
  validName,
  levels,
  subjects,
  type PreviewProfile,
} from "./profile";
import { usePreviewProfile, savePreviewProfile } from "./usePreviewProfile";
import { useAccount } from "@/modules/account/AccountProvider";
import { accountDestination } from "@/modules/account/destination";
export function Onboarding({
  returnTo = "/app/dashboard",
}: {
  returnTo?: string;
}) {
  const existing = usePreviewProfile();
  const account = useAccount();
  const router = useRouter();
  const [draftName, setName] = useState<string>();
  const [draftSubject, setSubject] = useState<string>();
  const [draftLevel, setLevel] = useState<string>();
  const name = draftName ?? existing?.name ?? "";
  const subject = draftSubject ?? existing?.subject ?? subjects[0];
  const level = draftLevel ?? existing?.level ?? levels[0];
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validName(name)) {
      setError(
        "Use a display name of 2–40 characters, without markup or control characters.",
      );
      return;
    }
    const profile: PreviewProfile = {
      version: 1,
      name: cleanName(name),
      subject,
      level,
      seenDashboard: existing?.seenDashboard ?? false,
    };
    if (!savePreviewProfile(profile)) {
      setError(
        "Your preferences could not be saved. Keep this page open and try again.",
      );
      return;
    }
    await account.storage?.flush();
    if (account.storage?.status() !== "saved") {
      setError(
        "Your profile has not reached the database. Keep this page open and retry saving.",
      );
      return;
    }
    router.push(accountDestination(returnTo));
  }
  return (
    <main id="main-content" className="account-page">
      <div className="ref-preview-banner">
        <strong>Your account · Choose your starting point</strong>
      </div>
      <section className="account-card">
        <Brand />
        <p className="marketing-kicker">A SPACE THAT FEELS LIKE YOURS</p>
        <h1>Let’s make a start.</h1>
        <p>
          A nickname is fine. Choose a starting point; you can explore every
          subject.
        </p>
        <form onSubmit={submit} className="account-form">
          <label htmlFor="display-name">What should we call you?</label>
          <input
            id="display-name"
            autoComplete="nickname"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={40}
            minLength={2}
            required
            aria-describedby="name-help setup-error"
          />
          <p id="name-help" className="marketing-caption">
            Display name only. No legal name, phone number or date of birth
            needed.
          </p>
          <label htmlFor="learning-level">Your starting point (optional)</label>
          <select
            id="learning-level"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
          >
            {levels.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
          <label htmlFor="learning-subject">
            A subject you’re curious about (optional)
          </label>
          <select
            id="learning-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          >
            {subjects.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
          <p id="setup-error" role="status">
            {error}
          </p>
          <button className="button" type="submit">
            Open my learning workspace →
          </button>
        </form>
        <p className="marketing-caption">
          These preferences are saved privately to your account. You can change
          them later; they do not restrict your learning paths.
        </p>
      </section>
    </main>
  );
}
