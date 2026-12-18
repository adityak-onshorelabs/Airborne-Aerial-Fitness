# Airborne Aerial Fitness — Website

A brand, discovery, and app-conversion website for **Airborne Aerial Fitness** (airbornefitnessindia.com), a premium boutique fitness studio in Mumbai (Lower Parel + Mazgaon). The site covers the activities, the studio and what Airborne offers, with real photos and videos, and sends visitors to **the Airborne app or WhatsApp**. It shows **no prices and no class timings**: booking, schedules, payments and memberships live in the app.

## Architecture

A **multi-page** site (Next.js App Router). The home page is a cinematic, scroll-driven showcase; the interior nav pages share a deliberately distinct editorial art language ("The Dossier").

| Route | Purpose |
|-------|---------|
| `/`         | Home — cinematic showcase + hub (hero, brand, signature aerial pin-scene, class icon strip, video showcase, community, call-back form, app) |
| `/aerial`   | Signature discipline — silk & hoop, what you build, from-zero path, safety |
| `/classes`  | Each class described (from Zuno class types) with "Download the App" / "Chat on WhatsApp", format index, how a class runs, levels, call-back form |
| `/kids`     | Age bands, what kids build, parent reassurance |
| `/studios`  | Locations with landmarks + phone numbers, first-visit flow, facilities, call-back form |
| `/why`      | Reasons + the Airborne standard |
| `/train`    | "Train with Airborne": teacher training courses (WYA), brochures, sign-up form |
| `/faq`      | Editorial accordion |
| `/download` | Bare landing with both store buttons (the QR target) |

Shared chrome (Header, custom Cursor, floating WhatsApp button, ScrollSmoother wrapper, Footer) lives in `app/layout.tsx` so it persists across route changes. The header shows the active nav link via `usePathname`.

## Stack

- **Next.js 16** (App Router, TypeScript, Turbopack)
- **Tailwind CSS** with OKLCH design tokens (`app/globals.css`)
- **Framer Motion** scroll reveals + **GSAP** ScrollSmoother/ScrollTrigger for the home pin-scenes (both respect `prefers-reduced-motion`)
- Fonts via `next/font/google`: **Libre Caslon Display** (display) + **Montserrat** (body/labels)

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run qr         # regenerate public/qr.svg from siteConfig.app.qrUrl
```

## Project structure

```
app/
  layout.tsx      fonts, SEO metadata, JSON-LD, shared chrome
  page.tsx        home composition
  aerial|classes|kids|studios|why|faq/page.tsx   interior routes (+ per-page metadata)
  globals.css
components/
  layout/       Header (sticky nav + active link + mobile drawer), Footer, PageHero
  sections/     home sections (Hero, BrandIntro, SignatureAerial, ExploreGrid,
                FormatsStrip, WhyAirborne, Facilities, Locations, AppDownload,
                Community, StudioFormats, AdultsKids, Faq, FinalCta)
  editorial/    interior "Dossier" kit — kit.tsx (EditorialHero, EditorialSection,
                Plate, PosterCta, IndexKicker) + FaqList
  ui/           primitives (Eyebrow, KeyLabel, Cta…), MediaFrame, Parallax,
                StoreButtons, QrCode, Marquee, icons, Logo
lib/
  site-config.ts  ← ALL outbound URLs + contact + phones + WhatsApp + form
                    recipient + locations + nav (edit here only)
  content.ts      ← evergreen copy + the central image manifest (IMG), class
                    icon map, video slots, call-back options
  courses.ts      ← teacher training courses for /train (add / remove / hide)
  forms.ts        ← form → email delivery (FormSubmit)
  zuno.ts         ← class types (descriptions only) from the booking backend
  motion.ts       shared animation variants
  gsap/           register + SmoothScrollProvider
public/
  photos/       real Airborne photos (every photo slot points here)
  icons/        the client's class icon artwork (from "AAF - Window (3)" PDF)
  brochures/    course brochure PDFs (compressed)
  videos/       (create) client videos for the video showcase
  qr.svg, og.jpg, favicon.svg
scripts/        generate-qr.mjs
```

## Store links, WhatsApp + QR (single-place edits)

Everything outbound reads from **`lib/site-config.ts`**:

- `app.appStoreUrl` / `app.playStoreUrl` — live store listings.
- `app.qrUrl` — what the QR encodes. After changing it, run `npm run qr`.
- `whatsapp.number` — **PLACEHOLDER (`910000000000`) until the client confirms the number.** Digits only, country code first. Drives the floating button and every "Chat on WhatsApp" button.
- `contact.phones`, `contact.email`, `locations.*` (address, landmark, maps link).

## Forms (call back + course sign-up)

Both forms email their entries to `siteConfig.forms.recipient` (interim: airbornefitnessindia@gmail.com) through [FormSubmit](https://formsubmit.co), so there is no backend or API key.

**Before launch:** submit one test entry from the live site. FormSubmit then emails an "Activate Form" link to the recipient inbox; click it once. Entries sent before activation are not delivered. Changing the recipient needs a new activation.

## Swapping content & imagery

- **Photos** → `PHOTO` / `IMG` in `lib/content.ts`, files in `public/photos`. Only real Airborne photos: no AI-generated or stock images. Slots for classes with no photo yet use the client's icon artwork (`/icons/...`), which `Plate` renders contained on a paper ground.
- **Class icons** → `classArt` in `lib/content.ts`. "Aerial Silk & Hoop" shows both icons until the client decides whether to split it; Kids uses the Aerial Fitness icon until a kids icon is chosen; Dance has no icon in the set yet (falls back to a line icon).
- **Videos** → `videoShowcase.videos` in `lib/content.ts`: put an MP4 in `public/videos` and set `src`. Empty slots show "Video coming soon".
- **Courses** → `lib/courses.ts`. Copy an entry to add one, delete it or set `hidden: true` to remove it. `price` stays `null` (not shown) until the client confirms.
- **Copy** → `lib/content.ts`.
- **Testimonials** in `lib/content.ts` are marked `placeholder: true`. Replace with real, approved quotes before public launch.

## Content rules (do not break)

No prices, fees, packages, GST, plan comparisons, class timings, schedules or timetables anywhere on the site. Where a visitor would look for them, show the two buttons ("Download the App" + "Chat on WhatsApp", `components/ui/ContactButtons.tsx`). No AI-generated imagery.

## Deploy

Deploy-ready for **Vercel** (`vercel.json` included). Push the repo and import, or:

```bash
npx vercel        # preview
npx vercel --prod # production
```

No backend, database or CMS. `/classes` reads class descriptions from the Zuno booking API at build/revalidate time (hourly), with a frozen fallback in `lib/zuno-fallback.ts`.

## SEO / a11y / performance

- Per-page metadata + canonicals, Open Graph, Twitter card, favicon, and `LocalBusiness` JSON-LD for both studios (`app/layout.tsx`).
- Semantic landmarks, single `h1` per page, keyboard-navigable nav/drawer/FAQ, visible focus rings, AA contrast, reduced-motion support.
- `next/image` responsive images, lazy below-the-fold; static prerender for every route.
