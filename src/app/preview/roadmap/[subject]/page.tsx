import { notFound } from "next/navigation";
import { subjectRoadmaps } from "@/modules/catalog/roadmaps";
import { SubjectRoadmapPage } from "@/modules/catalog/RoadmapViews";
export function generateStaticParams() {
  return subjectRoadmaps.map((subject) => ({ subject: subject.slug }));
}
export default async function RoadmapPage({
  params,
}: {
  params: Promise<{ subject: string }>;
}) {
  const { subject: slug } = await params;
  const subject = subjectRoadmaps.find((item) => item.slug === slug);
  if (!subject) notFound();
  return <SubjectRoadmapPage subject={subject} />;
}
