import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { pythonCourse } from "@/modules/curriculum/courses";
import { guestTopicHref, guestTopicSlug } from "@/modules/reference/content";
import { Icon } from "@/modules/reference/Icons";
import { accountEntryHref } from "@/modules/account/destination";
export function generateStaticParams() {
  return pythonCourse.lessons.map((lesson) => ({ topic: lesson.slug }));
}
export default async function Topic({
  params,
}: {
  params: Promise<{ topic: string }>;
}) {
  const { topic } = await params;
  const lesson = pythonCourse.lessons.find((item) => item.slug === topic);
  if (!lesson) notFound();
  if (topic === guestTopicSlug) redirect(guestTopicHref);
  return (
    <main id="main-content" className="ref-narrow ref-centered">
      <Icon kind="lock" tone="violet" />
      <h1>{lesson.title}</h1>
      <h2>This topic is locked in Guest Mode</h2>
      <p>
        The Variables overview, notes and summary are available as a code-free
        guest guide.
      </p>
      <Link className="button ref-full-button" href={guestTopicHref}>
        Read the Variables guide →
      </Link>
      <Link
        className="button button-secondary ref-full-button"
        href={accountEntryHref("/register", `/app/learn/python/${lesson.slug}`)}
      >
        Create your account
      </Link>
      <p className="ref-caption">
        Create an account to access the full learning workspace.
      </p>
    </main>
  );
}
