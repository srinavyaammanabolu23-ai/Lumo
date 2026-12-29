import type { Lesson } from "./content";
import type { ConceptExampleContent } from "./concept-examples";
export type Course = {
  slug: string;
  title: string;
  kind: string;
  description: string;
  recommendedBefore: string;
  tone: string;
  lessons: Lesson[];
  examples: Record<string, ConceptExampleContent>;
  sources: { title: string; href: string }[];
};
export type TopicSeed = {
  execution?: "browser" | "module";
  group?: "Intermediate" | "Advanced" | "Projects";
  slug: string;
  title: string;
  explanation: string;
  code: string;
  output: string;
  wrongOutputs: [string, string, string];
  predictionPrompt?: string;
  terms: [string, string][];
  steps: string[];
  check: [string, string, string, string, string];
  tasks: [string, string, string[]][];
  story: [string, string, [string, string][], string];
};
export function buildCourse(
  info: Omit<Course, "lessons" | "examples">,
  topics: TopicSeed[],
): Course {
  const lessons: Lesson[] = topics.map((topic) => ({
    slug: topic.slug,
    ...(topic.execution ? { execution: topic.execution } : {}),
    title: topic.title,
    group: topic.group ?? "Foundations",
    description: topic.story[0],
    explanation: topic.explanation,
    code: topic.code,
    output: topic.output,
    terms: topic.terms,
    steps: topic.steps,
    prediction: {
      prompt: `${topic.predictionPrompt ?? "What result does this example produce?"}\n${topic.code}`,
      answer: topic.output,
      options: [topic.output, ...topic.wrongOutputs],
      explanation: topic.check[4],
    },
    quiz: [
      {
        prompt: `Which description fits ${topic.terms[0]![0]}?`,
        answer: topic.terms[0]![1],
        options: topic.terms.map(([, meaning]) => meaning),
        explanation: `${topic.terms[0]![0]}: ${topic.terms[0]![1]}.`,
      },
      {
        prompt: topic.check[0],
        answer: topic.check[1],
        options: topic.check.slice(1, 4),
        explanation: topic.check[4],
      },
    ],
    coding: topic.tasks.map(([prompt, solution, checks]) => ({
      prompt,
      solution,
      checks,
      starter: "Write your answer here",
    })),
  }));
  const examples = Object.fromEntries(
    topics.map((topic) => [
      topic.slug,
      {
        title: topic.story[0],
        situation: topic.story[1],
        steps: topic.story[2].map(([action, meaning]) => ({ action, meaning })),
        takeaway: topic.explanation,
        ownWords: topic.story[3],
      },
    ]),
  );
  return { ...info, lessons, examples };
}
