# Sammed Technologies

Official website for **Sammed Technologies** — a registered software company in
Ghana. We build web, mobile, desktop and business systems, and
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

Sammed Technologies is a registered software company in Ghana. Our work covers:

- Web, mobile, desktop and business systems development
- Software servicing for Microsoft Excel, TallyPrime, Manager.io, Infor SunSystems and QuickBooks
- IT hardware, networking and support

## Products

### Mini POS

Full-stack point-of-sale, inventory and accounting workspace for businesses in
Ghana: <https://mpos.sammedtech.com/>.

### School Manager

School administration workspace for primary and secondary schools:
<https://school.sammedtech.com/>. It covers admissions, staff, classes and
subjects, term billing, receipts and reversals, promotion and announcements.

Both products are driven by `src/content/products.ts` and rendered by
`src/components/sections/products.tsx`, which emits `SoftwareApplication` JSON-LD
for each one. Add a product to the `products` array to give it a homepage block.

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
| `/` | Homepage, including the Mini POS and School Manager product sections |
| `/products` | Product overview for Mini POS and School Manager |
| `/products/mini-pos` | Mini POS landing page (POS, inventory and accounting) |
| `/products/school-manager` | School Manager landing page (school management and fees) |
| `/services` | Service overview |
| `/services/[slug]` | Individual service pages, including custom software |
| `/apps` | Google Play catalogue |
| `/work` | App case studies |
| `/about` | Studio story and founder |
| `/contact` | WhatsApp / email project brief |
| `/privacy` | Website and app privacy notes |

## Keyword map

Each keyword has one primary landing page so the pages do not compete with each
other. Keep new copy aligned with this map when editing.

| Keyword | Landing page |
| --- | --- |
| Software development company in Ghana | `/` |
| Custom software development in Ghana | `/services/custom-software-development` |
| Mobile app development in Ghana | `/services/mobile-app-development` |
| Web application development Ghana | `/services/web-and-software-development` |
| School management system Ghana | `/products/school-manager` |
| POS software Ghana | `/products/mini-pos` |
| Inventory management software Ghana | `/products/mini-pos` |
| Accounting software for small businesses Ghana | `/products/mini-pos` |
| School fees management software Ghana | `/products/school-manager` |

## Editing content

All copy and data live in `src/content/`:

- `site.ts` — company details, nav, stats, contact helpers
- `apps.ts` — the Google Play apps, icons, screenshots and download figures
- `products.ts` — Mini POS and School Manager product details, links, modules, FAQs and pricing used by the homepage, product index and landing pages
- `services.ts` — service descriptions, deliverables, tools and outcomes
- `technologies.ts` — framework cards used in the homepage toolkit section
- `work.ts` — case studies used on `/work`

App icons and screenshots are stored in `public/apps/`. Replace them there and
update the paths in `apps.ts` if the listings change.

## Brand assets

- `public/samtech_logo.png` — full wolf lockup with wordmark and tagline
- `public/wolf-mark.png` — square wolf mark used in the header, footer and about card
- `public/wolf-icon.png` — wolf app icon
- `public/favicon.ico`, `public/favicon-48.png`, `public/favicon-96.png`,
  `public/favicon-192.png`, `public/favicon-512.png` and
  `public/apple-touch-icon.png` — favicon set used by browsers, Google Search and
  the web app manifest. `src/app/icon.png`, `src/app/apple-icon.png` and
  `src/app/favicon.ico` are the Next.js file-convention copies.
- `public/founder-sammed-twumasi.jpg` — founder portrait used on `/about` (stored locally because LinkedIn CDN URLs are signed and expire)
- `public/og.png` — 1200×630 social preview image


## SEO

- Per-page metadata and canonicals via `src/lib/metadata.ts`
- Open Graph / Twitter image at `public/og.png`
- `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts` and generated icons
- Favicon set (`/favicon.ico`, PNG sizes from 48 to 512 and an Apple touch icon)
  linked from `src/app/layout.tsx`; Google Search requires a crawlable favicon
  on the home page and may take a few weeks to show it
- JSON-LD for the organisation, website, services, mobile applications, products, FAQs and breadcrumbs
- `ItemList` of `SiteNavigationElement` entries (Products, Services, Apps, Work,
  About, Contact) to describe the primary navigation and support sitelinks
- Brand name variants (`Sammed Technology`, `Sammed Tech`, `Sammedtech`) in the
  organisation schema, keywords and footer
- A domain-migration reference: `site.formerDomain` (`sammedtechnologies.com`)
  is stated in the footer, the organisation schema
  (`disambiguatingDescription`) and `public/llms.txt`
- `public/llms.txt` for AI assistants and answer engines

The canonical production origin is **https://sammedtech.com** (no `www`), set in
`src/content/site.ts` (`site.url`). `www.sammedtech.com` permanently redirects
to it via `next.config.ts`.

### Verify ownership (Search Console / Bing)

Set these environment variables in the hosting dashboard, then redeploy:

| Variable | Purpose |
| --- | --- |
| `GOOGLE_SITE_VERIFICATION` | Google Search Console "HTML tag" verification token |
| `BING_SITE_VERIFICATION` | Bing Webmaster Tools `msvalidate.01` token |

They render as `<meta name="google-site-verification">` and
`<meta name="msvalidate.01">` on every page.

### IndexNow

`npm run seo:indexnow` reads the live sitemap and submits every URL to IndexNow
(Bing, Yandex, Seznam). The key is `public/9f2c4b7e8a1d43c6b5e07f2a86d9135c.txt`.
Google ignores IndexNow, so always submit the sitemap in Search Console too.

## Deployment

The project deploys as a standard Next.js app (Vercel, Netlify or any Node host).
Run `npm run build` and start with `npm run start`.

### Launch checklist for sammedtech.com

Code cannot submit a site to search engines on its own. These steps are required
once, in order:

1. **Make the apex domain primary in Vercel.** Project → Settings → Domains:
   add both `sammedtech.com` and `www.sammedtech.com`, then set
   `sammedtech.com` as the primary domain. Right now `sammedtech.com` redirects
   *to* `www`, which contradicts the canonicals and sitemap.
2. **Retire the old site.** `sammedtechnologies.com` and
   `sammedtechnology.vercel.app` still serve the previous website and currently
   outrank the new domain for "Sammed Technologies". In the old Vercel project,
   set the domain to **Redirect to another domain** →
   `https://sammedtech.com` (301). If the old project cannot be edited, redirect
   it at the registrar/DNS level. The site now states in the footer, JSON-LD and
   `llms.txt` that the old domain is retired, so finish this step first; do not
   hyperlink `sammedtechnologies.com` from the new site.
3. **Google Search Console.** Add a Domain property for `sammedtech.com`
   (DNS TXT verification covers every subdomain and survives host changes).
   Submit `https://sammedtech.com/sitemap.xml`.
4. **Migrate signals from the old domain.** Verify `sammedtechnologies.com` in
   Search Console, then use **Settings → Change of address** to point it at
   `sammedtech.com`. This is the fastest way to move brand rankings.
5. **Bing Webmaster Tools.** Add the site (or import from Search Console), set
   `BING_SITE_VERIFICATION`, submit the sitemap and run
   `npm run seo:indexnow`.
6. **Google Business Profile.** Create/claim "Sammed Technologies" in Ghana with
   the website, phone and service area. Brand searches in Ghana show the map pack
   above organic results.
7. **Point every profile at the new domain:** Google Play developer page website,
   founder and company LinkedIn, GitHub repository homepage, email signatures.
   Consistent inbound links are what convince Google that `sammedtech.com` is the
   company's real home.
8. Validate the JSON-LD at <https://search.google.com/test/rich-results> and
   request indexing for the homepage in Search Console.


## Contact

- Website: https://sammedtech.com
- Email: sammedtechnologies@gmail.com
- Phone / WhatsApp: +233 50 991 2357
- Location: Ghana
- Founder LinkedIn: https://www.linkedin.com/in/sammed-twumasi-71a742270/
