import Image from "next/image";
import Link from "next/link";
import { certificates, internshipLetters } from "../../config/credentials";
import { profile } from "../../config/profile";
import { AvatarHead } from "../workshop/character/avatar-head";
import { ContactCharacter } from "./contact-character";
import { ContactForm } from "./contact-form";
import { ContactLinks } from "./contact-links";
import { PortfolioArt } from "./portfolio-art";
import { ProjectGallery } from "./project-gallery";

const sections = [
  ["projects", "Projects"], ["experience", "Experience"], ["research", "Research"],
  ["skills", "Toolbox"], ["achievements", "Achievements"], ["education", "Education"], ["contact", "Contact"],
] as const;

export function Portfolio() {
  const { education, experience, research } = profile;

  return (
    <section id="portfolio" className="portfolio" aria-labelledby="portfolio-heading">
      <header className="archive-masthead">
        <div>
          <p className="portfolio-kicker">Workshop archive</p>
          <h2 id="portfolio-heading">{profile.name}</h2>
          <p className="archive-role">{profile.role}</p>
        </div>
        <p className="archive-intro">I build backend services for real applications and work on computer vision projects that turn imagery into usable data.</p>
      </header>

      <div className="archive-layout">
        <nav className="archive-index" aria-label="Portfolio sections">
          {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          <a className="archive-room-link" href="#workshop">Back to workshop</a>
        </nav>

        <div className="archive-content">
          <section id="projects" className="archive-section" aria-labelledby="projects-heading">
            <div className="archive-section-heading">
              <h3 id="projects-heading">Projects</h3>
              <p>Explore backend systems, mobile apps, and applied AI.</p>
            </div>
            <ProjectGallery />
          </section>

          <section id="experience" className="archive-section" aria-labelledby="experience-heading">
            <div className="archive-section-heading"><h3 id="experience-heading">Experience</h3></div>
            <article className="archive-experience">
              <div>
                <div className="experience-brand">
                  <Image src={experience.logo} width={52} height={52} sizes="52px" alt="Velorithm logo" />
                  <div><h4>{experience.employer}</h4><p>{experience.title}</p></div>
                </div>
                <p className="archive-date">{experience.dateRange}</p>
                <p className="experience-summary">{experience.companySummary}</p>
                <div className="experience-links">
                  <a className="portfolio-text-link" href={experience.website}>Company website</a>
                  <a className="portfolio-text-link" href={experience.linkedin}>Company LinkedIn</a>
                </div>
              </div>
              <div>
                <h4>What I worked on</h4>
                <ul className="work-list">{experience.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                <ul className="experience-links experience-documents" aria-label="Internship documents">
                  {internshipLetters.map(({ title, slug }) => (
                    <li key={slug}><Link className="portfolio-text-link" href={`/credentials/${slug}`}>{title}</Link></li>
                  ))}
                </ul>
                <a className="experience-profile portfolio-text-link" href={profile.linkedinUrl}>
                  <svg className="experience-portrait" viewBox="-78 -228 156 180" width="30" height="30" aria-hidden="true">
                    <AvatarHead pose="front" light="#a5b780" />
                  </svg>
                  Swaraj on LinkedIn
                </a>
              </div>
            </article>
          </section>

          <section id="research" className="archive-section" aria-labelledby="research-heading">
            <div className="archive-section-heading"><h3 id="research-heading">Research</h3></div>
            <article className="archive-research">
              <div className="case-art"><PortfolioArt kind="research" /></div>
              <div>
                <h4>{research.datasetTitle}</h4>
                <p>{research.summary}</p>
                <div className="portfolio-actions">
                  <a className="portfolio-primary" href={research.datasetDoi}>View the dataset</a>
                  <a className="portfolio-text-link" href={research.githubUrl}>Research repository</a>
                </div>
              </div>
            </article>
          </section>

          <section id="skills" className="archive-section" aria-labelledby="skills-heading">
            <div className="archive-section-heading"><h3 id="skills-heading">Toolbox</h3></div>
            <div className="archive-toolbox">
              {profile.skillGroups.map(({ title, items }) => (
                <div key={title}><h4>{title}</h4><ul className="portfolio-tags">{items.map((item) => <li key={item}>{item}</li>)}</ul></div>
              ))}
            </div>
          </section>

          <section id="achievements" className="archive-section" aria-labelledby="achievements-heading">
            <div className="archive-section-heading"><h3 id="achievements-heading">Achievements</h3></div>
            <div className="archive-awards">
              <div><h4>Hackathons</h4><ul className="work-list">{profile.achievements.map((item) => <li key={item}>{item}</li>)}</ul></div>
              <div><h4>Certificates</h4><ul className="archive-credentials">{certificates.map((item) => (
                <li key={item.slug}><Link className="portfolio-text-link" href={`/credentials/${item.slug}`}>{item.title}</Link><span>{item.issuer} · {item.date}</span></li>
              ))}</ul></div>
            </div>
          </section>

          <section id="education" className="archive-section" aria-labelledby="education-heading">
            <div className="archive-section-heading"><h3 id="education-heading">Education</h3></div>
            <div className="archive-education">
              <div><h4>{education.school}</h4><p>{education.degree}</p></div>
              <p className="archive-date">Expected graduation {education.graduation}</p>
            </div>
          </section>

          <section id="contact" className="archive-contact" aria-labelledby="contact-heading">
            <div className="contact-character-side">
              <ContactCharacter />
              <p className="contact-caption">Any questions? Let’s talk.</p>
            </div>
            <div className="contact-content">
              <header className="contact-heading">
                <p className="portfolio-kicker">Open to opportunities</p>
                <h3 id="contact-heading">Let’s talk</h3>
                <p>Reach out about work, projects, or anything you’d like to discuss.</p>
              </header>
              <ContactLinks />
              <ContactForm />
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
