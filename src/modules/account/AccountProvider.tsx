"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { User } from "firebase/auth";
import {
  createAccountStorage,
  setAccountStorage,
  type AccountStorage,
} from "./storage";
import { policyVersion, validateState } from "./schema";
type Account = {
  user: User | null;
  status: "loading" | "signed-out" | "eligibility" | "ready" | "error";
  error: string;
  saving: "saved" | "saving" | "error";
  storage: AccountStorage | null;
};
const initial: Account = {
  user: null,
  status: "loading",
  error: "",
  saving: "saved",
  storage: null,
};
const Context = createContext<
  | (Account & {
      authorize: () => void;
      retry: () => void;
      logout: () => Promise<void>;
    })
  | null
>(null);
let eligibilityAcknowledged = false;
export function AccountProvider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState(initial);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => {
      if (account.storage && account.storage.status() !== "saved") {
        event.preventDefault();
        event.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [account.storage]);
  useEffect(() => {
    let stopped = false;
    let generation = 0;
    let storage: AccountStorage | null = null;
    let unsubscribe: (() => void) | undefined;
    import("./firebase")
      .then(async ({ getFirebase }) => {
        const [{ auth, db }, { onAuthStateChanged }, fs] = await Promise.all([
          getFirebase(),
          import("firebase/auth"),
          import("firebase/firestore"),
        ]);
        if (stopped) return;
        unsubscribe = onAuthStateChanged(auth, async (user) => {
          const current = ++generation;
          storage?.close();
          storage = null;
          setAccountStorage(null);
          if (!user) {
            setAccount({ ...initial, status: "signed-out" });
            return;
          }
          setAccount({ ...initial, user });
          try {
            if (!user.emailVerified)
              throw new Error(
                "Verify your email before opening your workspace.",
              );
            const consentRef = fs.doc(
              db,
              "users",
              user.uid,
              "policy",
              "adult-pilot",
            );
            const consent = await fs.getDocFromServer(consentRef);
            if (stopped || current !== generation) return;
            if (!consent.exists()) {
              if (!eligibilityAcknowledged) {
                setAccount({ ...initial, user, status: "eligibility" });
                return;
              }
              await fs.setDoc(consentRef, {
                version: policyVersion,
                adult: true,
                acceptedAt: fs.serverTimestamp(),
              });
            }
            const documents = await fs.getDocsFromServer(
              fs.collection(db, "users", user.uid, "state"),
            );
            if (stopped || current !== generation) return;
            const data: Record<string, string> = {};
            const revisions = new Map<string, number>();
            documents.forEach((d) => {
              const v = d.data();
              data[d.id] = validateState(d.id, v.value);
              if (!Number.isSafeInteger(v.revision) || v.revision < 1)
                throw new Error("Invalid record revision");
              revisions.set(d.id, v.revision);
            });
            storage = createAccountStorage(
              data,
              async (key, value) => {
                if (
                  auth.currentUser?.uid !== user.uid ||
                  stopped ||
                  current !== generation
                )
                  throw new Error("Account changed");
                const reference = fs.doc(db, "users", user.uid, "state", key);
                const expected = revisions.get(key) ?? 0;
                await fs.runTransaction(db, async (transaction) => {
                  const latest = await transaction.get(reference);
                  if (
                    (latest.exists() ? latest.data().revision : 0) !== expected
                  )
                    throw new Error(
                      "This record changed in another tab or device; preserve your draft before reloading.",
                    );
                  if (value === null) transaction.delete(reference);
                  else
                    transaction.set(reference, {
                      version: 1,
                      revision: expected + 1,
                      value: validateState(key, value),
                      updatedAt: fs.serverTimestamp(),
                    });
                });
                if (value === null) revisions.delete(key);
                else revisions.set(key, expected + 1);
              },
              () => {
                if (!stopped && current === generation && storage) {
                  // React may evaluate this updater after logout closes the store.
                  // Capture the result now and reject updates for an older identity.
                  const source = storage;
                  const saving = source.status();
                  setAccount((a) =>
                    a.storage === source ? { ...a, saving } : a,
                  );
                }
              },
            );
            setAccountStorage(storage);
            eligibilityAcknowledged = false;
            setAccount({ ...initial, user, status: "ready", storage });
          } catch {
            if (!stopped && current === generation)
              setAccount({
                ...initial,
                user,
                status: "error",
                error:
                  "Your private workspace could not be loaded. Check your connection or contact support. No preview data has been substituted.",
              });
          }
        });
      })
      .catch(() => {
        if (!stopped)
          setAccount({
            ...initial,
            status: "error",
            error:
              "Account services are not available. Please contact support or try Guest Mode.",
          });
      });
    return () => {
      stopped = true;
      generation++;
      unsubscribe?.();
      storage?.close();
      setAccountStorage(null);
    };
  }, [revision]);
  async function logout() {
    if (account.storage && account.storage.status() !== "saved") {
      await account.storage?.flush();
      if (account.storage?.status() !== "saved")
        throw new Error(
          "Some changes are not saved. Retry saving before signing out.",
        );
    }
    const [{ getFirebase }, { signOut }] = await Promise.all([
      import("./firebase"),
      import("firebase/auth"),
    ]);
    const { auth } = await getFirebase();
    await signOut(auth);
    // A new document also discards mounted stores, drafts, reminders and account caches.
    window.location.replace("/login");
  }
  return (
    <Context.Provider
      value={{
        ...account,
        authorize: () => {
          eligibilityAcknowledged = true;
          if (account.status === "eligibility") {
            setAccount(initial);
            setRevision((v) => v + 1);
          }
        },
        retry: () => {
          setAccount(initial);
          setRevision((v) => v + 1);
        },
        logout,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useAccount() {
  const value = useContext(Context);
  if (!value) throw new Error("Account provider missing");
  return value;
}
