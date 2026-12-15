"use client";

import { useState, type FormEvent } from "react";
import { waLink } from "@/lib/site";

export function WhatsAppForm({
  heading,
  successText = "Terima kasih! Pesan diteruskan ke WhatsApp kami.",
  children,
  submitLabel = "Send",
}: {
  heading: string;
  successText?: string;
  submitLabel?: string;
  children: React.ReactNode;
}) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const lines = [heading];
    for (const [k, v] of data.entries()) {
      if (v) lines.push(`${k}: ${v}`);
    }
    setSent(true);
    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    form.reset();
  }

  return (
    <form className="form reveal" onSubmit={onSubmit}>
      {children}
      <div className={`form-success${sent ? " show" : ""}`}>{successText}</div>
      <button className="btn btn-gold" type="submit">
        {submitLabel}
      </button>
    </form>
  );
}
