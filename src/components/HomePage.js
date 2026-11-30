"use client";

import { useLanguage } from "./LanguageProvider";
import { Header, Footer } from "./SiteChrome";
import WaitlistForm from "./WaitlistForm";
import ContactForm from "./ContactForm";

const HERO_PHOTO =
  "https://images.unsplash.com/photo-1764069138714-bcc6783b8e48?auto=format&fit=crop&w=1920&q=70";

// Stripe Payment Link (test mode). Set NEXT_PUBLIC_STRIPE_PAYMENT_LINK in Netlify.
const PAYMENT_LINK = process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK || "";

// Fixed positions so the server and browser draw the same petals.
const PETALS = [
  [4, 11, 0], [12, 14, 3], [21, 10, 6], [30, 16, 1], [38, 12, 8], [47, 15, 4],
  [55, 11, 7], [63, 17, 2], [72, 13, 9], [80, 10, 5], [88, 15, 1.5], [95, 12, 6.5],
];

function Petals() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {PETALS.map(([left, duration, delay], i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: `${left}%`,
            animationDuration: `${duration}s, ${duration / 3}s`,
            animationDelay: `${delay}s, ${delay}s`,
            width: `${10 + (i % 4) * 2}px`,
            height: `${8 + (i % 4) * 1.5}px`,
          }}
        />
      ))}
    </div>
  );
}

function SectionTitle({ kicker, title, light = false }) {
  return (
    <div className="mb-8">
      <p className={`text-sm font-medium tracking-[0.2em] uppercase ${light ? "text-sakura" : "text-shu"}`}>
        {kicker}
      </p>
      <h2 className={`mt-2 font-serif text-3xl font-bold sm:text-4xl ${light ? "text-washi" : ""}`}>
        {title}
      </h2>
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
        <section className="relative isolate flex min-h-[88svh] items-end overflow-hidden bg-sumi">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={HERO_PHOTO}
            alt="Dotonbori in Osaka at night, with a paper lantern and street lights"
            className="absolute inset-0 -z-10 h-full w-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-sumi via-sumi/55 to-sumi/10" />
          <Petals />

          <p className="vertical-text absolute top-10 right-5 hidden font-serif text-2xl text-washi text-outline sm:block md:right-10 md:text-3xl">
            {t.hero.vertical}
          </p>

          <div className="mx-auto w-full max-w-6xl px-4 pt-32 pb-14 sm:px-6 sm:pb-20">
            <p className="inline-flex items-center gap-2 rounded-full border border-washi/25 bg-sumi/30 px-3 py-1 text-xs tracking-wider text-sakura backdrop-blur sm:text-sm">
              🌸 {t.hero.eyebrow}
            </p>
            <h1 className="mt-5 max-w-3xl font-serif text-4xl leading-tight font-bold text-washi text-outline-lg sm:text-6xl">
              {t.hero.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-washi text-outline sm:text-lg">
              {t.hero.subtitle}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#waitlist"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-shu px-6 font-medium text-washi shadow-lg shadow-shu/30 transition hover:bg-shu-dark"
              >
                {t.hero.ctaPrimary}
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-washi/40 px-6 font-medium text-washi transition hover:bg-washi/10"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>
        </section>

        {/* AT A GLANCE */}
        <section aria-label={t.glance.label} className="border-b border-sumi/10 bg-white/60">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4 text-sm sm:px-6">
            <span className="text-xs font-medium tracking-[0.2em] text-shu uppercase">{t.glance.label}</span>
            {t.glance.items.map((item, i) => (
              <span key={i} className="flex items-center gap-2 text-sumi/80">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-shu" />
                {item}
              </span>
            ))}
          </div>
        </section>

        {/* FEATURES */}
        <section id="tours" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionTitle kicker={t.features.kicker} title={t.features.title} />
          <div className="grid gap-5 md:grid-cols-3">
            {t.features.items.map((item, i) => (
              <article
                key={i}
                className="relative overflow-hidden rounded-2xl border border-sumi/10 bg-white/70 p-6 shadow-sm"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-4 -right-1 font-serif text-8xl font-bold text-sakura/50"
                >
                  {NUMERALS[i]}
                </span>
                <div className="relative">
                  <div className="mb-4 h-1 w-10 rounded-full bg-shu" />
                  <h3 className="font-serif text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-sumi/75">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ROUTE */}
        <section className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
          <SectionTitle kicker={t.route.kicker} title={t.route.title} />
          <ol className="relative space-y-8 border-l-2 border-sakura pl-8">
            {t.route.items.map(([place, text], i) => (
              <li key={i} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-0.5 -left-[2.65rem] flex h-7 w-7 items-center justify-center rounded-full bg-shu font-serif text-sm font-bold text-washi"
                >
                  {i + 1}
                </span>
                <h3 className="font-serif text-xl font-bold">{place}</h3>
                <p className="mt-1.5 leading-relaxed text-sumi/75">{text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-sumi/60">{t.route.note}</p>
        </section>

        {/* WAITLIST */}
        <section id="waitlist" className="px-4 sm:px-6">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-sumi px-6 py-12 sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-sakura-deep/30 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-shu/30 blur-3xl"
            />
            <div className="relative grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <SectionTitle kicker={t.waitlist.kicker} title={t.waitlist.title} light />
                <p className="-mt-4 leading-relaxed text-washi/75">{t.waitlist.text}</p>
              </div>
              <WaitlistForm />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
          <SectionTitle kicker={t.faq.kicker} title={t.faq.title} />
          <div className="divide-y divide-sumi/10 rounded-2xl border border-sumi/10 bg-white/70">
            {t.faq.items.map((item, i) => (
              <details key={i} className="group px-5 py-4 sm:px-6">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-serif text-lg font-bold">
                  {item.q}
                  <span className="faq-plus text-2xl leading-none text-shu transition-transform">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-sumi/75">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* DEMO SHOP (Stripe test mode) */}
        <section className="seigaiha py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="grid gap-8 rounded-3xl border border-sumi/10 bg-washi p-6 shadow-sm sm:p-10 md:grid-cols-[220px_1fr] md:items-center">
              <div
                aria-hidden="true"
                className="mx-auto flex aspect-[3/4] w-40 flex-col justify-between rounded-lg bg-gradient-to-br from-sumi to-[#3b2f2b] p-4 text-washi shadow-xl md:w-full"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-shu font-serif font-bold">
                  旅
                </span>
                <div>
                  <p className="font-serif text-lg leading-snug font-bold">The prompt that built this site</p>
                  <p className="mt-2 text-xs text-sakura">PDF · EN</p>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium tracking-[0.2em] text-shu uppercase">{t.shop.kicker}</p>
                <h2 className="mt-2 font-serif text-2xl font-bold sm:text-3xl">{t.shop.title}</h2>
                <p className="mt-3 leading-relaxed text-sumi/75">{t.shop.text}</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <span className="font-serif text-3xl font-bold">{t.shop.price}</span>
                  {PAYMENT_LINK ? (
                    <a
                      href={PAYMENT_LINK}
                      className="inline-flex min-h-12 items-center justify-center rounded-xl bg-shu px-6 font-medium text-washi transition hover:bg-shu-dark"
                    >
                      {t.shop.button}
                    </a>
                  ) : (
                    <span className="inline-flex min-h-12 items-center justify-center rounded-xl bg-sumi/10 px-6 text-sumi/60">
                      {t.shop.comingSoon}
                    </span>
                  )}
                </div>
                <p className="mt-4 rounded-lg bg-sakura/30 px-3 py-2 text-sm text-sumi/80">{t.shop.testNote}</p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <SectionTitle kicker={t.contact.kicker} title={t.contact.title} />
              <p className="-mt-4 max-w-md leading-relaxed text-sumi/75">{t.contact.text}</p>
              <p className="vertical-text mt-10 hidden font-serif text-5xl text-sakura-deep/60 md:block">
                大阪の夜
              </p>
            </div>
            <div className="rounded-2xl border border-sumi/10 bg-white/70 p-6 shadow-sm sm:p-8">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
