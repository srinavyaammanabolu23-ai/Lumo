export const tones = ["lavender", "blue", "pink", "peach", "sage"] as const;
export type Tone = (typeof tones)[number];
export type Token = { id: string; label: string; symbol: string; tone: Tone };
export type PredictionActivity = {
  id: string;
  version: number;
  kind: "next" | "result" | "change";
  phase: "play" | "recall" | "practice";
  title: string;
  eyebrow: string;
  prompt: string;
  context: string;
  action: string;
  tokens: Token[];
  collection: string[];
  results: string[];
  before?: string[];
  initialResponse?: string[];
  processed: number;
  choices: string[];
  expected: string[];
  hints: [string, string];
  feedback: { success: string; retry: string };
  explanation: string;
};

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: unknown): value is string {
  return typeof value === "string" && value.length > 0 && value.length <= 1200;
}

/** Reject malformed local/authored records before rendering them. */
export function validateActivity(value: unknown): PredictionActivity {
  const invalid = () => {
    throw new Error("Invalid prediction activity content.");
  };
  if (!isRecord(value)) return invalid();
  const allowed = [
    "id",
    "version",
    "kind",
    "phase",
    "title",
    "eyebrow",
    "prompt",
    "context",
    "action",
    "tokens",
    "collection",
    "results",
    "before",
    "initialResponse",
    "processed",
    "choices",
    "expected",
    "hints",
    "feedback",
    "explanation",
  ];
  if (Object.keys(value).some((key) => !allowed.includes(key)))
    return invalid();
  for (const key of [
    "id",
    "title",
    "eyebrow",
    "prompt",
    "context",
    "action",
    "explanation",
  ]) {
    if (!text(value[key])) return invalid();
  }
  if (
    !Number.isSafeInteger(value.version) ||
    Number(value.version) < 1 ||
    !["next", "result", "change"].includes(String(value.kind)) ||
    !["play", "recall", "practice"].includes(String(value.phase))
  )
    return invalid();
  if (
    !Array.isArray(value.tokens) ||
    value.tokens.length < 1 ||
    value.tokens.length > 20
  )
    return invalid();
  const ids = new Set<string>();
  for (const token of value.tokens) {
    if (
      !isRecord(token) ||
      Object.keys(token).some(
        (key) => !["id", "label", "symbol", "tone"].includes(key),
      ) ||
      !text(token.id) ||
      !text(token.label) ||
      !text(token.symbol) ||
      !tones.includes(token.tone as Tone) ||
      ids.has(token.id)
    )
      return invalid();
    ids.add(token.id);
  }
  for (const key of [
    "collection",
    "results",
    "choices",
    "expected",
    ...(value.before === undefined ? [] : ["before"]),
    ...(value.initialResponse === undefined ? [] : ["initialResponse"]),
  ]) {
    const list = value[key];
    if (
      !Array.isArray(list) ||
      list.length > 8 ||
      list.some((id) => typeof id !== "string" || !ids.has(id))
    )
      return invalid();
  }
  const collection = value.collection as string[];
  const results = value.results as string[];
  const choices = value.choices as string[];
  const expected = value.expected as string[];
  if (
    collection.length !== results.length ||
    choices.length === 0 ||
    new Set(choices).size !== choices.length ||
    !Number.isSafeInteger(value.processed) ||
    Number(value.processed) < 0 ||
    Number(value.processed) > collection.length ||
    expected.some((id) => !choices.includes(id)) ||
    (Array.isArray(value.initialResponse) &&
      value.initialResponse.some((id) => !choices.includes(id)))
  )
    return invalid();
  const target =
    value.kind === "next" ? [results[Number(value.processed)]] : results;
  if (
    (value.kind === "next" && Number(value.processed) >= results.length) ||
    JSON.stringify(target) !== JSON.stringify(expected) ||
    (value.kind === "change" &&
      (!Array.isArray(value.before) || !Array.isArray(value.initialResponse)))
  )
    return invalid();
  if (
    !Array.isArray(value.hints) ||
    value.hints.length !== 2 ||
    !value.hints.every(text) ||
    !isRecord(value.feedback) ||
    Object.keys(value.feedback).length !== 2 ||
    !text(value.feedback.success) ||
    !text(value.feedback.retry)
  )
    return invalid();
  return value as PredictionActivity;
}
