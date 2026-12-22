# Morrow Cup — Asset & Photography Inventory

All product packaging objects (`Cup`, `Pouch`, `CoffeeBeans`, `BrandLogo`) are original, detailed inline SVG components authored for Morrow Cup. They can be swapped individually for transparent `AVIF` or `WebP` renders via their `imageUrl` prop.

No unverified external URLs or hotlinked stock images are used in this project. Editorial photography slots currently render warm, art-directed vector placeholders at exact aspect ratios so you can drop in licensed photographs later.

| Slot ID | Component / Section | Recommended Ratio | Current Asset | Source | License |
| --- | --- | --- | --- | --- | --- |
| `signature-drink` | Signature drinks featured photo | `4:5` | Vector art-directed placeholder (`EditorialPhoto`) | TBD (replace via `imageUrl`) | Pending licensed café photo |
| `cafe-bar` | Story & café espresso bar photo | `4:3` | Vector art-directed placeholder (`EditorialPhoto`) | TBD (replace via `imageUrl`) | Pending licensed café photo |
| `cafe-seating` | Story & café window seating photo | `3:4` | Vector art-directed placeholder (`EditorialPhoto`) | TBD (replace via `imageUrl`) | Pending licensed café photo |
| `latte-overhead` | Newsletter banner latte art cup | `1:1` | Vector art-directed placeholder (`EditorialPhoto`) | TBD (replace via `imageUrl`) | Pending licensed café photo |
| `bake-croissant` | Brown Butter Croissant card | `4:3` | Vector art-directed placeholder (`EditorialPhoto`) | TBD (replace via `imageUrl`) | Pending licensed pastry photo |
| `bake-knot` | Cardamom Morning Knot card | `4:3` | Vector art-directed placeholder (`EditorialPhoto`) | TBD (replace via `imageUrl`) | Pending licensed pastry photo |
| `bake-loaf` | Espresso Almond Loaf card | `4:3` | Vector art-directed placeholder (`EditorialPhoto`) | TBD (replace via `imageUrl`) | Pending licensed pastry photo |
| `Cup` SVG renders | Hero, Discover, Easy, Menu cards | Vertical `13:18` | Original inline SVG (`src/components/packaging/Cup.tsx`) | Original | Project-owned |
| `Pouch` SVG renders | Recent roasts & Beans menu cards | Vertical `12:16` | Original inline SVG (`src/components/packaging/Pouch.tsx`) | Original | Project-owned |
| `CoffeeBeans` SVG | Hero & Newsletter accents | Vector | Original inline SVG (`src/components/packaging/CoffeeBeans.tsx`) | Original | Project-owned |

## Replacing a placeholder with a licensed photograph

1. Place optimized `.avif` or `.webp` files in `public/images/` (sized to container width, targeting `< 120 KB`).
2. Pass `imageUrl="/images/your-file.webp"` to `<EditorialPhoto />`, `<Cup />`, or `<Pouch />`, or set `imageUrl` and `imageAlt` on the corresponding product entry in `src/content/products.ts`.
3. Update the `Source` and `License` columns above with the photographer attribution or commercial license record.
