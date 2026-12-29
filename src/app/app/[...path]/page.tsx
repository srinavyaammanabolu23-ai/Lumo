import { notFound } from "next/navigation";
import { Preview } from "@/modules/reference/Preview";
import {
  ProgrammingCourses,
  ProgrammingTopicList,
} from "@/modules/curriculum/CourseBrowser";
import { getCourse } from "@/modules/curriculum/courses";
import { GuidedLesson } from "@/modules/curriculum/GuidedLesson";
import { GamesLibrary, StandaloneGame } from "@/modules/games/Games";
import { gameModes } from "@/modules/games/content";
import { PracticeLibrary } from "@/modules/workspace/Practice";
import { RevisionNotes } from "@/modules/reference/RevisionNotes";
import { QuickTest } from "@/modules/reference/QuickTest";
import { BadgeCollection } from "@/modules/reference/BadgeCollection";
import { CareerPaths } from "@/modules/catalog/CareerPaths";
import { DevOpsPath, SubjectRoadmapPage } from "@/modules/catalog/RoadmapViews";
import { subjectRoadmaps } from "@/modules/catalog/roadmaps";
import { AccountSettings } from "@/modules/account/AccountSettings";
import { Brand } from "@/components/ui";
import Link from "@/modules/account/AppLink";
export default async function Page({
  params,
}: {
  params: Promise<{ path: string[] }>;
}) {
  const { path } = await params;
  const [root, slug, topic, game] = path;
  if (path.length === 1) {
    switch (root) {
      case "programming":
        return <ProgrammingCourses />;
      case "games":
        return <GamesLibrary />;
      case "practice":
        return <PracticeLibrary />;
      case "revision":
        return <RevisionNotes />;
      case "quick-test":
        return <QuickTest />;
      case "badges":
        return <BadgeCollection />;
      case "careers":
        return <CareerPaths />;
      case "devops":
        return <DevOpsPath />;
      case "settings":
        return <AccountSettings />;
      case "dashboard":
      case "courses":
      case "notes":
      case "progress":
      case "calendar":
      case "calculator":
        return <Preview screen={root} />;
    }
  }
  const course = getCourse(slug ?? "");
  if (root === "programming" && course && path.length === 2)
    return <ProgrammingTopicList course={course} />;
  if (root === "roadmap" && path.length === 2) {
    const roadmap = subjectRoadmaps.find((s) => s.slug === slug);
    if (roadmap) return <SubjectRoadmapPage subject={roadmap} />;
  }
  const lesson = course?.lessons.find((l) => l.slug === topic);
  if (root === "learn" && course && lesson && path.length === 3) {
    const next = course.lessons[course.lessons.indexOf(lesson) + 1];
    return (
      <>
        <header className="page-width application-lesson-header">
          <Link href="/app/dashboard" aria-label="LUMO home">
            <Brand />
          </Link>
          <Link href={`/app/programming/${slug}`}>← {course.title} topics</Link>
        </header>
        <GuidedLesson
          key={`${slug}-${topic}`}
          lesson={lesson}
          next={next ? { slug: next.slug, title: next.title } : null}
          course={{ slug: course.slug, title: course.title }}
          example={course.examples[lesson.slug]!}
          preview
        />
      </>
    );
  }
  const mode = gameModes.find((m) => m.id === game);
  if (root === "games" && course && lesson && mode && path.length === 4)
    return (
      <StandaloneGame
        key={path.join("-")}
        course={course}
        lesson={lesson}
        mode={mode}
      />
    );
  notFound();
}
