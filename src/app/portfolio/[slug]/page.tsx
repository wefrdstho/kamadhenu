import Link from "next/link";
import { notFound } from "next/navigation";
import { findProject, projects, relatedProjects } from "@/data/projects";
import { categoryLabel } from "@/data/categories";
import { ProjectPreview } from "@/components/portfolio/project-preview";
import { EnquiryLink } from "@/components/ui/enquiry-link";
import { EditorialImage } from "@/components/ui/editorial-image";
import { pageMetadata } from "@/lib/metadata";
import "../../internal.css";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const project = findProject((await params).slug);
  if (!project) return { title: "Project not found — Kamadhenu demo" };
  return pageMetadata(project.title, project.introduction + " Stock-photo concept, not studio work.", `/portfolio/${project.slug}/`, project.hero.src);
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = findProject((await params).slug);
  if (!project) notFound();
  const related = relatedProjects(project);

  return (
    <main id="main-content" className="inner-page internal-page project-page shell" data-project-category={project.category}>
      <header className="project-intro">
        <Link className="text-link" href="/portfolio/"><span aria-hidden="true">←</span> Our Work</Link>
        <div className="project-intro-title">
          <div>
            <p className="detail-label">{categoryLabel(project.category)} · Demo concept</p>
            <h1>{project.title}</h1>
          </div>
          <p className="page-description">{project.introduction}</p>
        </div>
      </header>
      <figure className="project-hero">
        <div className="project-hero-image internal-image">
          <EditorialImage image={project.hero} eager sizes="(max-width: 740px) 100vw, 90vw" />
        </div>
        <figcaption className="media-caption">{project.hero.caption}</figcaption>
      </figure>
      <section className="project-story" aria-labelledby="story-title">
        <h2 id="story-title">Visual direction</h2>
        <div>{project.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
      </section>
      <section className="project-gallery" aria-labelledby="gallery-title">
        <h2 id="gallery-title">A closer look</h2>
        <div className="project-gallery-grid">
          {project.gallery.map((image) => (
            <figure key={image.src} className={image.src === project.hero.src ? "gallery-context" : "gallery-detail"}>
              <div className="gallery-image internal-image">
                <EditorialImage image={image} sizes="(max-width: 740px) 100vw, 54vw" />
              </div>
              <figcaption className="media-caption">{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <div className="project-booking">
        <p>Have a shoot in mind?</p>
        <EnquiryLink category={project.category} />
      </div>
      {related.length > 0 && (
        <section className="related-projects" aria-labelledby="related-title">
          <header><h2 id="related-title">Related work</h2><Link href="/portfolio/" className="text-link">Explore Our Work</Link></header>
          <div className="related-grid">{related.map((item) => <ProjectPreview key={item.slug} project={item} related />)}</div>
        </section>
      )}
    </main>
  );
}
