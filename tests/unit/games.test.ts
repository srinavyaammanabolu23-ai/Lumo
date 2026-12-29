import { afterEach, describe, expect, it, vi } from "vitest";
import {
  createGameStore,
  freshGameProgress,
  parseGameProgress,
} from "../../src/modules/games/progress";
describe("standalone game progress", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("can restore game completion without an overview prerequisite", () => {
    expect(
      parseGameProgress(
        JSON.stringify({
          version: 1,
          completed: [true, false, true],
          overview: false,
          notes: "discard",
        }),
      ),
    ).toEqual({ version: 1, completed: [true, false, true] });
    expect(parseGameProgress(null)).toEqual(freshGameProgress());
  });
  it("rejects corrupt, oversized, unsupported and malformed records", () => {
    for (const raw of [
      "corrupt",
      "null",
      "x".repeat(1025),
      '{"version":2,"completed":[true,false,false]}',
      '{"version":1,"completed":[true]}',
      '{"version":1,"completed":[true,"yes",false]}',
    ])
      expect(() => parseGameProgress(raw)).toThrow();
  });
  it("persists three game flags without changing a lesson or another topic", () => {
    const memory = new Map([
      ["lumo.lesson.python.preview-variables.v1", "lesson untouched"],
      ["lumo.games.python.strings.v1", "other topic"],
    ]);
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => memory.set(key, value),
    });
    const store = createGameStore("variables");
    store.hydrate();
    store.setPassed(2, true);
    store.setPassed(0, true);
    store.setPassed(2, false);
    const restored = createGameStore("variables");
    restored.hydrate();
    expect(restored.getSnapshot().record.completed).toEqual([
      true,
      false,
      false,
    ]);
    expect(memory.get("lumo.lesson.python.preview-variables.v1")).toBe(
      "lesson untouched",
    );
    expect(memory.get("lumo.games.python.strings.v1")).toBe("other topic");
  });
  it("recovers corrupt game progress and reports the fresh start", () => {
    const setItem = vi.fn();
    vi.stubGlobal("localStorage", { getItem: () => "corrupt", setItem });
    const store = createGameStore("variables");
    store.hydrate();
    expect(store.getSnapshot()).toEqual({
      record: freshGameProgress(),
      status: "saved",
      recovered: true,
    });
    expect(setItem).toHaveBeenCalledWith(
      "lumo.games.python.variables.v1",
      JSON.stringify(freshGameProgress()),
    );
  });
  it("retains valid readable game progress if writes are blocked", () => {
    vi.stubGlobal("localStorage", {
      getItem: () =>
        JSON.stringify({ version: 1, completed: [true, false, false] }),
      setItem: () => {
        throw new Error("Quota");
      },
    });
    const store = createGameStore("variables");
    store.hydrate();
    store.setPassed(1, true);
    expect(store.getSnapshot().status).toBe("session");
    expect(store.getSnapshot().record.completed).toEqual([true, true, false]);
  });
  it("stays usable when storage reads are blocked and rejects invalid game indices", () => {
    vi.stubGlobal("localStorage", {
      getItem: () => {
        throw new Error("Blocked");
      },
      setItem: () => {
        throw new Error("Blocked");
      },
    });
    const store = createGameStore("variables");
    store.setPassed(0, true);
    store.hydrate();
    for (const index of [-1, 3, 1.5, NaN]) store.setPassed(index, true);
    expect(store.getSnapshot().record).toEqual(freshGameProgress());
    store.setPassed(0, true);
    expect(store.getSnapshot().status).toBe("session");
    expect(store.getSnapshot().record.completed[0]).toBe(true);
  });
});
