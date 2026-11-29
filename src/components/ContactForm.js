"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { isValidEmail } from "@/lib/mailchimp";

// Netlify Forms: the hidden copy of this form lives in public/__forms.html.
// Field names here must match that file exactly.
export default function ContactForm() {
  const { t, lang } = useLanguage();
  const c = t.contact;
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [message, setMessage] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (
      !String(data.get("name") || "").trim() ||
      !isValidEmail(String(data.get("email") || "")) ||
      !String(data.get("message") || "").trim()
    ) {
      setStatus("error");
      setMessage(c.invalid);
      return;
    }

    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      setMessage(c.success);
      form.reset();
    } catch {
      setStatus("error");
      setMessage(c.error);
    }
  };

  const field =
    "mt-1.5 block w-full rounded-xl border border-sumi/15 bg-white px-4 py-3 text-base text-sumi placeholder:text-sumi/35 focus:border-shu focus:outline-none focus:ring-2 focus:ring-shu/20";

  return (
    <form name="contact" method="POST" onSubmit={onSubmit} noValidate className="space-y-4">
      <input type="hidden" name="form-name" value="contact" />
      <input type="hidden" name="language" value={lang} />
      <p hidden>
        <label>
          Don’t fill this out: <input name="bot-field" />
        </label>
      </p>

      <label className="block text-sm font-medium">
        {c.name}
        <input name="name" type="text" autoComplete="name" required className={field} />
      </label>
      <label className="block text-sm font-medium">
        {c.email}
        <input name="email" type="email" inputMode="email" autoComplete="email" required className={field} />
      </label>
      <label className="block text-sm font-medium">
        {c.message}
        <textarea name="message" rows={5} required className={field} />
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="min-h-12 w-full rounded-xl bg-sumi px-6 font-medium text-washi transition hover:bg-shu disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? c.sending : c.button}
      </button>
      <p
        role="status"
        aria-live="polite"
        className={`min-h-6 text-sm ${status === "success" ? "text-[#3f6b3a]" : "text-shu"}`}
      >
        {message}
      </p>
    </form>
  );
}
