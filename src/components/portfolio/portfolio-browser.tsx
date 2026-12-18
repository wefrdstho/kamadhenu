"use client";

import { useState } from "react";
import { categories, categoryLabel, type PortfolioFilter } from "@/data/categories";
import type { Project } from "@/data/projects";
import { ProjectPreview } from "./project-preview";

export function PortfolioBrowser({ projects }: { projects: readonly Project[] }) {
  const [filter, setFilter] = useState<PortfolioFilter>("all");
  const filters = categories.map((category) => ({
    ...category,
    count: projects.filter((project) => project.category === category.id).length,
  })).filter((category) => category.count > 0);
  const visibleProjects = filter === "all" ? projects : projects.filter((project) => project.category === filter);
  const selectedLabel = filter === "all" ? "All" : categoryLabel(filter);

  return (
    <div className="portfolio-browser">
      <fieldset className="portfolio-filters">
        <legend className="sr-only">Filter by category</legend>
        <div className="filter-options">
          <button type="button" aria-pressed={filter === "all"} aria-controls="portfolio-results" onClick={() => setFilter("all")}>
            All <span>{projects.length}</span>
          </button>
          {filters.map((category) => (
            <button type="button" key={category.id} aria-pressed={filter === category.id}
              aria-controls="portfolio-results" onClick={() => setFilter(category.id)} data-category={category.id}>
              {category.label}
              <span>{category.count}</span>
            </button>
          ))}
        </div>
      </fieldset>
      <p className="portfolio-result-count" role="status" aria-live="polite" aria-atomic="true">
        {selectedLabel} · {visibleProjects.length} demo {visibleProjects.length === 1 ? "concept" : "concepts"}
      </p>
      <div id="portfolio-results" className="portfolio-results">
        <div className="portfolio-grid">
          {visibleProjects.map((project, index) => <ProjectPreview key={project.slug} project={project} eager={index === 0} />)}
        </div>
      </div>
      <noscript><p className="content-note">Category filtering needs JavaScript. All available demo concepts are listed above.</p></noscript>
    </div>
  );
}
