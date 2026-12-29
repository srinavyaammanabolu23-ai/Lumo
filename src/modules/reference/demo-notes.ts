import { learnerStorage, isAccountPath } from "@/modules/account/storage";
export type DemoNote = {
  id: string;
  title: string;
  text: string;
  date: string;
};
const initialNotes: DemoNote[] = [
  {
    id: "loops",
    title: "Loops Summary",
    text: "for loops, while loops, break, continue…",
    date: "2026-10-01",
  },
  {
    id: "lists",
    title: "List Methods",
    text: "append, remove, pop…",
    date: "2026-09-28",
  },
  {
    id: "mistakes",
    title: "Important Mistakes",
    text: "Common errors in loops",
    date: "2026-09-25",
  },
  {
    id: "functions",
    title: "Functions",
    text: "Parameters, return values…",
    date: "2026-09-20",
  },
];
export function createDemoNotesStore() {
  const key = "lumo.preview.notes.v1";
  const initial = {
    notes: isAccountPath() ? [] : initialNotes,
    status: "loading",
  };
  let snapshot = initial;
  let hydrated = false;
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((listener) => listener());
  return {
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getSnapshot: () => snapshot,
    getServerSnapshot: () => initial,
    hydrate() {
      if (hydrated) return;
      hydrated = true;
      let notes = isAccountPath() ? [] : initialNotes;
      try {
        const raw = learnerStorage.getItem(key);
        if (raw && raw.length < 512000) {
          const parsed: unknown = JSON.parse(raw);
          if (Array.isArray(parsed))
            notes = parsed
              .slice(0, 20)
              .filter(
                (n): n is DemoNote =>
                  !!n &&
                  typeof n === "object" &&
                  typeof n.id === "string" &&
                  typeof n.title === "string" &&
                  typeof n.text === "string" &&
                  typeof n.date === "string",
              )
              .map((n) => ({
                id: n.id.slice(0, 60),
                title: n.title.slice(0, 80),
                text: n.text.slice(0, 4000),
                date: /^\d{4}-\d{2}-\d{2}$/.test(n.date)
                  ? n.date
                  : "2026-10-01",
              }));
        }
      } catch {
        /* Recover to the clearly labelled illustrative notes. */
      }
      try {
        learnerStorage.setItem(key, JSON.stringify(notes));
        snapshot = {
          notes,
          status: isAccountPath()
            ? "Changes are queued for your private account"
            : "Saved in this browser",
        };
      } catch {
        snapshot = { notes, status: "Session only — storage unavailable" };
      }
      emit();
    },
    update(notes: DemoNote[]) {
      const bounded = notes.slice(0, 20);
      let status: string;
      try {
        learnerStorage.setItem(key, JSON.stringify(bounded));
        status = isAccountPath()
          ? "Changes are queued for your private account"
          : "Saved in this browser";
      } catch {
        status = "Session only — storage unavailable";
      }
      snapshot = { notes: bounded, status };
      emit();
    },
  };
}
