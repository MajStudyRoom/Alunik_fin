# ALUNIK — static site

A fully static React + Vite build of the ALUNIK site. No backend, database or
custom server is required.

## Development

```bash
npm install
npm run dev
```

## Build the static site

```bash
npm run build
```

The exported site is written to `dist/`. Upload that folder to any static host
(Netlify, Vercel, GitHub Pages, Cloudflare Pages, or a plain web server). The
build uses relative asset paths, so it also works from a sub-folder.

The compiled JS and CSS are inlined into `dist/index.html`, so that file can
also be opened directly from the filesystem (double-click it) without a server.
Keep the `assets/` and `fonts/` folders next to it — images and local fonts are
still loaded from there.

To preview the production build locally:

```bash
npm run preview
```

## Checkout

The checkout validates the form in the browser and opens the thank-you overlay.
No order data is sent anywhere by default (demo mode).

To receive real submissions without running a server, create a form endpoint
with a service such as [Formspree](https://formspree.io/) and set it at build
time:

```bash
# .env.local
VITE_ORDER_ENDPOINT=https://formspree.io/f/your-form-id
```

The browser POSTs JSON to that endpoint; everything else stays static.

## Optional settings

Copy `.env.example` to `.env.local` and fill in any of:

- `VITE_PRODUCT_PRICE_UAH`
- `VITE_TELEGRAM_URL`
- `VITE_TIKTOK_URL`
- `VITE_INSTAGRAM_URL`
- `VITE_ORDER_ENDPOINT`

## Deploy to GitHub Pages

The repo includes `.github/workflows/deploy.yml`, which builds the site and
publishes `dist/` on every push to `main`.

1. Push the project to a GitHub repository (branch `main`).
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push again (or run the workflow manually). The site appears at
   `https://<user>.github.io/<repo>/`.

Optional settings (`VITE_*` values from `.env.example`) can be added under
**Settings → Secrets and variables → Actions → Variables** and are picked up at
build time. Routing uses `#checkout`, so no server rewrite rules are needed.
