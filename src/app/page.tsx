import Image from "next/image";
import { Portfolio } from "../components/portfolio/portfolio";
import { SceneViewport } from "../components/workshop/scene/scene-viewport";
import { WorkshopScene } from "../components/workshop/scene/workshop-scene";
import { WorkshopProvider } from "../components/workshop/scene/workshop-context";
import { WorkshopTools } from "../components/workshop/scene/workshop-tools";
import { WorkshopDialog } from "../components/workshop/panels/workshop-dialog";
import { profile } from "../config/profile";

function GitHubMark() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.06c-3.08.66-3.73-1.3-3.73-1.3-.5-1.28-1.23-1.62-1.23-1.62-1.01-.68.08-.67.08-.67 1.11.08 1.69 1.13 1.69 1.13.99 1.69 2.59 1.2 3.22.92.1-.72.38-1.2.7-1.48-2.46-.28-5.05-1.23-5.05-5.48 0-1.21.43-2.2 1.14-2.98-.11-.28-.5-1.41.11-2.94 0 0 .93-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.22 2.66.11 2.94.71.77 1.14 1.77 1.14 2.98 0 4.26-2.6 5.2-5.07 5.47.4.35.76 1.01.76 2.05v3.04c0 .3.2.64.76.53A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="workshop-shell mx-auto">
      <header className="workshop-header flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image src="/workshop-mark.svg" alt="" width={34} height={34} loading="eager" />
          <div>
            <h1 className="wordmark">{profile.workshopName}</h1>
            <p className="tagline">{profile.tagline}</p>
          </div>
        </div>
        <nav className="workshop-navigation" aria-label="Main navigation">
          <a className="workshop-portfolio-link" href="#portfolio">Portfolio</a>
          <a className="github-link inline-flex items-center gap-2" href={profile.githubUrl}>
            <GitHubMark />
            <span>GitHub</span>
          </a>
        </nav>
      </header>
      <main>
        <WorkshopProvider>
          <figure id="workshop" aria-label="Workshop introduction" className="workshop-figure">
            <p className="pan-hint">Swipe to explore the room.</p>
            <div className="scene-frame">
              <SceneViewport>
                <WorkshopScene />
              </SceneViewport>
            </div>
            <WorkshopTools />
          </figure>
          <WorkshopDialog />
        </WorkshopProvider>
        <Portfolio />
      </main>
    </div>
  );
}
