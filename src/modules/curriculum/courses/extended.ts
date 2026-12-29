import { buildCourse, type Course, type TopicSeed } from "../course-types";
export function unit(
  slug: string,
  title: string,
  group: NonNullable<TopicSeed["group"]>,
  explanation: string,
  sample: [string, string, string, string, string],
  terms: [string, string][],
  steps: string[],
  check: TopicSeed["check"],
  tasks: TopicSeed["tasks"],
  story: TopicSeed["story"],
): TopicSeed {
  return {
    slug,
    title,
    group,
    explanation,
    code: sample[0],
    output: sample[1],
    wrongOutputs: [sample[2], sample[3], sample[4]],
    terms,
    steps,
    check,
    tasks,
    story,
  };
}
export function extendCourse(course: Course, additions: TopicSeed[]): Course {
  const stages = ["Intermediate", "Advanced", "Projects"];
  const ordered = [...additions].sort(
    (a, b) => stages.indexOf(a.group!) - stages.indexOf(b.group!),
  );
  const extra = buildCourse(course, ordered);
  return {
    ...course,
    lessons: [...course.lessons, ...extra.lessons],
    examples: { ...course.examples, ...extra.examples },
  };
}
