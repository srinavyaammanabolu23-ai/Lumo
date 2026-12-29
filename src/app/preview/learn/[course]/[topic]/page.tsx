import { notFound } from "next/navigation";
import Link from "next/link";
import {
  programmingCourses,
  getCourse,
  courseHref,
} from "@/modules/curriculum/courses";
import { GuidedLesson } from "@/modules/curriculum/GuidedLesson";
import { Brand } from "@/components/ui";
export function generateStaticParams() {
  return programmingCourses.flatMap((course) =>
    course.lessons.map((lesson) => ({
      course: course.slug,
      topic: lesson.slug,
    })),
  );
}
export default async function PreviewTopic({
  params,
}: {
  params: Promise<{ course: string; topic: string }>;
}) {
  const { course: slug, topic } = await params;
  const course = getCourse(slug);
  const lesson = course?.lessons.find((item) => item.slug === topic);
  if (!course || !lesson) notFound();
  const next = course.lessons[course.lessons.indexOf(lesson) + 1];
  return (
    <>
      <div className="ref-preview-banner">
        <strong>Design preview · Demo data · No signed-in account</strong>
        <Link href={courseHref(slug)}>← {course.title} topics</Link>
        <Link href="/preview/games">Play topic games →</Link>
      </div>
      <header className="page-width application-lesson-header">
        <Link href="/preview/dashboard" aria-label="LUMO home">
          <Brand />
        </Link>
        <Link className="back-link" href="/preview/dashboard">
          ← Home
        </Link>
      </header>
      <GuidedLesson
        key={`${slug}-${topic}`}
        lesson={lesson}
        next={next ? { slug: next.slug, title: next.title } : null}
        preview
        course={{ slug, title: course.title }}
        example={course.examples[topic]!}
      />
    </>
  );
}
