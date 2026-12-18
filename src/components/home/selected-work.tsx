import Image from "next/image";
import Link from "next/link";
import { collection } from "@/data/home";
import { projects } from "@/data/projects";
import { categoryLabel } from "@/data/categories";
import { Arrow } from "@/components/ui/arrow";
import { EnquiryLink } from "@/components/ui/enquiry-link";
import { Reveal } from "@/components/motion/reveal";

export function SelectedWork() {
  const featured = projects.find((project) => project.category === "pre-wedding");
  const featuredHref = featured && `/portfolio/${featured.slug}/`;
  return (
    <div id="work" className="home-work shell">
      {featured && featuredHref && (
        <section aria-labelledby="pre-wedding-title">
          <Reveal className="featured-story">
            <figure>
              <Link href={featuredHref} className="featured-image home-photo"
                aria-label={`Explore ${featured.title} — demo concept`}>
                <Image src={featured.hero.src} alt={featured.hero.alt} fill sizes="(max-width: 760px) 100vw, 62vw" />
              </Link>
              <figcaption>{collection.featureDisclosure}</figcaption>
            </figure>
            <div className="featured-caption">
              <p className="home-label">{collection.featureLabel}</p>
              <h2 id="pre-wedding-title">{featured.title}</h2>
              <p>{collection.featureIntroduction}</p>
              <Link className="text-link" href={featuredHref}>Explore Pre-Wedding<Arrow diagonal /></Link>
              <EnquiryLink category="pre-wedding">Plan a pre-wedding story</EnquiryLink>
            </div>
          </Reveal>
        </section>
      )}
      <section className="home-selected" aria-labelledby="work-title">
        <div className="home-selected-heading">
          <h2 id="work-title">{collection.selectedTitle}</h2>
          <Link className="text-link" href="/portfolio/">Explore Our Work<Arrow diagonal /></Link>
        </div>
        {projects.filter((project) => project !== featured).map((project) => (
          <Reveal key={project.slug} className="secondary-story">
            <Link className="secondary-image home-photo" href={`/portfolio/${project.slug}/`}
              aria-label={`Explore ${project.title} — demo concept`}>
              <Image src={project.hero.src} alt={project.hero.alt} fill sizes="(max-width: 760px) 100vw, 55vw" />
            </Link>
            <div>
              <p className="home-label">{categoryLabel(project.category)} · Stock photo concept</p>
              <h3>{project.title}</h3>
              <p>{project.introduction}</p>
              <Link className="text-link" href={`/portfolio/${project.slug}/`}>Explore the study<Arrow diagonal /></Link>
            </div>
          </Reveal>
        ))}
      </section>
    </div>
  );
}
