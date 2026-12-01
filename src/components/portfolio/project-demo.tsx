"use client";

import { useState } from "react";
import type { PortfolioProject } from "../../config/projects";

export function ProjectDemo({ name, demo }: { name: string; demo: NonNullable<PortfolioProject["demo"]> }) {
  const [loaded, setLoaded] = useState(false);
  if (demo.kind === "video") return (
    <section id="demo" className="project-section" aria-labelledby="demo-heading">
      <h2 id="demo-heading">Project demo</h2>
      <video className="project-embedded-video" src={demo.url} preload="none" controls playsInline aria-label={`${name} demo`} />
      <a className="portfolio-text-link" href={demo.url}>Open the demo video</a>
    </section>
  );

  return (
    <section id="demo" className="project-section" aria-labelledby="demo-heading">
      <h2 id="demo-heading">Project demo</h2>
      <div className="project-demo-frame" data-vertical={demo.vertical || undefined}>
        {loaded ? (
          <iframe title={`${name} video demo`} src={`https://www.youtube-nocookie.com/embed/${demo.id}?autoplay=1`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        ) : (
          <button type="button" className="project-play" onClick={() => setLoaded(true)}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m8 4 13 8L8 20z" /></svg>
            Play {name} demo
          </button>
        )}
      </div>
      <a className="portfolio-text-link" href={`https://www.youtube.com/watch?v=${demo.id}`}>Watch on YouTube</a>
    </section>
  );
}
