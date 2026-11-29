"use client";

import Link from "next/link";
import { LANGUAGES } from "@/lib/translations";
import { useLanguage } from "./LanguageProvider";

function Hanko({ className = "" }) {
  // Small red "seal" logo with 旅 (travel)
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-9 w-9 items-center justify-center rounded-md bg-shu font-serif text-lg font-bold text-washi shadow-sm ${className}`}
    >
      旅
    </span>
  );
}

export function LanguageSwitch() {
  const { lang, setLang } = useLanguage();
  return (
    <div className="flex rounded-full border border-sumi/15 bg-white/70 p-0.5 text-xs font-medium">
      {LANGUAGES.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => setLang(l.code)}
          aria-pressed={lang === l.code}
          className={`rounded-full px-2.5 py-1.5 transition ${
            lang === l.code ? "bg-sumi text-washi" : "text-sumi/70 hover:text-sumi"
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
    <header className="sticky top-0 z-40 border-b border-sumi/10 bg-washi/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Hanko />
          <span className="font-serif text-lg font-bold tracking-wide">Osaka Tours</span>
        </Link>
        {homeLinks && (
          <nav className="hidden items-center gap-6 text-sm text-sumi/80 md:flex">
            <a href="#tours" className="hover:text-shu">{t.nav.tours}</a>
            <a href="#waitlist" className="hover:text-shu">{t.nav.waitlist}</a>
            <a href="#faq" className="hover:text-shu">{t.nav.faq}</a>
            <a href="#contact" className="hover:text-shu">{t.nav.contact}</a>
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
      <div className="seigaiha h-10" aria-hidden="true" />
      <div className="bg-sumi text-washi/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 py-8 text-center text-sm sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-2.5">
            <Hanko className="h-7 w-7 text-sm" />
            <span className="font-serif text-washi">Osaka Tours</span>
            <span>· {t.footer.made}</span>
          </div>
          <div className="flex flex-col gap-1 sm:items-end">
            <a
              href="https://unsplash.com/photos/busy-street-at-night-with-many-bright-neon-signs-Jeu9kPj8qVY"
              className="underline decoration-washi/30 underline-offset-4 hover:text-washi"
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
