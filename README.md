# Sammed Technologies

Official website for **Sammed Technologies** — a registered software company in
Pankrono, Kumasi, Ghana. We build web, mobile, desktop and business systems, and
provide software servicing for Microsoft Excel, TallyPrime, Manager.io, Infor
SunSystems and QuickBooks. The site presents our services, apps on Google Play,
selected work and contact details.

## Stack

- Next.js 16 (App Router) with React 19
- TypeScript
- Tailwind CSS 3
- `lucide-react` icons
- `geist` for self-hosted Geist Sans / Geist Mono

## Company

Sammed Technologies is a registered software company in Ghana, based in
Pankrono, Kumasi. Our work covers:

- Web, mobile, desktop and business systems development
- Software servicing for Microsoft Excel, TallyPrime, Manager.io, Infor SunSystems and QuickBooks
- IT hardware, networking and support

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm run start
```

## Pages

| Route | Description |
| --- | --- |
| `/` | Homepage |
| `/services` | Service overview |
| `/services/[slug]` | Individual service pages |
| `/apps` | Google Play catalogue |
| `/work` | App case studies |
| `/about` | Studio story and founder |
| `/contact` | WhatsApp / email project brief |
| `/privacy` | Website and app privacy notes |

## Editing content

All copy and data live in `src/content/`:

- `site.ts` — company details, nav, stats, contact helpers
- `apps.ts` — the Google Play apps, icons, screenshots and download figures
- `services.ts` — service descriptions, deliverables, tools and outcomes
- `technologies.ts` — framework cards used in the homepage toolkit section
- `work.ts` — case studies used on `/work`

App icons and screenshots are stored in `public/apps/`. Replace them there and
update the paths in `apps.ts` if the listings change.

## Brand assets

- `public/samtech_logo.png` — full wolf lockup with wordmark and tagline
- `public/wolf-mark.png` — square wolf mark used in the header, footer and about card
- `public/wolf-icon.png` — favicon / app icon
- `public/og.png` — 1200×630 social preview image


## SEO

- Per-page metadata and canonicals via `src/lib/metadata.ts`
- Open Graph / Twitter image at `public/og.png`
- `app/sitemap.ts` and `app/robots.ts`
- JSON-LD for the organisation, website, services and mobile applications

The production domain is **https://sammedtech.com**, set in `src/content/site.ts` (`site.url`).

## Deployment

The project deploys as a standard Next.js app (Vercel, Netlify or any Node host).
Run `npm run build` and start with `npm run start`.

## Contact

- Website: https://sammedtech.com
- Email: sammedtechnologies@gmail.com
- Phone / WhatsApp: +233 50 991 2357
- Address: Daisy Street, Pankrono, Kumasi, Ghana
- Founder LinkedIn: https://www.linkedin.com/in/sammed-twumasi-71a742270/
