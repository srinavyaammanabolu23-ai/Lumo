import { describe, expect, it } from "vitest";
import {
  accountDestination,
  accountEntryHref,
} from "../../src/modules/account/destination";
describe("account return navigation", () => {
  it("keeps a chosen course or topic through account entry", () => {
    const path = "/app/learn/java/variables";
    expect(accountDestination(path)).toBe(path);
    for (const entry of [
      "/login",
      "/register",
      "/login/email",
      "/onboarding",
    ] as const)
      expect(accountEntryHref(entry, path)).toBe(
        `${entry}?next=%2Fapp%2Flearn%2Fjava%2Fvariables`,
      );
    expect(accountEntryHref("/login", "/app/dashboard")).toBe("/login");
  });
  it.each([
    undefined,
    null,
    [],
    ["/app/notes"],
    "https://example.com",
    "//example.com",
    "/app/admin",
    "/preview/dashboard",
    "/app/learn/../notes",
    "/app/notes?next=https://example.com",
    "/app/notes#section",
    "/app/%6eotes",
    "/app/notes/",
    " /app/notes",
    "/app/notes\n",
    `/app/learn/${"a".repeat(251)}`,
  ])("rejects unsafe or unsupported destination %j", (value) => {
    expect(accountDestination(value)).toBe("/app/dashboard");
  });
});
