import { EnquiryLink } from "@/components/ui/enquiry-link";
import { EditorialImage } from "@/components/ui/editorial-image";
import { aboutContent } from "@/data/about";
import { pageMetadata } from "@/lib/metadata";
import "../internal.css";

export const metadata = pageMetadata("About the studio", "A proposed introduction and creative philosophy for Kamadhenu Photography Studio. Studio details await verification.", "/about/");

export default function AboutPage() {
  const { introduction, philosophy, studioDetails } = aboutContent;
  return (
    <main id="main-content" className="inner-page internal-page studio-page shell">
      <header className="studio-introduction">
        <div>
          <p className="detail-label">The Studio · Proposed brand direction</p>
          <h1>{introduction.title}</h1>
          <p className="page-description">{introduction.text}</p>
          <EnquiryLink />
        </div>
        <figure>
          <div className="studio-image internal-image">
            <EditorialImage image={introduction.reference} eager sizes="(max-width: 740px) 100vw, 55vw" />
          </div>
          <figcaption className="media-caption">{introduction.reference.caption}</figcaption>
        </figure>
      </header>
      <section className="philosophy-section" aria-labelledby="philosophy-title">
        <h2 id="philosophy-title">Proposed creative approach</h2>
        <div className="philosophy-list">
          {philosophy.map((item) => (
            <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>
          ))}
        </div>
      </section>
      <section className="studio-details" aria-labelledby="studio-details-title">
        <h2 id="studio-details-title">Studio details</h2>
        <p>{studioDetails}</p>
      </section>
    </main>
  );
}
