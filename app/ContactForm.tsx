"use client";

import { useState, type FormEvent } from "react";

export function ContactForm({ email }: { email: string }) {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = `Hello from ${name || "your website"}`;
    const body = `${message}\n\n${name}${from ? ` (${from})` : ""}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <label>
        <span className="sr-only">Your name</span>
        <input type="text" name="name" placeholder="Your name" autoComplete="name" required />
      </label>
      <label>
        <span className="sr-only">Your email</span>
        <input type="email" name="email" placeholder="Your email" autoComplete="email" required />
      </label>
      <label>
        <span className="sr-only">Message</span>
        <textarea name="message" placeholder="Message" rows={6} required />
      </label>
      <button type="submit">Send message</button>
      <p className="form-note" aria-live="polite">
        {sent ? "Your email app should open with the message filled in." : "Opens your email app with the message filled in."}
      </p>
    </form>
  );
}
