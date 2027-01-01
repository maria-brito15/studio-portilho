# Studio Portilho

[Português](README.md) · **English**

A static, mobile-first one-page site for a beauty salon in Lourdes, Belo Horizonte. Built with Astro 7, strict TypeScript and Tailwind CSS 4, with booking through WhatsApp and deployment on Netlify.

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Playwright](https://img.shields.io/badge/tests-Playwright_+_axe--core-2EAD33?logo=playwright&logoColor=white)
![Node](https://img.shields.io/badge/node-%E2%89%A522.23-339933?logo=nodedotjs&logoColor=white)

**Demo:** https://studioportilho.netlify.app/ (in Portuguese)

<p align="center">
  <img src="docs/desktop.jpg" alt="Screenshot of the page on desktop" width="760" />
</p>
<p align="center">
  <img src="docs/mobile.jpg" alt="Screenshot of the page on mobile (top)" width="260" />
  &nbsp;
  <img src="docs/mobile-servicos.jpg" alt="Screenshot of the page on mobile (services)" width="260" />
</p>

## Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Implementation decisions](#implementation-decisions)
- [Image pipeline](#image-pipeline)
- [SEO and metadata](#seo-and-metadata)
- [Accessibility and performance](#accessibility-and-performance)
- [Tests](#tests)
- [Deployment](#deployment)

## Features

- Hair, eyebrow, hand and foot, and cosmetics services, each with its own WhatsApp booking message
- Gallery with category filter, a "view all" button and lightbox
- Carousel with photos of the salon
- Nail polish shelf: tapping a bottle paints the whole site, always with AA contrast
- Testimonials, address, opening hours and contact details
- Dedicated mobile menu

## Tech stack

| Layer | Choice |
|---|---|
| Framework | [Astro 7](https://astro.build/), `output: 'static'`, no client-side UI framework |
| Language | TypeScript (`strict`), checked with `astro check` |
| Styles | Tailwind CSS 4 via `@tailwindcss/vite`, semantic tokens in CSS custom properties |
| Typography | Cormorant Garamond and DM Sans via `@fontsource-variable`, self-hosted |
| Interaction | [Motion](https://motion.dev/) and minimal TypeScript scripts (menu, gallery, carousel) |
| Icons | `@lucide/astro`, inline SVG rendered at build time |
| Images | `astro:assets` (`<Picture>`, responsive AVIF/WebP) and custom `sharp` scripts |
| SEO | `@astrojs/sitemap`, generated `robots.txt`, JSON-LD `@graph` |
| Tests | Playwright (e2e) and `@axe-core/playwright` (WCAG A/AA) |
| Hosting | Netlify, with security and cache headers in `netlify.toml` |

## Getting started

```bash
git clone https://github.com/maria-brito15/studio-portilho.git
cd studio-portilho
nvm use            # Node 24 (.nvmrc); minimum 22.23.4
npm install
npm run dev        # http://localhost:4321
npm run check      # astro check (types + diagnostics)
npm run build      # outputs dist/
npm run preview    # serves dist/
npm run test:e2e   # build + Playwright + axe
```

Before running the tests for the first time: `npx playwright install chromium`.

## Project structure

```
src/
├── config/business.ts       # single source: contact, address, hours, WhatsApp messages
├── data/                    # typed content, separate from presentation
│   ├── services.ts          #   services by category, each with its booking message
│   ├── gallery.ts           #   filterable portfolio
│   ├── studio.ts            #   photos for the "Por dentro do Studio" carousel
│   ├── images.ts            #   image slots → file + alt
│   ├── team.ts, testimonials.ts
├── types/business.ts        # contracts (Business, Service, GalleryItem, …)
├── utils/
│   ├── whatsapp.ts          # CTA targets: WhatsApp → Instagram, never a made-up link
│   └── images.ts            # findImage(): import.meta.glob over src/assets/images
├── components/
│   ├── graphics/            # Visual (photo or fallback) + Graphic (brand compositions)
│   ├── layout/              # Header, Footer, MobileBar
│   └── sections/            # Hero, Services, Gallery, Testimonials, About, StudioCarousel, …
├── layouts/BaseLayout.astro # <head>, Open Graph, JSON-LD
├── scripts/                 # navigation.ts, gallery.ts, carousel.ts
└── styles/                  # tokens.css, global.css
tools/
├── enhance-photos.mjs       # evens out and upscales the source photos
└── generate-brand-assets.mjs# OG image and icons rendered with the project's fonts
tests/                       # site.spec.ts, seo.spec.ts, serve.mjs (static server for dist/)
```

Sections read only from `config/` and `data/`. Changing the phone number, opening hours or a service means editing a single file, and the change carries through to the UI, the JSON-LD and the WhatsApp messages.

## Implementation decisions

- **No client-side framework JavaScript.** The HTML is ready at build time. The JavaScript sent covers the mobile menu, gallery filter and lightbox, and the carousel, and respects `prefers-reduced-motion`. No content depends on a script to appear.
- **Colors from the salon itself.** Black, ivory and gold come from the brand. The supporting green was measured on the Studio's walls, from the photos, and is the initial value of `--tint`, which the backgrounds and buttons derive from.
- **Contextual CTAs.** Each service builds a `wa.me` link with its own message. Button labels are specific to their context, and a test ensures no CTA points to an invalid target.
- **Fallback without invented data.** If WhatsApp isn't configured, CTAs lead to the official Instagram. Sections without confirmed content show `[ADICIONAR …]` markers instead of made-up numbers or text.
- **Optional image per slot.** `<Visual>` looks for the file with `import.meta.glob`. If it exists, it renders `<Picture>`. If not, it renders the brand composition (`<Graphic>`) without breaking the layout.
- **Accessible gallery.** Filters are `<button aria-pressed>`. The lightbox uses the native `<dialog>`, with arrow-key navigation, closing with ESC and focus returned to the element that opened it.
- **Carousel with native scrolling.** `scroll-snap` with buttons and keyboard, no library. The step is calculated from the item's actual width.

## Image pipeline

`tools/enhance-photos.mjs` processes `originals/` (untouched sources) and writes to `src/assets/images/`, idempotently:

1. orientation normalized (EXIF) with `rotate()`
2. per-channel gains calculated from the image statistics (exposure towards a target luminance and color balance), applied with `linear`
3. +7% saturation, upscaling with `lanczos3` and moderate `sharpen`
4. mozjpeg JPEG at q90 with 4:4:4. Responsive AVIF/WebP variants are generated later by `astro:assets`

`tools/generate-brand-assets.mjs` renders the Open Graph banner and the icons (favicon, apple-touch, PWA) with Playwright/Chromium and the project's fonts.

## SEO and metadata

- `<title>`, `description`, canonical and `robots`
- Complete Open Graph and Twitter Card tags, with image dimensions and `alt`
- JSON-LD `@graph` with `WebSite`, `WebPage` and `BeautySalon`/`LocalBusiness`: `PostalAddress`, `OpeningHoursSpecification`, `areaServed` and `hasOfferCatalog`, with `Offer`/`Service` derived from `data/services.ts`
- `sitemap-index.xml` via `@astrojs/sitemap`, generated `robots.txt` and `manifest.webmanifest`

The domain comes from `SITE_URL` or Netlify's `URL` variable. Without a domain, the canonical and sitemap are omitted instead of pointing to an invented address.

## Accessibility and performance

- Semantic HTML, a single `h1`, `aria-labelledby` on each section and a "skip to content" link
- AA contrast checked with axe, `alt` on every image and touch targets of at least 44 px
- Self-hosted fonts, inlined critical CSS (`inlineStylesheets: 'auto'`) and compressed HTML
- `/_astro/*` served with `Cache-Control: immutable`, plus `nosniff`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy` headers

## Tests

`npm run test:e2e` creates the build and runs the tests against `dist/`, served by `tests/serve.mjs`:

| Suite | Coverage |
|---|---|
| `site.spec.ts` | no console errors and no overflow; axe WCAG A/AA; no technical photo labels exposed; invitation and button visible without scrolling on mobile; gallery filter and expansion; lightbox (open, navigate, ESC); mobile menu; CTA labels and targets; testimonials and cosmetics; carousel buttons |
| `seo.spec.ts` | meta, OG and Twitter tags; OG image, icons, manifest, robots and sitemap reachable; valid, consistent JSON-LD; heading hierarchy and `alt` |

## Deployment

Netlify, with `npm run build` as the build command and `dist/` as the publish folder (see `netlify.toml`). The site is fully static, with no functions and no SPA fallback.

---

Developed by [Duda P. Brito](https://dudabrito.netlify.app/)

Want to support the developer of this site? [Buy me a coffee on Ko-fi](https://ko-fi.com/dudapbrt) ☕ Donations go to the developer, not to the salon.
