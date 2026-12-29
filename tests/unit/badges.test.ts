import { describe, expect, it } from "vitest";
import { topicBadges } from "../../src/modules/curriculum/badges";
import { freshProgress } from "../../src/modules/curriculum/progress";
describe("practice milestone rules", () => {
  it("awards no milestone for an untouched topic", () => {
    expect(topicBadges(freshProgress()).every((badge) => !badge.earned)).toBe(
      true,
    );
  });
  it("keeps partial progress separate from an earned game badge", () => {
    const progress = {
      ...freshProgress(),
      overview: true,
      games: [true, true, false],
    };
    const badges = topicBadges(progress);
    expect(badges.find((badge) => badge.id === "overview")!.earned).toBe(true);
    expect(badges.find((badge) => badge.id === "games")).toMatchObject({
      current: 2,
      total: 3,
      earned: false,
    });
  });
  it("requires every recall question and distinguishes skipped coding from reviewed work", () => {
    const progress = {
      ...freshProgress(),
      overview: true,
      games: [true, true, true],
      quiz: [true, true],
      coding: ["reviewed", "skipped"] as const,
    };
    const badges = topicBadges({ ...progress, coding: [...progress.coding] });
    expect(badges.find((badge) => badge.id === "recall")!.earned).toBe(true);
    expect(badges.find((badge) => badge.id === "coding")).toMatchObject({
      current: 1,
      earned: false,
    });
    expect(
      topicBadges({ ...progress, coding: ["reviewed", "reviewed"] }).find(
        (badge) => badge.id === "coding",
      )!.earned,
    ).toBe(true);
  });
  it("omits a coding badge for the compact loop flow", () => {
    expect(
      topicBadges(freshProgress(), false).map((badge) => badge.id),
    ).toEqual(["overview", "games", "recall"]);
  });
});
