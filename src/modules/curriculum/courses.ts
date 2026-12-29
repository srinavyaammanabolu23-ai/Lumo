import { lessons } from "./content";
import { conceptExamples } from "./concept-examples";
import type { Course } from "./course-types";
import { cCourse, cppCourse } from "./courses/native";
import { javaCourse, javascriptCourse } from "./courses/managed";
import { nodeCourse, expressCourse } from "./courses/server";
import { sqlCourse } from "./courses/sql";
import { extendCourse } from "./courses/extended";
import { nativeAdditions } from "./courses/native-expanded";
import { javaAdditions } from "./courses/managed-expanded";
import { javascriptAdditions } from "./courses/javascript-expanded";
import { nodeAdditions } from "./courses/server-expanded";
import { expressAdditions } from "./courses/express-expanded";
import { sqlAdditions } from "./courses/sql-expanded";
import { pythonAdditions } from "./courses/python-expanded";
const basePythonCourse: Course = {
  slug: "python",
  title: "Python",
  kind: "Programming language",
  tone: "blue",
  description:
    "Learn Python from core syntax to generators, async work, testing and projects.",
  recommendedBefore: "No programming experience needed.",
  lessons,
  examples: conceptExamples,
  sources: [
    { title: "Python tutorial", href: "https://docs.python.org/3/tutorial/" },
  ],
};
export const pythonCourse = extendCourse(basePythonCourse, pythonAdditions);
const expandedDescriptions: Record<string, string> = {
  c: "Build C programs with arrays, pointers, memory, files and practical projects.",
  cpp: "Learn C++ objects, resource management, templates, algorithms and projects.",
  java: "Build Java models with collections, streams, concurrency and projects.",
  javascript:
    "Learn JavaScript, browser interactions, async work, testing and projects.",
  nodejs:
    "Build scripts and services with streams, workers, databases and projects.",
  expressjs:
    "Build APIs with validation, middleware, access rules, testing and projects.",
  sql: "Query and model data with joins, transactions, window functions and projects.",
};
export const programmingCourses: Course[] = [
  pythonCourse,
  extendCourse(cCourse, nativeAdditions(false)),
  extendCourse(cppCourse, nativeAdditions(true)),
  extendCourse(javaCourse, javaAdditions),
  extendCourse(javascriptCourse, javascriptAdditions),
  extendCourse(nodeCourse, nodeAdditions),
  extendCourse(expressCourse, expressAdditions),
  extendCourse(sqlCourse, sqlAdditions),
].map((course) => ({
  ...course,
  description: expandedDescriptions[course.slug] ?? course.description,
}));
export const courseStages = [
  "Foundations",
  "Intermediate",
  "Advanced",
  "Projects",
] as const;
export function courseStage(course: Course, index: number) {
  const group = course.lessons[index]!.group;
  if (courseStages.includes(group as (typeof courseStages)[number]))
    return group;
  return index < 10 ? "Foundations" : "Intermediate";
}
export function getCourse(slug: string) {
  return programmingCourses.find((course) => course.slug === slug);
}
export function courseHref(slug: string) {
  return `/preview/programming/${slug}`;
}
export function guidedHref(course: string, topic: string) {
  return `/preview/learn/${course}/${topic}`;
}
