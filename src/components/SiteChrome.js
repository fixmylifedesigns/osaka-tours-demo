"use client";

import Link from "next/link";
import { LANGUAGES } from "@/lib/translations";
import { useLanguage } from "./LanguageProvider";

function Hanko({ className = "" }) {
  // Small red "seal" logo with 旅 (travel)
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-9 w-9 items-center justify-center rounded-md bg-lantern font-display text-lg text-paper shadow-[0_0_14px_rgba(255,90,54,0.7)] ${className}`}
    >
      旅
    </span>
  );
}

export function LanguageSwitch() {
  const { lang, setLang } = useLanguage();
  return (
    <div className="flex rounded-full border border-night-3 bg-night-2/80 p-0.5 text-xs font-medium">
      {LANGUAGES.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => setLang(l.code)}
          aria-pressed={lang === l.code}
          className={`rounded-full px-2.5 py-1.5 transition ${
            lang === l.code ? "bg-neon text-night" : "text-mute hover:text-paper"
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}

export function Header({ homeLinks = true }) {
  const { t } = useLanguage();
  return (
    <header className="sticky top-0 z-40 border-b border-night-3 bg-night/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Hanko />
          <span className="font-display text-lg tracking-wide">Osaka Tours</span>
        </Link>
        {homeLinks && (
          <nav className="hidden items-center gap-6 text-sm text-mute md:flex">
            <a href="#tours" className="hover:text-neon">{t.nav.tours}</a>
            <a href="#waitlist" className="hover:text-neon">{t.nav.waitlist}</a>
            <a href="#faq" className="hover:text-neon">{t.nav.faq}</a>
            <a href="#contact" className="hover:text-neon">{t.nav.contact}</a>
          </nav>
        )}
        <LanguageSwitch />
      </div>
    </header>
  );
}

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="mt-auto">
      <div className="lantern-row h-8" aria-hidden="true" />
      <div className="bg-night-2 text-mute">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 py-8 text-center text-sm sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-2.5">
            <Hanko className="h-7 w-7 text-sm" />
            <span className="font-display text-paper">Osaka Tours</span>
            <span>· {t.footer.made}</span>
          </div>
          <div className="flex flex-col gap-1 sm:items-end">
            <a
              href="https://unsplash.com/photos/busy-street-at-night-with-many-bright-neon-signs-Jeu9kPj8qVY"
              className="underline decoration-mute/40 underline-offset-4 hover:text-paper"
              target="_blank"
              rel="noreferrer"
            >
              {t.footer.photo}
            </a>
            <span>
              © 2026 · {t.footer.demo}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
