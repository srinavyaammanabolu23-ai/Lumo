import Link from "@/modules/account/AppLink";
import { notFound } from "next/navigation";
import { tracks } from "@/modules/catalog/content";
import { programmingCourses, pythonCourse } from "@/modules/curriculum/courses";
import { subjectRoadmaps, roadmapHref } from "@/modules/catalog/roadmaps";
export function generateStaticParams() {
  return tracks.map((track) => ({ track: track.slug }));
}
export default async function Track({
  params,
}: {
  params: Promise<{ track: string }>;
}) {
  const { track: id } = await params;
  const track = tracks.find((t) => t.slug === id);
  if (!track) notFound();
  return (
    <main id="main-content" className="page-width catalogue-page">
      <Link className="back-link" href="/explore">
        ← All learning areas
      </Link>
      <p className="eyebrow">
        STEP 1 / CHOOSE A{" "}
        {id === "programming-languages" ? "LANGUAGE" : "COURSE"}
      </p>
      <h1>{track.name}</h1>
      <p className="lead-small">{track.description}</p>
      {id === "programming-languages" && (
        <p className="lead-small">
          Choose a language below. Next, you’ll see its topic roadmap, from the
          basics to building small programs. Eight subjects have guided courses;
          Rust, Kotlin and Swift have introductions and planned roadmaps. Guest
          Mode offers only the code-free Python Variables guide.
        </p>
      )}
      <div className="course-grid">
        {track.courses.map((course) => (
          <article key={course} className="course-card">
            <span className={`track-symbol ${track.tone}`} aria-hidden="true">
              {track.symbol}
            </span>
            <h2>{course}</h2>
            {course === "Python" ? (
              <>
                <span className="pill sage">
                  {pythonCourse.lessons.length} guided topics
                </span>
                <p>
                  Variables, data types, loops, functions, exceptions, libraries
                  and more.
                </p>
                <Link
                  className="button"
                  href="/explore/programming-languages/python"
                >
                  View Python topics →
                </Link>
              </>
            ) : programmingCourses.some((item) => item.title === course) ? (
              <>
                <span className="pill sage">
                  {
                    programmingCourses.find((item) => item.title === course)!
                      .lessons.length
                  }{" "}
                  guided topics
                </span>
                <p>
                  {
                    programmingCourses.find((item) => item.title === course)!
                      .description
                  }
                </p>
                <Link
                  className="button"
                  href={`/explore/programming-languages/${programmingCourses.find((item) => item.title === course)!.slug}`}
                >
                  View {course} topics →
                </Link>
              </>
            ) : subjectRoadmaps.some((item) => item.title === course) ? (
              <>
                <span className="pill">
                  Planned course · Topic roadmap available
                </span>
                <p>
                  {
                    subjectRoadmaps.find((item) => item.title === course)!
                      .description
                  }
                </p>
                <Link
                  className="button"
                  href={roadmapHref(
                    subjectRoadmaps.find((item) => item.title === course)!.slug,
                  )}
                >
                  View {course} roadmap →
                </Link>
              </>
            ) : (
              <>
                <span className="pill">Coming soon</span>
                <p>
                  This course isn’t available yet. There’s nothing to sign up
                  for.
                </p>
              </>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}
