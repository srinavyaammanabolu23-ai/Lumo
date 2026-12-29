import type { PredictionActivity } from "./schema";

export function validResponse(
  activity: PredictionActivity,
  response: unknown,
): response is string[] {
  return (
    Array.isArray(response) &&
    response.length <= 8 &&
    response.every(
      (id) => typeof id === "string" && activity.choices.includes(id),
    ) &&
    (activity.kind !== "next" || response.length === 1)
  );
}

export function evaluatePrediction(
  activity: PredictionActivity,
  response: string[],
) {
  if (!validResponse(activity, response))
    throw new Error("Invalid prediction response.");
  const correct =
    response.length === activity.expected.length &&
    response.every((id, index) => id === activity.expected[index]);
  return {
    correct,
    feedback: correct ? activity.feedback.success : activity.feedback.retry,
  };
}
