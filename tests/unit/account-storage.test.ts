import { describe, it, expect, vi } from "vitest";
import {
  createAccountStorage,
  setAccountStorage,
} from "../../src/modules/account/storage";
import {
  createLessonStore,
  freshProgress,
} from "../../src/modules/curriculum/progress";
describe("private account write queue", () => {
  it("resets an account lesson without deleting its revisioned cloud document", async () => {
    const key = "lumo.lesson.java.variables.v1";
    const write = vi.fn(async () => {});
    const storage = createAccountStorage(
      {
        [key]: JSON.stringify({ ...freshProgress(), overview: true, stage: 1 }),
      },
      write,
    );
    vi.stubGlobal("window", {
      location: { pathname: "/app/learn/java/variables" },
      dispatchEvent: vi.fn(),
    });
    setAccountStorage(storage);
    try {
      const lesson = createLessonStore("variables", "java");
      lesson.hydrate();
      expect(lesson.getSnapshot().record.stage).toBe(1);
      lesson.reset();
      await storage.flush();
      expect(write).toHaveBeenCalledWith(key, JSON.stringify(freshProgress()));
      expect(storage.getItem(key)).not.toBeNull();
      expect(lesson.getSnapshot().record.overview).toBe(false);
    } finally {
      storage.close();
      setAccountStorage(null);
      vi.unstubAllGlobals();
    }
  });
  it("keeps account data in memory and reports unsaved changes until acknowledged", async () => {
    const writes: Array<[string, string | null]> = [];
    const store = createAccountStorage({}, async (k, v) => {
      writes.push([k, v]);
    });
    store.setItem("notes", "one");
    store.setItem("notes", "two");
    expect(store.status()).toBe("saving");
    await store.flush();
    expect(writes).toEqual([["notes", "two"]]);
    expect(store.status()).toBe("saved");
    store.close();
    expect(() => store.getItem("notes")).toThrow("closed");
  });
  it("retains failed changes for an explicit retry instead of claiming they were saved", async () => {
    const write = vi
      .fn()
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValue(undefined);
    const store = createAccountStorage({}, write);
    store.setItem("notes", "keep this");
    await store.flush();
    expect(store.status()).toBe("error");
    expect(store.getItem("notes")).toBe("keep this");
    expect(store.exportData()).toEqual({
      records: { notes: "keep this" },
      unsavedKeys: ["notes"],
    });
    await store.flush();
    expect(store.status()).toBe("saved");
    expect(write).toHaveBeenCalledTimes(2);
    store.close();
  });
  it("serializes updates during a slow write and drops queued data when the account closes", async () => {
    let finish!: () => void;
    const writes: string[] = [];
    const store = createAccountStorage({}, async (_k, v) => {
      writes.push(v!);
      if (writes.length === 1)
        await new Promise<void>((r) => {
          finish = r;
        });
    });
    store.setItem("notes", "first");
    const waiting = store.flush();
    store.setItem("notes", "latest");
    finish();
    await waiting;
    expect(writes).toEqual(["first", "latest"]);
    store.setItem("notes", "must not reach another account");
    store.close();
    await store.flush();
    expect(writes).toHaveLength(2);
    const other = createAccountStorage({}, async () => {});
    expect(other.getItem("notes")).toBeNull();
    other.close();
  });
});
