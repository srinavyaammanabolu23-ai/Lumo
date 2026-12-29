import { learnerStorage } from "@/modules/account/storage";
import {
  programmingCourses,
  getCourse,
  guidedHref,
} from "../curriculum/courses";
import {
  availableStage,
  freshProgress,
  parseProgress,
  type LessonProgress,
} from "../curriculum/progress";
import { parseGameProgress } from "../games/progress";
import { lessonSteps } from "../curriculum/content";
import { topicBadges, type TopicBadge } from "../curriculum/badges";
import { workspaceEvent, announceWorkspaceChange } from "./events";
const visitKey = "lumo.workspace.last-topic.v1";
export function rememberTopic(course: string, topic: string) {
  try {
    learnerStorage.setItem(
      visitKey,
      JSON.stringify({ version: 1, course, topic }),
    );
  } catch {
    /* The lesson reports session-only storage separately. */
  }
  announceWorkspaceChange();
}
export type TopicSummary = {
  course: string;
  subject: string;
  topic: string;
  title: string;
  chapter: number;
  total: number;
  stage: string;
  percent: number;
  finished: boolean;
  games: number;
  directGames: number;
  reviewed: number;
  skipped: number;
  hasNotes: boolean;
  started: boolean;
  href: string;
  badges: TopicBadge[];
};
export function summarizeTopic(
  course: string,
  index: number,
  record: LessonProgress,
  direct: boolean[] = [false, false, false],
): TopicSummary {
  const subject = getCourse(course)!;
  const lesson = subject.lessons[index]!;
  const finished = availableStage(record) === 5;
  const stepsDone =
    Number(record.overview) +
    record.games.filter(Boolean).length +
    record.quiz.filter(Boolean).length +
    record.coding.filter((value) => value !== "pending").length;
  return {
    course,
    subject: subject.title,
    topic: lesson.slug,
    title: lesson.title,
    chapter: index + 1,
    total: subject.lessons.length,
    stage: lessonSteps[record.stage]!,
    percent: Math.round((stepsDone / 8) * 100),
    finished,
    games: record.games.filter(Boolean).length,
    directGames: direct.filter(Boolean).length,
    reviewed: record.coding.filter((value) => value === "reviewed").length,
    skipped: record.coding.filter((value) => value === "skipped").length,
    hasNotes: !!record.notes.trim(),
    started:
      record.overview ||
      record.stage > 0 ||
      !!record.notes.trim() ||
      record.drafts.some((value) => !!value.trim()),
    href: guidedHref(course, lesson.slug),
    badges: topicBadges(record),
  };
}
export type LearningSummary = {
  topics: TopicSummary[];
  last: TopicSummary | null;
  status: "loading" | "saved" | "session";
  recovered: number;
};
export const emptyLearningSummary: LearningSummary = {
  topics: [],
  last: null,
  status: "loading",
  recovered: 0,
};
export function readLearningSummary(
  storage: Pick<Storage, "getItem">,
): LearningSummary {
  const topics: TopicSummary[] = [];
  let recovered = 0;
  try {
    const raw = storage.getItem(visitKey);
    for (const course of programmingCourses)
      for (const [index, lesson] of course.lessons.entries()) {
        let record = freshProgress();
        let direct = [false, false, false];
        try {
          record = parseProgress(
            storage.getItem(
              `lumo.lesson.${course.slug}.preview-${lesson.slug}.v1`,
            ),
          );
        } catch {
          recovered++;
        }
        try {
          direct = parseGameProgress(
            storage.getItem(`lumo.games.${course.slug}.${lesson.slug}.v1`),
          ).completed;
        } catch {
          recovered++;
        }
        topics.push(summarizeTopic(course.slug, index, record, direct));
      }
    let last: TopicSummary | null = null;
    if (raw) {
      try {
        if (raw.length > 1024) throw new Error("Visit record too large");
        const value: unknown = JSON.parse(raw);
        if (
          value &&
          typeof value === "object" &&
          "version" in value &&
          value.version === 1 &&
          "course" in value &&
          "topic" in value
        )
          last =
            topics.find(
              (topic) =>
                topic.course === value.course && topic.topic === value.topic,
            ) ?? null;
      } catch {
        recovered++;
      }
    }
    return { topics, last, status: "saved", recovered };
  } catch {
    return { topics: [], last: null, status: "session", recovered };
  }
}
export function createLearningSummaryStore() {
  let snapshot = emptyLearningSummary;
  const listeners = new Set<() => void>();
  function refresh() {
    try {
      snapshot = readLearningSummary(learnerStorage);
    } catch {
      snapshot = { ...emptyLearningSummary, status: "session" };
    }
    listeners.forEach((listener) => listener());
  }
  return {
    getSnapshot: () => snapshot,
    getServerSnapshot: () => emptyLearningSummary,
    refresh,
    subscribe(listener: () => void) {
      if (!listeners.size) {
        window.addEventListener(workspaceEvent, refresh);
        window.addEventListener("storage", refresh);
        window.addEventListener("focus", refresh);
      }
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
        if (!listeners.size) {
          window.removeEventListener(workspaceEvent, refresh);
          window.removeEventListener("storage", refresh);
          window.removeEventListener("focus", refresh);
        }
      };
    },
  };
}
