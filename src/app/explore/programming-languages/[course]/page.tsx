import { notFound } from "next/navigation";
import { getCourse, programmingCourses } from "@/modules/curriculum/courses";
import { PublicCourse } from "@/modules/catalog/PublicCourse";
export function generateStaticParams() {
  return programmingCourses
    .filter((course) => course.slug !== "python")
    .map((course) => ({ course: course.slug }));
}
export default async function CoursePage({
  params,
}: {
  params: Promise<{ course: string }>;
}) {
  const { course: slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();
  return <PublicCourse course={course} />;
}
