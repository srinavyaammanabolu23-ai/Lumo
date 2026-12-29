"use client";
import { learnerStorage } from "@/modules/account/storage";

import { useEffect, useState, useSyncExternalStore } from "react";
import { parseProfile, profileKey, type PreviewProfile } from "./profile";
const changeEvent = "lumo.preview-profile.changed";
function createStore() {
  let snapshot: PreviewProfile | null = null;
  const listeners = new Set<() => void>();
  function hydrate() {
    try {
      snapshot = parseProfile(learnerStorage.getItem(profileKey));
    } catch {
      snapshot = null;
    }
    listeners.forEach((fn) => fn());
  }
  return {
    getSnapshot: () => snapshot,
    getServerSnapshot: () => null,
    hydrate,
    subscribe(fn: () => void) {
      listeners.add(fn);
      window.addEventListener("storage", hydrate);
      window.addEventListener(changeEvent, hydrate);
      return () => {
        listeners.delete(fn);
        window.removeEventListener("storage", hydrate);
        window.removeEventListener(changeEvent, hydrate);
      };
    },
  };
}
export function usePreviewProfile() {
  const [store] = useState(createStore);
  const profile = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );
  useEffect(() => store.hydrate(), [store]);
  return profile;
}
export function savePreviewProfile(profile: PreviewProfile): boolean {
  const validated = parseProfile(JSON.stringify(profile));
  if (!validated) return false;
  try {
    learnerStorage.setItem(profileKey, JSON.stringify(validated));
    window.dispatchEvent(new Event(changeEvent));
    return true;
  } catch {
    return false;
  }
}
export function PreviewInitial() {
  const profile = usePreviewProfile();
  return profile?.name.slice(0, 1) ?? "R";
}
