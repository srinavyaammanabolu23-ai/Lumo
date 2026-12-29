// Learning preferences only; Firebase Authentication establishes account identity.
export const profileKey = "lumo.preview-profile.v1";
export const subjects = [
  "Not sure yet",
  "Python",
  "JavaScript",
  "Java",
  "C",
  "C++",
  "SQL",
  "Node.js",
  "Express.js",
] as const;
export const levels = [
  "New to programming",
  "Some experience",
  "Refreshing my skills",
] as const;
export type PreviewProfile = {
  version: 1;
  name: string;
  subject: string;
  level: string;
  seenDashboard: boolean;
};
export function cleanName(value: string): string {
  return value.trim().replace(/\s+/gu, " ");
}
export function validName(value: string): boolean {
  const name = cleanName(value);
  return (
    name.length >= 2 && name.length <= 40 && !/[\p{Cc}\p{Cf}<>]/u.test(name)
  );
}
export function parseProfile(raw: string | null): PreviewProfile | null {
  if (!raw || raw.length > 1000) return null;
  try {
    const p: unknown = JSON.parse(raw);
    if (!p || typeof p !== "object") return null;
    const v = p as Record<string, unknown>;
    if (
      v.version !== 1 ||
      typeof v.name !== "string" ||
      !validName(v.name) ||
      !subjects.some((s) => s === v.subject) ||
      !levels.some((s) => s === v.level) ||
      typeof v.seenDashboard !== "boolean"
    )
      return null;
    return {
      version: 1,
      name: cleanName(v.name),
      subject: v.subject as string,
      level: v.level as string,
      seenDashboard: v.seenDashboard,
    };
  } catch {
    return null;
  }
}
export function greeting(
  name: string,
  firstVisit: boolean,
  hour: number,
): { title: string; detail: string } {
  if (firstVisit)
    return {
      title: `Hello, ${name}!`,
      detail: "Your first small step starts here.",
    };
  const detail =
    hour < 5 || hour >= 22
      ? "Up late? A little review is enough. Rest matters too."
      : hour < 12
        ? "Good morning. Ready for a fresh idea?"
        : hour < 17
          ? "Good afternoon. Pick up at your own pace."
          : "Good evening. A small idea to end the day?";
  return { title: `Welcome back, ${name}!`, detail };
}
