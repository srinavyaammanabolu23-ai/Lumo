import { topicBadges } from "@/modules/curriculum/badges";
import type { LessonProgress } from "@/modules/curriculum/progress";
import { Icon } from "@/modules/reference/Icons";
export function TopicBadges({
  progress,
  includeCoding = true,
  heading = "h3",
}: {
  progress: Pick<LessonProgress, "overview" | "games" | "quiz" | "coding">;
  includeCoding?: boolean;
  heading?: "h2" | "h3";
}) {
  const Heading = heading,
    CardHeading = heading === "h2" ? "h3" : "h4";
  return (
    <section className="topic-badges" aria-label="Topic badges">
      <Heading>Your topic badges</Heading>
      <p>
        Small milestones for your practice. Each card explains how to earn it.
      </p>
      <div className="topic-badge-grid">
        {topicBadges(progress, includeCoding).map((badge) => (
          <article
            className={`topic-badge-card ${badge.earned ? "is-earned" : ""}`}
            data-badge={badge.id}
            key={badge.id}
          >
            <Icon kind={badge.earned ? "trophy" : "lock"} tone={badge.tone} />
            <CardHeading>{badge.title}</CardHeading>
            <span className={`badge-state ${badge.earned ? "earned" : ""}`}>
              {badge.earned
                ? "✓ Earned"
                : badge.current > 0
                  ? "In progress"
                  : "Not yet earned"}
            </span>
            <p>{badge.rule}</p>
            <div className="badge-progress">
              <progress
                aria-label={`${badge.title} progress`}
                value={badge.current}
                max={badge.total}
              />
              <span>
                {badge.current}/{badge.total}
              </span>
            </div>
          </article>
        ))}
      </div>
      <p className="ref-caption">
        These milestones reflect browser-local participation and practice,
        including retries. They are not mastery levels or certifications.
      </p>
    </section>
  );
}
