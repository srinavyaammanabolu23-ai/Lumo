const areas = new Set([
  "dashboard",
  "courses",
  "programming",
  "learn",
  "games",
  "practice",
  "notes",
  "progress",
  "calendar",
  "calculator",
  "settings",
  "quick-test",
  "revision",
  "badges",
  "careers",
  "devops",
  "roadmap",
]);
/** Return paths are navigation hints, never external URLs or authorization. */
export function accountDestination(value: unknown): string {
  if (
    typeof value !== "string" ||
    value.length > 250 ||
    value !== value.trim() ||
    !/^\/app\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(value) ||
    !areas.has(value.split("/")[2]!)
  )
    return "/app/dashboard";
  return value;
}
export function accountEntryHref(
  page: "/login" | "/register" | "/onboarding" | "/login/email",
  destination: unknown,
) {
  const target = accountDestination(destination);
  return target === "/app/dashboard"
    ? page
    : `${page}?next=${encodeURIComponent(target)}`;
}
