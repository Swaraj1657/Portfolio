import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { artForProject, PortfolioArt } from "../../../components/portfolio/portfolio-art";
import { ProjectDemo } from "../../../components/portfolio/project-demo";
import { findProject, projects } from "../../../config/projects";

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const project = findProject((await params).slug);
  return project ? { title: `${project.name} | The Workshop`, description: project.summary } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = findProject((await params).slug);
  if (!project) notFound();
  const art = artForProject(project.slug);

  return (
    <main className="project-detail workshop-shell mx-auto">
      <nav className="project-breadcrumb" aria-label="Workshop navigation">
        <Link className="portfolio-text-link" href="/#projects">Back to projects</Link>
        <Link className="portfolio-text-link" href="/#workshop">Workshop</Link>
      </nav>
      <header className="project-hero" data-art={art}>
        <div>
          <p className="portfolio-kicker">{project.categories.join(" · ")}</p>
          <h1>{project.name}</h1>
          <p className="case-pitch">{project.pitch}</p>
          <p className="case-summary">{project.summary}</p>
          <div className="portfolio-actions">
            <a className="portfolio-primary" href={project.githubUrl}>View repository</a>
            {project.liveUrl && <a className="portfolio-text-link" href={project.liveUrl}>Open live project</a>}
            {project.demo && <a className="portfolio-text-link" href="#demo">Watch demo</a>}
          </div>
        </div>
        <div className="case-art"><PortfolioArt kind={art} /></div>
      </header>
      <section className="project-section" aria-labelledby="contribution-heading">
        <h2 id="contribution-heading">My contribution</h2>
        <p>{project.contribution}</p>
        <ul className="portfolio-tags" aria-label="Technology stack">
          {project.stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
        {project.teamSource && <a className="portfolio-text-link" href={project.teamSource}>Read the team write-up</a>}
      </section>
      <section className="project-section" aria-labelledby="architecture-heading">
        <h2 id="architecture-heading">Architecture</h2>
        <ol className="project-flow">
          {project.architecture.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
        </ol>
      </section>
      <section className="project-section" aria-labelledby="decisions-heading">
        <h2 id="decisions-heading">Engineering decisions</h2>
        <dl className="project-decisions">
          {project.decisions.map(({ title, text }) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
        </dl>
      </section>
      {project.demo && <ProjectDemo name={project.name} demo={project.demo} />}
      {project.preview && (
        <section className="project-section" aria-labelledby="preview-heading">
          <h2 id="preview-heading">Dashboard preview</h2>
          <figure className="project-preview">
            <Image src={project.preview.src} width={1600} height={1280} alt="Complynt executive dashboard design" sizes="(max-width: 800px) 90vw, 800px" />
            <figcaption>{project.preview.caption}</figcaption>
          </figure>
        </section>
      )}
    </main>
  );
}
