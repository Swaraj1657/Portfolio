"use client";

import type { FormEvent } from "react";
import { contact } from "../../config/contact";

const emailAddress = contact.email.replace(/^mailto:/, "");

export function ContactForm() {
  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name"));
    const email = String(formData.get("email"));
    const message = String(formData.get("message"));
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="contact-form" onSubmit={sendMessage}>
      <label htmlFor="contact-name">Name
        <input id="contact-name" name="name" autoComplete="name" maxLength={100} required />
      </label>
      <label htmlFor="contact-email">Email
        <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required />
      </label>
      <label htmlFor="contact-message">Message
        <textarea id="contact-message" name="message" rows={5} maxLength={2000} required />
      </label>
      <button className="contact-submit" type="submit">Send it <span aria-hidden="true">→</span></button>
      <p className="contact-form-hint">Your email app will open with the message ready to send.</p>
    </form>
  );
}
