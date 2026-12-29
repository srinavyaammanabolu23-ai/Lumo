import { notFound } from "next/navigation";
import { programmingCourses, getCourse } from "@/modules/curriculum/courses";
import { gameModes } from "@/modules/games/content";
import { StandaloneGame } from "@/modules/games/Games";
export function generateStaticParams() {
  return programmingCourses.flatMap((course) =>
    course.lessons.flatMap((lesson) =>
      gameModes.map((mode) => ({
        course: course.slug,
        topic: lesson.slug,
        game: mode.id,
      })),
    ),
  );
}
export default async function GamePage({
  params,
}: {
  params: Promise<{ course: string; topic: string; game: string }>;
}) {
  const { course: slug, topic, game } = await params;
  const course = getCourse(slug);
  const lesson = course?.lessons.find((item) => item.slug === topic);
  const mode = gameModes.find((item) => item.id === game);
  if (!course || !lesson || !mode) notFound();
  return (
    <StandaloneGame
      key={`${slug}-${topic}-${game}`}
      course={course}
      lesson={lesson}
      mode={mode}
    />
  );
}
