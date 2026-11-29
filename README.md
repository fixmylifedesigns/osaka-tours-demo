# Osaka Tours (demo)

A waitlist site for Osaka night tours (food, neon streets, local bars), in English, Spanish and Japanese.
Live at **https://osakatours.netlify.app**.

Built with Next.js (App Router, JavaScript, Tailwind CSS, `src/` folder), hosted on Netlify,
with a Mailchimp waitlist, a Netlify Forms contact form and a Stripe Payment Link (test mode).

## Where to change things

| To change… | Edit |
| --- | --- |
| Any text (EN / ES / JA) | `src/lib/translations.js` |
| Colors and fonts | `src/app/globals.css` |
| Osaka photo, page layout | `src/components/HomePage.js` |
| Contact form fields | `src/components/ContactForm.js` **and** `public/__forms.html` (same names) |
| The PDF buyers download | `public/osaka-tours-website-prompt.pdf` |

Every push to `main` deploys automatically on Netlify.

## Netlify environment variables

Set in Netlify → Project configuration → Environment variables. Redeploy after changing them.

| Name | What it is |
| --- | --- |
| `NEXT_PUBLIC_MAILCHIMP_URL` | Mailchimp embedded form action URL (`/subscribe/post?…` or `/subscribe/post-json?…`) |
| `NEXT_PUBLIC_MAILCHIMP_TAGS` | Mailchimp tag ID for `demo-website` (a number) |
| `NEXT_PUBLIC_STRIPE_PAYMENT_LINK` | Stripe Payment Link URL (test mode for now) |

If a variable is missing, that part of the page shows a friendly "coming soon" message instead of breaking.

## Stripe Payment Link setup

After payment, the link redirects to:

```
https://osakatours.netlify.app/thank-you?session_id={CHECKOUT_SESSION_ID}
```

The thank-you page shows the PDF download. This is a demo: the PDF is a public file, so it isn't truly locked.

## Run locally

```bash
npm install
npm run dev
```
