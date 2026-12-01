"use client";

import Link from "next/link";
import { useState } from "react";
import { projectCategories, projects, type PortfolioProject, type ProjectCategory } from "../../config/projects";
import { artForProject, PortfolioArt } from "./portfolio-art";

function CaseCard({ project }: { project: PortfolioProject }) {
  const art = artForProject(project.slug);
  const route = `/projects/${project.slug}`;

  return (
    <article className="case-study" data-art={art} data-project={project.slug}>
      <div className="case-copy">
        <p className="portfolio-kicker">{project.categories.join(" · ")}</p>
        <h4>{project.name}</h4>
        <p className="case-pitch">{project.pitch}</p>
        <p className="case-summary">{project.summary}</p>
        <ul className="portfolio-tags" aria-label={`${project.name} technologies`}>
          {project.stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <div className="portfolio-actions">
          <Link className="portfolio-primary" href={route} prefetch={false} aria-label={`Open ${project.name} case study`}>Open case study</Link>
          {project.demo && <Link className="portfolio-text-link" href={`${route}#demo`} prefetch={false} aria-label={`Watch the ${project.name} demo`}>Watch demo</Link>}
          <a className="portfolio-text-link" href={project.githubUrl} aria-label={`${project.name} repository`}>GitHub</a>
        </div>
      </div>
      <div className="case-art"><PortfolioArt kind={art} /></div>
    </article>
  );
}

export function ProjectGallery() {
  const [category, setCategory] = useState<ProjectCategory | "All">("All");
  const shown = projects.filter((project) => category === "All" || project.categories.includes(category));

  return (
    <>
      <div className="project-filters" role="group" aria-label="Filter projects by category">
        {(["All", ...projectCategories] as const).map((item) => (
          <button key={item} type="button" aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>
        ))}
        <span className="project-result-count" aria-live="polite">{shown.length} projects</span>
      </div>
      {shown.map((project) => <CaseCard project={project} key={project.slug} />)}
    </>
  );
}
