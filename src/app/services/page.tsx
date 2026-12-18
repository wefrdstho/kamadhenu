import { PageIntro } from "@/components/ui/page-intro";
import { EnquiryLink } from "@/components/ui/enquiry-link";
import { EditorialImage } from "@/components/ui/editorial-image";
import { serviceContent, serviceGroups } from "@/data/services";
import { films } from "@/data/films";
import type { CategoryId } from "@/data/categories";
import { projects, type ProjectImage } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import "../internal.css";

export const metadata = pageMetadata("Services", "Proposed photography and film briefs, with enquiry options for each shoot type. Availability and scope require studio confirmation.", "/services/");

const featureImages: Partial<Record<CategoryId, ProjectImage>> = {
  "pre-wedding": projects.find((project) => project.category === "pre-wedding")?.hero,
  cinematic: films[0]?.poster,
};

export default function ServicesPage() {
  const featured = serviceContent.filter((service) => service.featured);
  return (
    <main id="main-content" className="inner-page internal-page services-page shell">
      <PageIntro title="Photography & cinema"
        description="Start with the shoot you have in mind. These are proposed services for the demo. Availability, scope and delivery require studio confirmation." />
      <section className="featured-services" aria-labelledby="featured-services-title">
        <h2 className="sr-only" id="featured-services-title">Featured services</h2>
        {featured.map((service) => {
          const image = featureImages[service.id];
          const title = service.id === "cinematic" ? "Cinematic Films" : service.title;
          return (
            <article className="featured-service" id={service.id} key={service.id}>
              {image && <figure>
                <div className="service-image internal-image">
                  <EditorialImage image={image} sizes="(max-width: 740px) 100vw, 52vw" />
                </div>
                <figcaption className="media-caption">Unsplash stock photograph · Visual reference</figcaption>
              </figure>}
              <h3>{title}</h3>
              <p>{service.description}</p>
              <ServiceDiscussion points={service.discussionPoints} title={title} />
              <EnquiryLink category={service.id}>Enquire about {title.toLowerCase()}</EnquiryLink>
            </article>
          );
        })}
      </section>
      <section className="service-directory" aria-labelledby="directory-title">
        <h2 id="directory-title">More photography enquiries</h2>
        <div className="service-groups">
          {serviceGroups.map((group) => (
            <section key={group.title} className="service-group">
              <h3>{group.title}</h3>
              {group.categories.map((id) => {
                const service = serviceContent.find((entry) => entry.id === id);
                if (!service) return null;
                return (
                  <details id={id} key={id}>
                    <summary>{service.title}</summary>
                    <p>{service.description}</p>
                    <ul>{service.discussionPoints.map((point) => <li key={point}>{point}</li>)}</ul>
                    <EnquiryLink category={id}>Enquire about {service.title.toLowerCase()}</EnquiryLink>
                  </details>
                );
              })}
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}

function ServiceDiscussion({ points, title }: { points: readonly string[]; title: string }) {
  return (
    <details className="service-discussion">
      <summary>What to discuss<span className="sr-only"> for {title}</span></summary>
      <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
    </details>
  );
}
