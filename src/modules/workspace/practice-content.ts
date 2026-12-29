import { getCourse } from "../curriculum/courses";
import {
  questionsForMinutes,
  type QuickQuestion,
  variableRevision,
} from "../reference/revision-content";
export function questionsForSubject(
  courseSlug: string,
  topic: string,
  minutes: 5 | 10,
): readonly QuickQuestion[] {
  if (courseSlug === "python" && topic === "variables")
    return questionsForMinutes(minutes);
  const course = getCourse(courseSlug);
  if (!course) return [];
  return course.lessons
    .filter((lesson) => topic === "all" || lesson.slug === topic)
    .flatMap((lesson) =>
      lesson.quiz.map((question, index) => {
        const id = `${course.slug}-${lesson.slug}-${index}`;
        const pivot =
          [...id].reduce((n, c) => n + c.charCodeAt(0), 0) %
          question.options.length;
        const options = [
          ...question.options.slice(pivot),
          ...question.options.slice(0, pivot),
        ];
        return {
          id,
          question: question.prompt,
          options,
          correct: options.indexOf(question.answer),
          explanation: question.explanation,
        };
      }),
    )
    .slice(0, minutes);
}
export function revisionForSubject(courseSlug: string, topic: string) {
  if (courseSlug === "python" && topic === "variables") return variableRevision;
  const course = getCourse(courseSlug);
  const lesson = course?.lessons.find((lesson) => lesson.slug === topic);
  if (!course || !lesson) return [];
  const example = course.examples[topic]!;
  return [
    {
      title: "The main idea",
      point: lesson.explanation,
      example: example.situation,
    },
    ...lesson.terms.map(([term, meaning], i) => ({
      title: term,
      point: meaning,
      example: `${example.steps[i]!.action} ${example.steps[i]!.meaning}`,
    })),
    {
      title: "Explain it in your own words",
      point: example.ownWords,
      example: example.takeaway,
    },
  ];
}
