# valu-app.com

The Valu landing site: a hub page (`/`) plus product pages for Valu Groceries (`/groceries/`) and
Valu Finance (`/finance/`). Static React + Vite build, served by Cloudflare (Workers static assets) at https://valu-app.com,
the same way as the Groceries and Finance apps.

The apps themselves live elsewhere: https://groceries.valu-app.com and https://pwa.valu-app.com (Finance),
both on Cloudflare.

## Develop

```
pnpm install
pnpm dev        # http://localhost:3000
pnpm check      # type-check
pnpm build      # writes dist/ (plus groceries/, finance/ and 404.html via scripts/postbuild.mjs)
```

## Deploy

`wrangler.jsonc` defines the Cloudflare Worker `valu-website` (static files from `dist/`, custom domain `valu-app.com`).
Connected to GitHub in Cloudflare (Workers Builds), every push to `main` builds with `pnpm run build` and deploys.
Manual deploy from this folder: `pnpm run deploy` (needs `wrangler login`).
Security headers live in `client/public/_headers`.

## Notes

- No analytics, no third-party scripts or fonts: Lato is self-hosted (`@fontsource/lato`), and a strict
  Content-Security-Policy is set in `client/index.html`.
- `.project-config.json` (from the Manus export) holds Manus credentials and is git-ignored. Never commit it.
- The original 2020 landing animation is backed up in `../valu-app.com backup (2020 Firebase site)`.
