# Morrow Cup

A specialty coffee shop storefront built with React, strict TypeScript, Vite, Tailwind CSS v4, Motion (`motion/react`), GSAP ScrollTrigger, Lenis, React Router, React Hook Form, Zod, and Lucide React.

## Routes

- `/` — Editorial storefront landing page (Hero, Fresh from our roaster, Discover, Coffee made easy, Signature drinks, Story & café, Guest feedback, Newsletter banner, Visit & contact)
- `/menu` — Filterable catalog with URL-synced category filters (`All`, `Hot`, `Cold`, `Beans`, `Bakes`), search, and dietary toggles
- `/privacy` — Local storage, forms, and map privacy disclosures
- `*` — Designed 404 page

## Configuration

All brand copy, product data, pricing (INR), opening hours, time zone, optional WhatsApp ordering number, and optional newsletter discount live in typed files under `src/content/`:

- `src/content/site.ts` — Working brand name (`Morrow Cup`), address, hours, time zone, `whatsappNumber`, `newsletterDiscount`, social links (hidden when empty)
- `src/content/products.ts` — Beans, hot drinks, cold drinks, and morning bakes
- `src/content/reviews.ts` — Clearly labeled sample reviews (no star ratings)
- `src/content/story.ts` — Founding story, café facts, discover profiles, and coffee made easy features

## Environment Variables

Copy `.env.example` to `.env` if you want to connect live form handlers:

- `VITE_NEWSLETTER_ENDPOINT` — POST endpoint accepting `{ email, consent }`
- `VITE_CONTACT_ENDPOINT` — POST endpoint accepting `{ name, email, topic, message }`

When omitted, both forms validate normally and show `"Demo mode: nothing was sent."` Server-side validation, spam protection, email delivery, and payment processing are separate backend work.

## Development & Verification

```bash
npm install
npm run dev      # Start local Vite dev server
npm run lint     # Type-check with TypeScript (tsc --noEmit)
npm run build    # Production build to dist/
```

## Replacing Photography Slots

See `ASSETS.md` for the full inventory of art-directed placeholder ratios and drop-in `imageUrl` instructions.

## Notes on Structured Data & Verification

- `CafeOrCoffeeShop` JSON-LD structured data is intentionally omitted until real verified business details replace the working sample config in `src/content/site.ts`.
- Pre-rendering static HTML snapshots and Lighthouse CLI mobile audits should be run against the deployed production domain with final licensed photography in place.
