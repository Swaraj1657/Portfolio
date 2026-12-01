import { profile } from "../../config/profile";

function SkyLockIllustration() {
  return (
    <svg className="project-illustration" viewBox="0 0 460 260" aria-hidden="true">
      <g fill="none" stroke="#bfd0ac" opacity=".2">
        <ellipse cx="230" cy="130" rx="165" ry="104" />
        <ellipse cx="230" cy="130" rx="131" ry="77" />
        <path d="M56 130h348M230 15v230" strokeDasharray="3 7" />
      </g>
      <g fill="none" stroke="#aaba9a" strokeWidth="2" strokeLinecap="round">
        <path d="M130 121H92v40h-30m269-40h37v40h30" />
        <path d="M148 42h-38M350 42h-38M148 58h-26m216 0h-26" opacity=".55" />
      </g>
      <g fill="#d4bb83"><circle cx="60" cy="160" r="4" /><circle cx="401" cy="160" r="4" /></g>
      <rect x="144" y="48" width="172" height="166" rx="13" fill="#34483e" stroke="#819683" strokeWidth="2" />
      {[63, 110, 157].map((y) => (
        <g key={y} transform={`translate(156 ${y})`}>
          <rect width="148" height="38" rx="5" fill="#273b33" stroke="#6a8271" />
          <circle cx="16" cy="19" r="4" fill="#b4cd91" />
          <path d="M30 16h66m-66 7h42m49-9v11m8-11v11m8-11v11" fill="none" stroke="#779383" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}

export function Portfolio() {
  const { education, experience, featuredProject, research } = profile;

  return (
    <section id="portfolio" className="portfolio" aria-labelledby="portfolio-heading">
      <header className="portfolio-header">
        <div>
          <p className="portfolio-kicker">Portfolio</p>
          <h2 id="portfolio-heading">{profile.name}</h2>
          <p className="portfolio-role">{profile.role}</p>
        </div>
        <nav className="portfolio-navigation" aria-label="Portfolio sections">
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#research">Research</a>
          <a href="#skills">Skills</a>
          <a href="#achievements">Achievements</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="projects" className="portfolio-projects" aria-labelledby="projects-heading">
        <h3 id="projects-heading">Projects</h3>
        <article className="project-feature">
          <div className="project-art"><SkyLockIllustration /></div>
          <div className="project-details">
            <h4>{featuredProject.name}</h4>
            <p>{featuredProject.summary}</p>
            <ul className="portfolio-tags" aria-label="Project focus">
              {featuredProject.areas.map((area) => <li key={area}>{area}</li>)}
            </ul>
            <div className="portfolio-actions">
              <a className="portfolio-primary" href={featuredProject.liveUrl}>Open {featuredProject.name}</a>
              <a className="portfolio-text-link" href={featuredProject.githubUrl}>SkyLock on GitHub</a>
            </div>
          </div>
        </article>
        <div className="project-list">
          {profile.projects.map((project) => (
            <article className="project-secondary" key={project.name}>
              <h4>{project.name}</h4>
              <p>{project.summary}</p>
              <ul className="portfolio-tags" aria-label={`${project.name} technologies`}>
                {project.areas.map((area) => <li key={area}>{area}</li>)}
              </ul>
              <a className="portfolio-text-link" href={project.githubUrl}>{project.name} repository</a>
            </article>
          ))}
        </div>
      </section>

      <div className="portfolio-grid">
        <section id="experience" aria-labelledby="experience-heading">
          <h3 id="experience-heading">Experience</h3>
          <h4>{experience.employer}</h4>
          <p>{experience.title} <span className="portfolio-date">· Started {experience.started}</span></p>
          <ul className="work-list">
            {experience.details.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
        </section>

        <section id="research" aria-labelledby="research-heading">
          <h3 id="research-heading">Research</h3>
          <h4>{research.datasetTitle}</h4>
          <p>{research.summary}</p>
          <div className="portfolio-actions research-links">
            <a className="portfolio-text-link" href={research.datasetDoi}>View the dataset</a>
            <a className="portfolio-text-link" href={research.githubUrl}>Research repository</a>
          </div>
        </section>

        <section id="skills" aria-labelledby="skills-heading">
          <h3 id="skills-heading">Skills</h3>
          <ul className="portfolio-tags">
            {profile.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </section>

        <section id="education" aria-labelledby="education-heading">
          <h3 id="education-heading">Education</h3>
          <h4>{education.school}</h4>
          <p>{education.degree}</p>
          <p>Expected graduation {education.graduation}</p>
        </section>
      </div>

      <section id="achievements" className="portfolio-honors" aria-labelledby="achievements-heading">
        <h3 id="achievements-heading">Achievements</h3>
        <div className="portfolio-grid">
          <div>
            <h4>Hackathons</h4>
            <ul className="work-list">{profile.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}</ul>
          </div>
          <div>
            <h4>Certificates</h4>
            <ul className="work-list">{profile.certificates.map((certificate) => <li key={certificate}>{certificate}</li>)}</ul>
          </div>
        </div>
      </section>

      <section id="contact" className="portfolio-contact" aria-labelledby="contact-heading">
        <div>
          <h3 id="contact-heading">Contact</h3>
          <p>Connect with me on GitHub or LinkedIn.</p>
        </div>
        <div className="portfolio-actions research-links">
          <a className="portfolio-text-link" href={profile.githubUrl}>GitHub profile</a>
          <a className="portfolio-primary" href={profile.linkedinUrl}>LinkedIn profile</a>
        </div>
      </section>
    </section>
  );
}
