import Link from "next/link";
import type { Token } from "@/modules/activities/schema";
import { tracks } from "@/modules/catalog/content";
import { TrackArtwork } from "./TrackArtwork";
import Image from "next/image";
import { MainNavigation } from "./MainNavigation";

export function Brand() {
  return (
    <span className="brand-reference">
      <Image
        src="/brand/lumo-screen-map.png"
        width={1536}
        height={1024}
        alt="LUMO — From concepts to confidence."
        unoptimized
        preload
      />
    </span>
  );
}

export function TokenChip({
  token,
  small = false,
}: {
  token: Token;
  small?: boolean;
}) {
  return (
    <span className={`token ${token.tone} ${small ? "token-small" : ""}`}>
      <span className="token-symbol" aria-hidden="true">
        {token.symbol}
      </span>
      <span>{token.label}</span>
    </span>
  );
}
export function TokenRow({
  ids,
  tokens,
  empty = "No items",
}: {
  ids: string[];
  tokens: Token[];
  empty?: string;
}) {
  return (
    <div className="token-row">
      {ids.length ? (
        ids.map((id, index) => (
          <TokenChip
            key={`${index}-${id}`}
            token={tokens.find((t) => t.id === id)!}
            small
          />
        ))
      ) : (
        <span className="empty-state">{empty}</span>
      )}
    </div>
  );
}
export function SiteHeader() {
  return <MainNavigation brand={<Brand />} />;
}
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span className="footer-brand">
        <strong>LUMO</strong>
        <span className="footer-tagline">From concepts to confidence.</span>
      </span>
      <nav className="footer-links" aria-label="Support and policies">
        <Link href="/help">Help & support</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/security">Security</Link>
      </nav>
      <small className="footer-status">
        Learn at your pace · Keep your curiosity
      </small>
    </footer>
  );
}
export function TrackCards() {
  return (
    <div className="track-grid">
      {tracks.map((track, index) => (
        <Link
          key={track.slug}
          href={`/explore/${track.slug}`}
          className={`track-card ${track.tone}`}
        >
          <TrackArtwork kind={index} />
          <div className="track-content">
            <div className="card-top">
              <span className="card-number">LEARNING AREA 0{index + 1}</span>
              <span
                className={`course-status ${index === 0 ? "available" : ""}`}
              >
                {index === 0 ? "Python lessons ready" : "Coming soon"}
              </span>
            </div>
            <h3>{track.name}</h3>
            <p>{track.description}</p>
            <div className="course-peek">
              {track.courses.slice(0, 3).map((course) => (
                <span key={course}>{course}</span>
              ))}
            </div>
            <span className="card-link">
              {index === 0 ? "Choose a language" : "See what’s coming"}
              <span className="card-arrow" aria-hidden="true">
                ↗
              </span>
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
