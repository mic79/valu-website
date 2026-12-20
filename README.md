# valu-app.com

The Valu landing site: a hub page (`/`) plus product pages for Valu Groceries (`/groceries/`) and
Valu Finance (`/finance/`). Static React + Vite build, hosted on GitHub Pages at https://valu-app.com.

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

Every push to `main` runs `.github/workflows/deploy.yml`, which builds and publishes `dist/` to GitHub Pages.
`client/public/CNAME` keeps the custom domain `valu-app.com`.

## Notes

- No analytics, no third-party scripts or fonts: Lato is self-hosted (`@fontsource/lato`), and a strict
  Content-Security-Policy is set in `client/index.html`.
- `.project-config.json` (from the Manus export) holds Manus credentials and is git-ignored. Never commit it.
- The original 2020 landing animation is backed up in `../valu-app.com backup (2020 Firebase site)`.
