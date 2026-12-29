import catalogueKeys from "./state-keys.json";
import { parseProgress } from "@/modules/curriculum/progress";
import { parseGameProgress } from "@/modules/games/progress";
import { parsePlanner } from "@/modules/workspace/planner-store";
import { parseProfile, profileKey } from "@/modules/marketing/profile";
export const policyVersion = "adult-pilot-2026-10-11";
export const stateKeys: readonly string[] = catalogueKeys;
const allowed = new Set(stateKeys);
export function validateState(key: string, raw: string): string {
  if (
    !allowed.has(key) ||
    raw.length > (key === "lumo.preview.notes.v1" ? 524288 : 65000)
  )
    throw new Error("Unsupported account record");
  if (key === profileKey) {
    const profile = parseProfile(raw);
    if (!profile) throw new Error("Invalid profile");
    return JSON.stringify(profile);
  }
  if (key.startsWith("lumo.lesson.")) return JSON.stringify(parseProgress(raw));
  if (key.startsWith("lumo.games."))
    return JSON.stringify(parseGameProgress(raw));
  if (key === "lumo.planner.v1") return JSON.stringify(parsePlanner(raw));
  const value: unknown = JSON.parse(raw);
  if (key === "lumo.workspace.last-topic.v1") {
    if (!value || typeof value !== "object")
      throw new Error("Invalid learning position");
    const v = value as Record<string, unknown>;
    if (v.version !== 1 || !allowed.has(`lumo.games.${v.course}.${v.topic}.v1`))
      throw new Error("Invalid learning position");
    return JSON.stringify({ version: 1, course: v.course, topic: v.topic });
  }
  if (!Array.isArray(value) || value.length > 20)
    throw new Error("Invalid notes");
  const notes = value.map((n: unknown) => {
    if (!n || typeof n !== "object") throw new Error("Invalid note");
    const v = n as Record<string, unknown>;
    for (const [field, limit] of [
      ["id", 60],
      ["title", 80],
      ["text", 4000],
      ["date", 10],
    ] as const)
      if (typeof v[field] !== "string" || v[field].length > limit)
        throw new Error("Invalid note field");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v.date as string))
      throw new Error("Invalid note date");
    return { id: v.id, title: v.title, text: v.text, date: v.date };
  });
  return JSON.stringify(notes);
}
