import { projects } from "@/data/projects";
import { PortfolioBrowser } from "@/components/portfolio/portfolio-browser";
import { PageIntro } from "@/components/ui/page-intro";
import { pageMetadata } from "@/lib/metadata";
import "../internal.css";

export const metadata = pageMetadata("Portfolio", "Explore clearly labelled stock-photo studies for pre-wedding and wedding photography.", "/portfolio/");

const exhibition = projects.toSorted((left, right) =>
  Number(right.category === "pre-wedding") - Number(left.category === "pre-wedding"));

export default function PortfolioPage() {
  return (
    <main id="main-content" className="inner-page internal-page exhibition-page shell">
      <PageIntro title="Our Work" description="Two photographic studies using stock images. Neither depicts a studio commission." />
      <PortfolioBrowser projects={exhibition} />
    </main>
  );
}
