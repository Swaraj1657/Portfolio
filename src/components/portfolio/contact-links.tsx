import { contact } from "../../config/contact";
import { profile } from "../../config/profile";

export function ContactLinks() {
  return (
    <div className="portfolio-actions contact-actions">
      <a className="contact-link contact-email" href={contact.email}>Email</a>
      <a className="contact-link contact-phone" href={contact.phone}>Call</a>
      <a className="contact-link contact-linkedin" href={profile.linkedinUrl}>LinkedIn</a>
      <a className="contact-link contact-github" href={profile.githubUrl}>GitHub</a>
    </div>
  );
}
