import { notFound } from "next/navigation";
import { programmingCourses, getCourse } from "@/modules/curriculum/courses";
import { ProgrammingTopicList } from "@/modules/curriculum/CourseBrowser";
export function generateStaticParams() {
  return programmingCourses.map((course) => ({ course: course.slug }));
}
export default async function CoursePage({
  params,
}: {
  params: Promise<{ course: string }>;
}) {
  const { course: slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();
  return <ProgrammingTopicList key={slug} course={course} />;
}
