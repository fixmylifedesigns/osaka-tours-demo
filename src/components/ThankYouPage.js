"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import { Header, Footer } from "./SiteChrome";

export const PDF_PATH = "/osaka-tours-website-prompt.pdf";

// Stripe sends people here with ?session_id=cs_test_... after checkout.
const hasSession = () =>
  (new URLSearchParams(window.location.search).get("session_id") || "").startsWith("cs_");

export default function ThankYouPage() {
  const { t } = useLanguage();
  const paid = useSyncExternalStore(() => () => {}, hasSession, () => null); // null = checking

  return (
    <div className="flex min-h-screen flex-col">
      <Header homeLinks={false} />
      <main className="mx-auto flex w-full max-w-xl flex-1 items-center px-4 py-20">
        <div className="w-full rounded-3xl border border-night-3 bg-night-2 p-8 text-center">
          <p className="text-5xl" aria-hidden="true">🏮</p>
          {paid === null ? null : paid ? (
            <>
              <h1 className="mt-4 font-display text-3xl neon-pink">{t.thankYou.title}</h1>
              <p className="mt-3 text-mute">{t.thankYou.text}</p>
              <a
                href={PDF_PATH}
                download
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-neon px-6 font-bold text-night transition hover:bg-neon-dark"
              >
                {t.thankYou.button}
              </a>
            </>
          ) : (
            <p className="mt-4 text-mute">{t.thankYou.noSession}</p>
          )}
          <p className="mt-8">
            <Link href="/" className="text-sm text-cyan underline underline-offset-4">
              {t.thankYou.back}
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
