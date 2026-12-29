import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main-content" className="page-width catalogue-page">
      <p className="eyebrow">A SMALL DETOUR</p>
      <h1>This page isn’t here.</h1>
      <p>Find your next idea in the learning areas.</p>
      <Link className="button" href="/explore">
        Explore LUMO →
      </Link>
    </main>
  );
}
