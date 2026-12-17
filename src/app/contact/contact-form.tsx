"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    }).catch(() => null);
    if (res?.ok) {
      form.reset();
      setStatus("sent");
    } else {
      const json = (await res?.json().catch(() => null)) as { error?: string } | null;
      setError(json?.error ?? "Sorry, something went wrong. Please DM us on Instagram.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="on-dark bg-ink p-6 text-white">
        <p className="display text-2xl">Message sent</p>
        <p className="mt-2 text-crest">Thanks! We&apos;ll get back to you soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label htmlFor="c-name" className="label">Name *</label>
        <input id="c-name" name="name" className="field" required autoComplete="name" maxLength={100} />
      </div>
      <div>
        <label htmlFor="c-email" className="label">Email *</label>
        <input id="c-email" name="email" type="email" className="field" required autoComplete="email" maxLength={120} />
      </div>
      <div>
        <label htmlFor="c-message" className="label">Message *</label>
        <textarea id="c-message" name="message" rows={6} className="field" required maxLength={5000} />
      </div>
      {/* Honeypot for bots */}
      <div aria-hidden="true" className="hidden">
        <label>
          Company <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {status === "error" && <p role="alert" className="border-l-4 border-ink bg-mist px-3 py-2 font-semibold">{error}</p>}
      <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
