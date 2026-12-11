<p align="center">
  <img src="public/brand/logo.png" alt="CapCapacity" width="72" height="72">
</p>

<h1 align="center">CapCapacity — Public Site</h1>

<p align="center">
  The public-facing website for <strong>CapCapacity</strong>, a B2B platform that connects companies with idle industrial capacity to companies that need it.
</p>

<p align="center">
  <a href="https://www.capcapacity.tech"><strong>www.capcapacity.tech</strong></a>
</p>

<p align="center">
  <a href="https://github.com/CVPBT/public/actions/workflows/ci.yml"><img src="https://github.com/CVPBT/public/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"></a>
  <img src="https://img.shields.io/badge/license-proprietary-red" alt="License: proprietary">
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs&logoColor=white" alt="Next.js 16">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript 5">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/pnpm-12-F69220?logo=pnpm&logoColor=white" alt="pnpm 12">
</p>

![CapCapacity landing page](docs/screenshot.webp)

## Overview

This repository contains the public marketing site for CapCapacity: the landing page, product story, FAQ and legal pages, in Portuguese and English. The authenticated product lives in a separate application at [app.capcapacity.tech](https://app.capcapacity.tech).

The public site has no database, authentication or server-side secrets. It is a statically rendered Next.js application whose only dynamic responsibilities are locale negotiation and hand-off of product routes to the app.

## Highlights

- **Bilingual** — Portuguese (`pt`, default) and English (`en`), with locale-prefixed URLs, translated metadata and canonical/hreflang alternates.
- **Marketing landing page** — hero, value proposition, how it works, categories, use cases, FAQ, contact and CTAs.
- **Legal pages** — privacy policy and terms, with canonical slugs per locale.
- **Product hand-off** — product routes such as `/market`, `/offers` or `/sign-in` are redirected to the app with HTTP `308`, preserving locale, path and query string.
- **SEO** — per-page metadata, Open Graph and Twitter cards, sitemap, robots and web manifest.
- **Motion** — accessible reveal and page transitions built with [Motion](https://motion.dev/), respecting reduced-motion preferences.
- **Security headers** — CSP, HSTS, frame protection and a restrictive permissions policy, configured in [`next.config.ts`](next.config.ts).
- **Quality gates** — Biome, TypeScript and production build checks in CI.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| UI | [React 19](https://react.dev/) |
| Language | [TypeScript 5](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) |
| i18n | [next-intl 4](https://next-intl.dev/) |
| Motion | [Motion](https://motion.dev/) |
| Linting and formatting | [Biome 2](https://biomejs.dev/) |
| Package manager | [pnpm 12](https://pnpm.io/) |
| Hosting | [Vercel](https://vercel.com/) |

## Getting started

**Requirements:** Node.js 22 (see [`.nvmrc`](.nvmrc)) and pnpm 12 (see `packageManager` in [`package.json`](package.json)).

```bash
git clone git@github.com:CVPBT/public.git
cd public
cp .env.example .env.local
pnpm install
pnpm dev
```

Open <http://localhost:3001/pt>. The public site runs on port `3001`; the authenticated app uses `3000`.

### Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production | Canonical origin of the public site, e.g. `https://www.capcapacity.tech`. Used for canonical URLs, Open Graph URLs and the sitemap. |
| `NEXT_PUBLIC_APP_URL` | Production | Origin of the authenticated app, e.g. `https://app.capcapacity.tech`. Used by product-route redirects and CTAs. |

Both variables are public by design (`NEXT_PUBLIC_*`) and must never contain secrets.

### Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server on port `3001`. |
| `pnpm build` | Create a production build. |
| `pnpm start` | Serve the production build on port `3001`. |
| `pnpm lint` | Run Biome checks (lint and formatting). |
| `pnpm check` | Run Biome and apply safe fixes. |
| `pnpm format` | Format files with Biome. |
| `pnpm typecheck` | Run TypeScript without emitting files. |
| `pnpm verify` | Run lint, typecheck and build — the same gates as CI. |
| `pnpm clean` | Remove the Next.js build output. |

## Project structure

```text
.
├── docs/                  # Repository assets (README screenshot)
├── messages/              # pt/en translation catalogues
├── public/                # Brand assets, images and icons
├── src/
│   ├── app/
│   │   ├── [locale]/      # Pages: home and legal documents
│   │   ├── globals.css    # Design tokens and global styles
│   │   ├── manifest.ts    # Web app manifest
│   │   ├── robots.ts      # robots.txt
│   │   └── sitemap.ts     # sitemap.xml
│   ├── components/        # Shared UI, layout and motion primitives
│   ├── features/legal/    # Legal document renderer
│   ├── i18n/              # Locale routing and request configuration
│   ├── lib/               # SEO, URL and public-route helpers
│   └── proxy.ts           # Locale negotiation and product-route redirects
├── next.config.ts         # Security headers and image configuration
└── package.json
```

## Routes

| Route | Content |
| --- | --- |
| `/pt`, `/en` | Landing page |
| `/pt/legal/privacidade` | Privacy policy (Portuguese) |
| `/pt/legal/termos` | Terms of service (Portuguese) |
| `/en/legal/privacy` | Privacy policy (English) |
| `/en/legal/terms` | Terms of service (English) |

Product routes (for example `/market`, `/offers`, `/company`, `/sign-in`) are redirected with HTTP `308` to `NEXT_PUBLIC_APP_URL`, preserving locale, path and query string. Non-canonical legal slugs also redirect to their canonical locale equivalent.

## Internationalization

- Locales: `pt` (default) and `en`; both always appear in the URL (`localePrefix: "always"`).
- Copy lives in [`messages/pt.json`](messages/pt.json) and [`messages/en.json`](messages/en.json). Update both when changing user-facing text.
- Metadata, canonical URLs and `hreflang` alternates are generated per locale in [`src/lib/seo.ts`](src/lib/seo.ts).

## Deployment

The site is deployed on Vercel from the `main` branch.

- **Project:** `capcapacity-site`
- **Canonical domain:** <https://www.capcapacity.tech> (the apex domain redirects to `www`)
- **Build command:** `pnpm build`
- **Root directory:** repository root
- **Node.js:** 22 (from `.nvmrc`)

Configure `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_APP_URL` in the Vercel project for both Production and Preview environments. No database, storage, auth provider or server secret is required.

For the repository social preview, upload [`docs/social-preview.jpg`](docs/social-preview.jpg) in **Settings → General → Social preview**. GitHub does not expose this setting through its API.

## Security

Security headers are defined in [`next.config.ts`](next.config.ts). Please do not open public issues for vulnerabilities — see [SECURITY.md](SECURITY.md) for the private reporting process.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). This is a proprietary company website; external contributions are accepted at CapCapacity's discretion.

## License

Copyright © 2026 CapCapacity. All rights reserved. See [LICENSE](LICENSE). The CapCapacity name, logo and brand assets may not be used without prior written permission.
