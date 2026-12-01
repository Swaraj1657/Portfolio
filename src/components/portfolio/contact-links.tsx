import { contact } from "../../config/contact";
import { profile } from "../../config/profile";

export function ContactLinks() {
  return (
    <div className="portfolio-actions contact-actions">
      <a className="portfolio-primary" href={contact.email}>Email Swaraj</a>
      <a className="portfolio-text-link" href={contact.phone}>Call Swaraj</a>
      <a className="portfolio-text-link" href={profile.linkedinUrl}>LinkedIn</a>
      <a className="portfolio-text-link" href={profile.githubUrl}>GitHub</a>
    </div>
  );
}
