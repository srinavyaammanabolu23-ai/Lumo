import { describe, expect, it } from "vitest";
import {
  cleanName,
  validName,
  parseProfile,
  greeting,
} from "../../src/modules/marketing/profile";
describe("device-only preview profile", () => {
  const profile = {
    version: 1,
    name: "Navya",
    subject: "Python",
    level: "New to programming",
    seenDashboard: false,
  };
  it("retains only the intended fields and normalizes names", () => {
    expect(cleanName("  Sri   Navya ")).toBe("Sri Navya");
    expect(
      parseProfile(
        JSON.stringify({
          ...profile,
          email: "must-not-be-retained@example.test",
          admin: true,
        }),
      ),
    ).toEqual(profile);
    expect(validName("నవ్య")).toBe(true);
  });
  it("rejects malformed, oversized, control-character and unsupported records", () => {
    for (const raw of [
      null,
      "{",
      "null",
      "[]",
      "x".repeat(1001),
      JSON.stringify({ ...profile, version: 2 }),
      JSON.stringify({ ...profile, subject: "Unknown" }),
      JSON.stringify({ ...profile, seenDashboard: "yes" }),
      JSON.stringify({ ...profile, name: "<script>" }),
      JSON.stringify({ ...profile, name: "a\u0000b" }),
    ])
      expect(parseProfile(raw)).toBeNull();
    expect(validName("a")).toBe(false);
    expect(validName("a".repeat(41))).toBe(false);
  });
  it("distinguishes a first visit and returning visits, with gentle time cues", () => {
    expect(greeting("Navya", true, 23).title).toBe("Hello, Navya!");
    for (let hour = 0; hour < 24; hour++)
      expect(greeting("Navya", false, hour).title).toBe("Welcome back, Navya!");
    expect(greeting("Navya", false, 8).detail).toContain("morning");
    expect(greeting("Navya", false, 13).detail).toContain("afternoon");
    expect(greeting("Navya", false, 19).detail).toContain("evening");
    expect(greeting("Navya", false, 23).detail).toContain("Rest matters");
  });
});
