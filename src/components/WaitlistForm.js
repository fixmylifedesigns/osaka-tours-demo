"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { MAILCHIMP_URL, subscribe, cleanMsg, isValidEmail } from "@/lib/mailchimp";

export default function WaitlistForm() {
  const { t } = useLanguage();
  const w = t.waitlist;
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [message, setMessage] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setStatus("error");
      setMessage(w.invalid);
      return;
    }
    setStatus("sending");
    setMessage("");
    try {
      const data = await subscribe(email.trim());
      const msg = cleanMsg(data?.msg);
      if (data?.result === "success") {
        setStatus("success");
        setMessage(w.success);
        setEmail("");
      } else if (/already subscribed/i.test(msg)) {
        setStatus("success");
        setMessage(w.already);
      } else {
        setStatus("error");
        setMessage(msg || w.error);
      }
    } catch {
      setStatus("error");
      setMessage(w.error);
    }
  };

  if (!MAILCHIMP_URL) {
    return (
      <p className="rounded-xl border border-neon/40 bg-night/40 px-4 py-4 text-paper">
        🏮 {w.comingSoon}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="waitlist-email" className="sr-only">
          Email
        </label>
        <input
          id="waitlist-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={w.placeholder}
          className="min-h-12 w-full flex-1 rounded-xl border border-night-3 bg-night px-4 text-base text-paper placeholder:text-mute/60 focus:outline-none focus:ring-2 focus:ring-cyan"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="min-h-12 rounded-xl bg-neon px-6 font-bold text-night shadow-[0_0_18px_rgba(255,61,139,0.55)] transition hover:bg-neon-dark disabled:opacity-60"
        >
          {status === "sending" ? w.sending : w.button}
        </button>
      </div>
      <p
        role="status"
        aria-live="polite"
        className={`mt-3 min-h-6 text-sm ${status === "success" ? "text-cyan" : "text-[#ff9db5]"}`}
      >
        {message}
      </p>
    </form>
  );
}
