# MaharashtraCoders

Portfolio and freelance web development studio website for **Nikhil Thote**, Freelance Website Developer in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra, India.

## Local Development & Build

```sh
pnpm install
pnpm dev
pnpm build
pnpm preview
```

## Configuration (`.env`)

Copy `.env.example` to `.env` before deploying to production:

- `VITE_SITE_URL`: Your real production domain (e.g. `https://example.com`). Controls `<link rel="canonical">`, `og:url`, JSON-LD URLs, `dist/sitemap.xml`, and `dist/robots.txt`. Never use a `localhost` or preview URL.
- `VITE_GA_MEASUREMENT_ID`: Your Google Analytics 4 ID (`G-XXXXXXXXXX`). Tracking stays inactive until a valid ID is supplied.
- `VITE_GOOGLE_SITE_VERIFICATION`: Verification token from Google Search Console (optional HTML tag method).
- `VITE_CONTACT_ENDPOINT`: HTTPS endpoint accepting JSON POST submissions from the Contact form. Until configured, the form validates input honestly and directs visitors to send via email app or WhatsApp without claiming automatic delivery.
- `VITE_OWNER_PHOTO_BASE` & `VITE_OWNER_PHOTO_EXT`: Path stem for Nikhil Thote's real portrait photo (place `nikhil-thote.avif`, `nikhil-thote.webp`, and `nikhil-thote.jpg` inside `public/images/`, then set `VITE_OWNER_PHOTO_BASE=/images/nikhil-thote`).
- `VITE_WEDDING_DEMO_URL`: Optional live external URL for the Demo Website card on `/wedding-websites` (can also be configured directly in `src/data/wedding.ts`).

## Configurable Content Modules

- `src/data/plans.ts`: Website Development Plans (`Starter ₹1,999`, `Basic ₹3,999`, `Standard ₹7,999`, `Premium ₹12,999`, `Advanced ₹19,999`) with customizable feature lists, scope notes, and WhatsApp enquiry templates.
- `src/data/wedding.ts`: Compact Wedding Website package (`₹999`, configurable features, and `demoUrl` field rendered inside `/wedding-websites`).

## 301 Redirects

- Netlify / Cloudflare Pages: `public/_redirects` is copied into `dist/_redirects`.
- Vercel: `vercel.json` defines `301` redirects, clean URLs, and cache/security headers.
- Nginx / Apache: configure matching `301` rules for `/home`, `/about-me`, `/services/*`, and `/ecommerce-website-development` if hosting on a custom VPS.
