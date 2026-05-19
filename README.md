# Fine & Shine Furnishers — Luxury Furniture Showroom Website

A production-ready, fully responsive website for **Fine & Shine Furnishers**, a luxury
furniture showroom in Ludhiana, Punjab. Built with the Next.js 14 App Router,
TypeScript, Tailwind CSS and Framer Motion — designed with a cinematic, editorial,
luxury-minimalist aesthetic and optimised for local SEO.

---

## ✨ Highlights

- **4 pages** — Home, About, Collections, Contact
- **Luxury design system** — matte black, warm beige, walnut, soft white and gold
  accents; Playfair Display + Inter typography
- **Cinematic motion** — scroll-triggered reveals, parallax, animated counters,
  carousels and a one-time intro curtain
- **Interactive collections** — category filtering, live search, customizable-only
  toggle and a quick-view product modal; supports `?category=slug` deep links
- **Lead generation** — enquiry form, floating WhatsApp button, sticky mobile
  call/WhatsApp/directions bar, click-to-call everywhere
- **SEO ready** — per-page metadata, Open Graph + Twitter cards, JSON-LD structured
  data (`FurnitureStore`, `FAQPage`, `BreadcrumbList`, `ItemList`, `WebSite`),
  `sitemap.xml` and `robots.txt`
- **Accessible & fast** — semantic markup, keyboard-friendly, reduced-motion
  support, statically generated pages

---

## 🚀 Getting Started

Requires **Node.js 18.17+**.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open <http://localhost:3000> in your browser.

```bash
# Production build
npm run build
npm run start
```

> The first build downloads the Playfair Display and Inter fonts from Google
> Fonts, so an internet connection is required for `npm run dev` / `npm run build`.

---

## 📁 Project Structure

```
fine-and-shine/
├── app/
│   ├── layout.tsx          # Root layout, fonts, global metadata, schema
│   ├── page.tsx            # Home page
│   ├── about/page.tsx      # About / brand story
│   ├── collections/        # Collections page + interactive client
│   ├── contact/            # Contact page + enquiry form
│   ├── globals.css         # Design tokens & component classes
│   ├── sitemap.ts          # Auto-generated sitemap.xml
│   ├── robots.ts           # Auto-generated robots.txt
│   ├── not-found.tsx       # Branded 404 page
│   └── icon.svg            # Favicon
├── components/
│   ├── sections/           # Page sections (Hero, Reviews, FAQ, Map…)
│   ├── ui/                 # Reusable primitives (cards, modal, headings…)
│   └── JsonLd.tsx          # Structured-data components
├── lib/
│   ├── data.ts             # Categories, products, reviews, FAQs, content
│   └── utils.ts            # Business config + helpers (single source of truth)
└── public/
    └── og-image.jpg        # Social share image (1200×630)
```

---

## ✏️ Customising Content

All business information lives in **`lib/utils.ts`** (the `site` object) — brand
name, address, phone, hours, social links and map embed. All catalogue content
(categories, products, reviews, FAQs, timeline) lives in **`lib/data.ts`**.
Update these two files to change content site-wide.

Product photography currently uses curated Unsplash images. To use real product
photos, place them in `public/` and update the `image` fields in `lib/data.ts`.

Before going live, also update:

- `site.url` in `lib/utils.ts` — set to the final production domain
- `site.email` — set to a real business inbox
- `public/og-image.jpg` — replace with branded artwork if desired (1200×630)

---

## 🌐 Deploying

The site is a standard Next.js app and deploys anywhere Next.js is supported.

**Vercel (recommended):**

1. Push this folder to a GitHub repository.
2. Import the repository at <https://vercel.com/new>.
3. Vercel auto-detects Next.js — no extra configuration needed. Click **Deploy**.

After deploying, point the custom domain at Vercel and update `site.url`.

---

## 🔍 SEO Notes

- Each page exports its own `metadata` with targeted keywords for Ludhiana
  furniture searches.
- Structured data is injected via `components/JsonLd.tsx` for rich results.
- After launch, submit `https://your-domain.com/sitemap.xml` to Google Search
  Console and verify the Google Business Profile is linked.

---

Built for **Fine & Shine Furnishers** · Model Town Road, Ludhiana, Punjab.
