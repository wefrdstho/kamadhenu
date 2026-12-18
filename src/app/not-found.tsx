import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="inner-page shell not-found-page">
      <p className="eyebrow">404 / OUTSIDE THE FRAME</p>
      <h1>A story<br /><em>not found.</em></h1>
      <p className="page-description">This page or project isn’t in the collection. Explore the available demo concepts, or return home.</p>
      <div className="inline-actions">
        <Link className="text-link" href="/portfolio/">Explore Our Work ↗</Link>
        <Link className="text-link" href="/">Return home ↗</Link>
      </div>
    </main>
  );
}
