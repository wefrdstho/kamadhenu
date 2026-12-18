import Link from "next/link";
import { categoryLabel } from "@/data/categories";
import type { Project } from "@/data/projects";
import { Arrow } from "@/components/ui/arrow";
import { EditorialImage } from "@/components/ui/editorial-image";

export function ProjectPreview({ project, related = false, eager = false }: {
  project: Project;
  related?: boolean;
  eager?: boolean;
}) {
  const Heading = related ? "h3" : "h2";
  const titleId = "project-" + project.slug;
  return (
    <article className="project-preview" data-category-style={project.category}>
      <Link href={`/portfolio/${project.slug}/`} className="project-image-link" aria-labelledby={titleId}>
        <div className="project-preview-image">
          <EditorialImage image={project.hero} eager={eager} sizes="(max-width: 740px) 100vw, 55vw" />
        </div>
        <div className="project-preview-caption">
          <div>
            <p>{categoryLabel(project.category)} · Stock photo concept</p>
            <Heading id={titleId}>{project.title}</Heading>
          </div>
          <Arrow diagonal />
        </div>
      </Link>
    </article>
  );
}
