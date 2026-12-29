import type { LessonProgress } from "./progress";
export type TopicBadge = {
  id: string;
  title: string;
  rule: string;
  current: number;
  total: number;
  earned: boolean;
  tone: string;
};
export function topicBadges(
  progress: Pick<LessonProgress, "overview" | "games" | "quiz" | "coding">,
  includeCoding = true,
): TopicBadge[] {
  const badge = (
    id: string,
    title: string,
    rule: string,
    current: number,
    total: number,
    tone: string,
  ): TopicBadge => ({
    id,
    title,
    rule,
    current,
    total,
    earned: current === total,
    tone,
  });
  const badges = [
    badge(
      "overview",
      "Concept Explorer",
      "Read the overview and continue to the games.",
      Number(progress.overview),
      1,
      "violet",
    ),
    badge(
      "games",
      "Game Finisher",
      "Complete all three concept games. Hints and retries are welcome.",
      progress.games.slice(0, 3).filter(Boolean).length,
      3,
      "teal",
    ),
    badge(
      "recall",
      "Recall Explorer",
      "Answer both MCQ practice questions correctly. Retries count too.",
      progress.quiz.slice(0, 2).filter(Boolean).length,
      2,
      "pink",
    ),
  ];
  if (includeCoding)
    badges.push(
      badge(
        "coding",
        "Coding Reviewer",
        "Self-review both coding drafts against the sample answers. Skipped exercises do not earn this badge.",
        progress.coding.slice(0, 2).filter((value) => value === "reviewed")
          .length,
        2,
        "orange",
      ),
    );
  return badges;
}
