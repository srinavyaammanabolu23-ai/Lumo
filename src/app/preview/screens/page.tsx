import Link from "next/link";
import { previewScreens } from "@/modules/reference/content";
export default function ScreenMap() {
  return (
    <main id="main-content" className="page-width ref-screen-directory">
      <h1>LUMO Screen Map</h1>
      <p>
        Working screen previews following your supplied reference. Account
        screens use labelled demo data.
      </p>
      <div className="ref-screen-links">
        {[
          ["/", "Landing Page"],
          ["/guest", "Guest Demo"],
          ["/register", "Create Account"],
          ...previewScreens.map(([id, title]) => [`/preview/${id}`, title]),
        ].map(([href, title], i) => (
          <Link className="ref-card" href={href!} key={href}>
            <span className="ref-topic-number">{i + 1}</span>
            <strong>{title}</strong>
            <span>Open screen →</span>
          </Link>
        ))}
      </div>
      <Link className="button" href="/guest">
        Enter Guest Mode →
      </Link>
      <section className="ref-card ref-how">
        <h2>Quick revision previews</h2>
        <p>A short refresher for a five- or ten-minute break.</p>
        <Link className="button" href="/preview/quick-test">
          Quick Test Board →
        </Link>
        <Link className="button button-secondary" href="/preview/revision">
          Swipeable revision notes →
        </Link>
      </section>
      <Link className="button button-secondary" href="/preview/badges">
        Badges & milestones →
      </Link>
      <Link className="button" href="/preview/games">
        Games library →
      </Link>
      <Link className="button button-secondary" href="/preview/programming">
        Programming Languages →
      </Link>
      <Link className="button button-secondary" href="/preview/devops">
        DevOps &amp; Deployment →
      </Link>
    </main>
  );
}
