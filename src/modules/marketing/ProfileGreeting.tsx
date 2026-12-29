"use client";
import { learnerStorage } from "@/modules/account/storage";

import { useEffect, useState, useSyncExternalStore } from "react";
import { greeting, parseProfile, profileKey } from "./profile";
import Link from "@/modules/account/AppLink";
import { usePreviewProfile } from "./usePreviewProfile";
function createGreetingStore() {
  const initial = {
    title: "Hello, curious mind!",
    detail: "Choose a small idea to begin.",
  };
  let snapshot = initial;
  let initialized = false;
  const listeners = new Set<() => void>();
  return {
    getSnapshot: () => snapshot,
    getServerSnapshot: () => initial,
    subscribe(fn: () => void) {
      listeners.add(fn);
      return () => {
        listeners.delete(fn);
      };
    },
    hydrate() {
      if (initialized) return;
      initialized = true;
      try {
        const profile = parseProfile(learnerStorage.getItem(profileKey));
        if (profile) {
          snapshot = greeting(
            profile.name,
            !profile.seenDashboard,
            new Date().getHours(),
          );
          learnerStorage.setItem(
            profileKey,
            JSON.stringify({ ...profile, seenDashboard: true }),
          );
        }
      } catch {
        /* An unavailable device store must not block the workspace. */
      }
      listeners.forEach((fn) => fn());
    },
  };
}
export function ProfileGreeting() {
  const [store] = useState(createGreetingStore);
  const message = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );
  useEffect(() => store.hydrate(), [store]);
  return (
    <>
      <h1>{message.title}</h1>
      <p>{message.detail}</p>
    </>
  );
}
export function LearningPreferencesPreview() {
  const profile = usePreviewProfile();
  if (!profile) return null;
  return (
    <div className="ref-card">
      <h2>Your starting point</h2>
      <p>
        {profile.level} ·{" "}
        {profile.subject === "Not sure yet"
          ? "Explore any subject"
          : `Curious about ${profile.subject}`}
      </p>
      <Link className="text-link" href="/onboarding">
        Edit learning preferences →
      </Link>
      <p className="ref-caption">
        Your preferences do not restrict your learning paths.
      </p>
    </div>
  );
}
