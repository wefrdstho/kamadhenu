import "../internal.css";

export default function Loading() {
  return (
    <main id="main-content" className="inner-page shell" aria-busy="true">
      <p className="eyebrow" role="status">Loading the collection…</p>
      <div className="portfolio-loading" aria-hidden="true" />
    </main>
  );
}
