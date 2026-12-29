import type { AccountStorage } from "./storage";
/** A user-initiated local download; nothing is uploaded or sent to support. */
export function downloadAccountCopy(storage: AccountStorage) {
  const copy = {
    version: 1,
    exportedAt: new Date().toISOString(),
    ...storage.exportData(),
  };
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(copy, null, 2)], { type: "application/json" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "lumo-learning-copy.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
