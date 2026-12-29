/** Browser-only, memory-backed account storage. Never mirrors private data into localStorage. */
export type CloudWriter = (key: string, value: string | null) => Promise<void>;
export function createAccountStorage(
  initial: Record<string, string>,
  write: CloudWriter,
  changed: () => void = () => {},
) {
  const data = new Map(Object.entries(initial));
  const pending = new Map<string, string | null>();
  let active = true;
  let running: Promise<void> | null = null;
  let failed = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  async function flush() {
    clearTimeout(timer);
    if (running) return running;
    running = (async () => {
      failed = false;
      changed();
      while (active && pending.size) {
        const [key, value] = pending.entries().next().value!;
        try {
          await write(key, value);
        } catch {
          failed = true;
          changed();
          return;
        }
        if (!active) return;
        if (pending.get(key) === value) pending.delete(key);
        changed();
      }
    })();
    try {
      await running;
    } finally {
      running = null;
      changed();
    }
  }
  return {
    getItem(key: string) {
      if (!active) throw new Error("Account storage closed");
      return data.get(key) ?? null;
    },
    setItem(key: string, value: string) {
      if (!active || value.length > 524288)
        throw new Error("Account storage unavailable or record too large");
      if (data.get(key) === value) return;
      data.set(key, value);
      pending.set(key, value);
      changed();
      clearTimeout(timer);
      timer = setTimeout(() => void flush(), 350);
    },
    removeItem(key: string) {
      if (!active) throw new Error("Account storage closed");
      data.delete(key);
      pending.set(key, null);
      changed();
      clearTimeout(timer);
      timer = setTimeout(() => void flush(), 350);
    },
    flush,
    exportData() {
      if (!active) throw new Error("Account storage closed");
      return {
        records: Object.fromEntries(data),
        unsavedKeys: [...pending.keys()],
      };
    },
    status: () =>
      failed
        ? ("error" as const)
        : pending.size
          ? ("saving" as const)
          : ("saved" as const),
    close() {
      clearTimeout(timer);
      active = false;
      data.clear();
      pending.clear();
      changed();
    },
  };
}
export type AccountStorage = ReturnType<typeof createAccountStorage>;
// This pointer is assigned only in a browser effect, never from an SSR request.
let accountStorage: AccountStorage | null = null;
export function setAccountStorage(value: AccountStorage | null) {
  accountStorage = value;
}
export function isAccountPath() {
  return (
    typeof window !== "undefined" &&
    (window.location.pathname.startsWith("/app/") ||
      window.location.pathname === "/onboarding")
  );
}
export const learnerStorage = {
  getItem(key: string) {
    if (!isAccountPath()) return localStorage.getItem(key);
    if (!accountStorage)
      throw new Error("Sign in and load your workspace first");
    return accountStorage.getItem(key);
  },
  setItem(key: string, value: string) {
    if (!isAccountPath()) return localStorage.setItem(key, value);
    if (!accountStorage)
      throw new Error("Sign in and load your workspace first");
    accountStorage.setItem(key, value);
  },
  removeItem(key: string) {
    if (!isAccountPath()) return localStorage.removeItem(key);
    if (!accountStorage)
      throw new Error("Sign in and load your workspace first");
    accountStorage.removeItem(key);
  },
};
