import { notFound } from "next/navigation";
import { previewScreens } from "@/modules/reference/content";
import { Preview } from "@/modules/reference/Preview";
export function generateStaticParams() {
  return previewScreens.map(([screen]) => ({ screen }));
}
export default async function PreviewPage({
  params,
}: {
  params: Promise<{ screen: string }>;
}) {
  const { screen } = await params;
  const selected = previewScreens.find(([id]) => id === screen);
  if (!selected) notFound();
  return <Preview screen={selected[0]} />;
}
