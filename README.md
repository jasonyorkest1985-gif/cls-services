# CLS Services — Cody Lane Services

Rebuilt from the original Base44 app into a plain Vite + React + Tailwind
+ shadcn/ui project you fully own.

## Run it

```bash
npm install
npm run dev
```

## What's real vs. placeholder

- **Copy** — pulled from your spec, real.
- **Images** — every photo is a placeholder from picsum.photos so the layout
  renders correctly. Search `PLACEHOLDER` in the codebase to find every spot
  that needs a real photo, then swap the `src` for your own file (put real
  images in `src/assets/` or `public/`).
- **Testimonials** — three placeholder quotes in
  `src/components/site/Testimonials.jsx`. Swap in real reviews when you have
  them.
- **Booking form** — fully wired, not a placeholder. See below.

## Booking form / lead capture

The original Base44 site saved bookings to an "Inquiry" entity. Since this
is a static Vite site, `api/booking.js` is a Vercel Serverless Function
that emails you every lead via Resend (resend.com). No database needed.

Setup:
1. Create a free Resend account and API key. (No npm install needed — the
   function calls Resend's HTTP API directly with fetch.)
2. In your Vercel project settings, add:
   - RESEND_API_KEY
   - LEAD_NOTIFICATION_EMAIL (where leads should land)
3. Update the `from:` address in `api/booking.js` to a domain you've
   verified in Resend.

Local dev note: Vite's dev server (`npm run dev`) does not run /api
routes — that's a Vercel-only convention. To test the booking form locally,
install the Vercel CLI and run `vercel dev` instead. Until Resend is
configured, submissions are just logged to the console instead of failing,
so the form still "works" during development.

## Project structure

```
src/
  components/
    ui/          shadcn primitives (button, input, label)
    site/        page sections (Navbar, Hero, Services, Gallery,
                 WhyCLS, Testimonials, Booking, Footer, Reveal)
  pages/
    Home.jsx     assembles all sections in order
  index.css      Tailwind + shadcn CSS variables, fonts
api/
  booking.js     serverless function for the booking form
tailwind.config.js  custom "ink"/"snow" colors + float/marquee/grow keyframes
```

## Deploying

Push to GitHub, import into Vercel — it auto-detects Vite and picks up
api/booking.js as a serverless function automatically. Add the env vars
from above in the Vercel dashboard before your first real lead comes in.
