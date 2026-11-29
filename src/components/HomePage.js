"use client";

import { useLanguage } from "./LanguageProvider";
import { Header, Footer } from "./SiteChrome";
import WaitlistForm from "./WaitlistForm";
import ContactForm from "./ContactForm";

// Dotonbori at night. Photo: Sarmat Batagov on Unsplash (credited in the footer).
const HERO_PHOTO =
  "https://images.unsplash.com/photo-1764069138714-bcc6783b8e48?auto=format&fit=crop&w=1920&q=70";

// Stripe Payment Link (test mode). Set NEXT_PUBLIC_STRIPE_PAYMENT_LINK in Netlify.
const PAYMENT_LINK = process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK || "";

// Soft neon glows that drift over the hero photo: [left %, top %, size px, color, seconds]
const GLOWS = [
  [8, 20, 220, "#ff3d8b", 9],
  [70, 10, 260, "#2de2ff", 12],
  [40, 60, 200, "#ffcc4d", 10],
  [85, 65, 180, "#ff5a36", 8],
];

function Glows() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {GLOWS.map(([left, top, size, color, seconds], i) => (
        <span
          key={i}
          className="glow"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: size,
            height: size,
            background: color,
            animationDuration: `${seconds}s`,
          }}
        />
      ))}
    </div>
  );
}

function SectionTitle({ kicker, title }) {
  return (
    <div className="mb-8">
      <p className="text-sm font-bold tracking-[0.2em] text-cyan uppercase">{kicker}</p>
      <h2 className="mt-2 font-display text-3xl sm:text-4xl">{title}</h2>
    </div>
  );
}

const NUMERALS = ["壱", "弐", "参"];

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main>
        {/* HERO */}
        <section className="relative isolate flex min-h-[88svh] items-end overflow-hidden bg-night">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={HERO_PHOTO}
            alt="Dotonbori in Osaka at night, with a paper lantern and neon signs"
            className="absolute inset-0 -z-10 h-full w-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/60 to-night/10" />
          <Glows />

          <p className="vertical-text neon-pink flicker absolute top-10 right-5 hidden font-display text-2xl sm:block md:right-10 md:text-3xl">
            {t.hero.vertical}
          </p>

          <div className="relative mx-auto w-full max-w-6xl px-4 pt-32 pb-14 sm:px-6 sm:pb-20">
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-night/50 px-3 py-1 text-xs tracking-wider text-cyan backdrop-blur sm:text-sm">
              🏮 {t.hero.eyebrow}
            </p>
            <h1 className="mt-5 max-w-3xl font-display text-4xl leading-tight text-paper sm:text-6xl">
              {t.hero.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-paper/85 sm:text-lg">
              {t.hero.subtitle}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#waitlist"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-neon px-6 font-bold text-night shadow-[0_0_24px_rgba(255,61,139,0.6)] transition hover:bg-neon-dark"
              >
                {t.hero.ctaPrimary}
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-cyan/60 px-6 font-medium text-cyan transition hover:bg-cyan/10"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section id="tours" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionTitle kicker={t.features.kicker} title={t.features.title} />
          <div className="grid gap-5 md:grid-cols-3">
            {t.features.items.map((item, i) => (
              <article
                key={i}
                className="relative overflow-hidden rounded-2xl border border-night-3 bg-night-2 p-6"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -top-3 right-2 font-display text-7xl opacity-60 ${i === 1 ? "neon-cyan" : "neon-pink"}`}
                >
                  {NUMERALS[i]}
                </span>
                <div className="relative">
                  <div className="mb-4 h-1 w-10 rounded-full bg-lantern shadow-[0_0_10px_rgba(255,90,54,0.8)]" />
                  <h3 className="font-display text-xl">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-mute">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* WAITLIST */}
        <section id="waitlist" className="px-4 sm:px-6">
          <div className="mx-auto max-w-6xl rounded-3xl bg-gradient-to-r from-neon via-lantern to-cyan p-[2px] shadow-[0_0_40px_rgba(255,61,139,0.25)]">
            <div className="relative overflow-hidden rounded-[calc(1.5rem-2px)] bg-night-2 px-6 py-12 sm:px-12 sm:py-16">
              <div
                aria-hidden="true"
                className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-neon/25 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-cyan/20 blur-3xl"
              />
              <div className="relative grid gap-8 md:grid-cols-2 md:items-center">
                <div>
                  <SectionTitle kicker={t.waitlist.kicker} title={t.waitlist.title} />
                  <p className="-mt-4 leading-relaxed text-mute">{t.waitlist.text}</p>
                </div>
                <WaitlistForm />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
          <SectionTitle kicker={t.faq.kicker} title={t.faq.title} />
          <div className="divide-y divide-night-3 rounded-2xl border border-night-3 bg-night-2">
            {t.faq.items.map((item, i) => (
              <details key={i} className="group px-5 py-4 sm:px-6">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-lg font-bold">
                  {item.q}
                  <span className="faq-plus text-2xl leading-none text-neon transition-transform">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-mute">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* DEMO SHOP (Stripe test mode) */}
        <section className="py-4">
          <div className="lantern-row h-8" aria-hidden="true" />
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
            <div className="grid gap-8 rounded-3xl border border-night-3 bg-night-2 p-6 sm:p-10 md:grid-cols-[220px_1fr] md:items-center">
              <div
                aria-hidden="true"
                className="mx-auto flex aspect-[3/4] w-40 flex-col justify-between rounded-lg border border-neon/50 bg-gradient-to-br from-night to-night-3 p-4 shadow-[0_0_30px_rgba(255,61,139,0.35)] md:w-full"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-lantern font-display text-paper">
                  旅
                </span>
                <div>
                  <p className="font-display text-lg leading-snug">The prompt that built this site</p>
                  <p className="mt-2 text-xs text-cyan">PDF · EN</p>
                </div>
              </div>
              <div>
                <p className="text-sm font-bold tracking-[0.2em] text-cyan uppercase">{t.shop.kicker}</p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl">{t.shop.title}</h2>
                <p className="mt-3 leading-relaxed text-mute">{t.shop.text}</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <span className="font-display text-3xl text-gold">{t.shop.price}</span>
                  {PAYMENT_LINK ? (
                    <a
                      href={PAYMENT_LINK}
                      className="inline-flex min-h-12 items-center justify-center rounded-xl bg-neon px-6 font-bold text-night shadow-[0_0_18px_rgba(255,61,139,0.55)] transition hover:bg-neon-dark"
                    >
                      {t.shop.button}
                    </a>
                  ) : (
                    <span className="inline-flex min-h-12 items-center justify-center rounded-xl bg-night-3 px-6 text-mute">
                      {t.shop.comingSoon}
                    </span>
                  )}
                </div>
                <p className="mt-4 rounded-lg border border-gold/30 bg-gold/10 px-3 py-2 text-sm text-paper/85">
                  {t.shop.testNote}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <SectionTitle kicker={t.contact.kicker} title={t.contact.title} />
              <p className="-mt-4 max-w-md leading-relaxed text-mute">{t.contact.text}</p>
              <p className="vertical-text neon-cyan flicker mt-10 hidden font-display text-5xl md:block">
                大阪の夜
              </p>
            </div>
            <div className="rounded-2xl border border-night-3 bg-night-2 p-6 sm:p-8">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
