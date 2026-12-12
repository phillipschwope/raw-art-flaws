# raw_art_flaws®

Brand and archive site, V1. Next.js 16 (App Router) · React 19 · TypeScript ·
CSS Modules. No UI kit, no CSS framework, no animation library.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
npm run typecheck
```

Node 20+ required (developed against 24.19).

---

## Where the content lives

Nothing on screen is written inside a component. Three files hold everything:

| file | holds |
|---|---|
| `src/data/site.ts` | wordmark, statement, interruption line, about copy, contact, footer, motion section, imprint |
| `src/data/archive.ts` | the archive register + the curated selections used by each homepage screen |
| `src/data/objects.ts` | objects, their specifications, and the commerce seam |

Changing the statement, the black-section line, the about sentence or the
contact addresses is a one-line edit in `site.ts`. Re-composing the homepage —
which pictures appear in the curated block, the image wall, the index, behind
the category words — is an edit to `selections` in `archive.ts`.

## Where the pictures go

`public/media/` — see the README in that folder. Ten archive photographs and
two chairs are wired in. Any entry still lacking a `src` falls back to a
**procedural material surface** (a deterministic two-tone gradient, a
composition and a grain layer, derived from the entry's id) — CSS layers, not
files, so an empty slot still looks deliberate.

To publish a real photograph: drop the file in `public/media/archive/`, then
add `src`, `width`, `height` and `alt` to its entry in `data/archive.ts`.
The intrinsic dimensions matter: the frame takes the picture's own ratio, so
nothing is ever cropped, stretched, or causes layout shift. Everything else
(sizing, `srcset`, AVIF/WebP, lazy loading, the reveal) is already handled.

Categories come from the filename prefix — `object_`, `art_`, `wear_`,
`machine_`, `watch_`. The archive filter bar and the large category words on
the homepage are both built from the classes that actually hold entries, so
neither can ever link to an empty result. Add `wear_…` files and the word
appears on its own.

## Structure

```
src/
  app/                     routes; each page owns a small .module.css
    layout.tsx             fonts, chrome, metadata
    page.tsx               the homepage sequence — order only, no markup
    archive/ objects/ objects/[slug]/ about/ contact/ impressum/
  components/
    chrome/                Header, MenuOverlay, Wordmark, Footer, CustomCursor
    system/                MenuProvider, RevealRoot, PageTransition, Parallax
    media/                 Media (the single image primitive), MediaViewer
    archive/               ArchiveCollection, ArchiveBrowser, ArchiveIndex, IndexRow
    objects/               ObjectPreview, ObjectRow, ObjectMetadata
    ui/                    Rail, PageHead
  data/                    site, archive, objects
  lib/                     placeholder surfaces, display-type metrics
```

`src/app/globals.css` is the design system: palette, spacing, the type scale,
easings, focus, reveal primitives, reduced-motion. Component styles are CSS
Modules and reference only the tokens.

## Things worth knowing before editing

**The wordmark.** `raw_art_flaws®` is rendered in exactly one place,
`components/chrome/Wordmark.tsx`, from one constant in `site.ts`. Lowercase,
underscores, ®. There is no icon, monogram or abbreviation anywhere.

**Reveals.** Server components opt in by writing `data-reveal="up" | "fade" |
"line" | "image"` on any element. A single `IntersectionObserver` in
`RevealRoot` drives all of them, so sections stay server components. If the
observer never reports back within 1.2s it is treated as broken and everything
is shown — the page is never blank.

**Dark sections.** A section that paints itself black carries `data-tone="dark"`
(swaps the colour tokens) and `data-tone-watch` (tells the header to invert
while it is under the header baseline). Fixed overlays get `data-tone` only,
never `data-tone-watch`.

**Display type is set to a measure, not to a size.** `lib/typeset.ts` holds an
approximate width table for the lowercase grotesque; `Statement` divides the
measure by a word's width to get its font-size. That is why any statement
dropped into `site.ts` typesets itself, and why one line deliberately runs off
the right edge. `html { overflow-x: clip }` absorbs that overflow without
creating a horizontal scrollbar.

**The custom cursor** is opt-in per element via `data-cursor="view|object|play|
open|close|menu"`. It only exists on precise pointers and is never the sole
indication that something is interactive.

**The header trigger** stacks two labels ("menu" / "close") and slides between
them. The mask (`.window`, fixed height, `overflow: hidden`) and the slider
(`.track`, transformed) are two separate elements on purpose — one box cannot
both clip its overflow and slide that overflow past its own clip rect. Both
header items also share `--header-type` and `--header-slot`, which is what
puts the wordmark and the trigger on exactly the same line.

**The archive filters** read the URL through `useSyncExternalStore`, not
`useSearchParams`. That keeps the whole register inside the prerendered HTML
instead of behind a Suspense boundary that renders nothing on the server, and
switching never goes back to the router.

## Imprint

`/impressum` renders `site.imprint` and nothing else. `confirmed` holds only
what the operator supplied; `pending` lists what a German imprint (§ 5 DDG)
still requires. **Do not fill `pending` in by guessing** — a wrong register
number or VAT ID is a legal defect, not a placeholder. Still outstanding:
Handelsregister, Registergericht, USt-IdNr., Telefon, E-Mail, and the
responsible person under § 18 Abs. 2 MStV. A separate Datenschutzerklärung has
not been drafted or linked.

`/legal` (the V1 placeholder) now 308-redirects to `/impressum`.

## Commerce

No checkout, deliberately. The seam is in place and already carrying real
data:

- Both chairs have a real `commerce.price` (2.200 EUR) but `available: false`,
  so the price is stated and the call to action stays "view object".
  Flipping `available` is the only change the UI needs.
- `isPurchasable()` and `formatPrice()` in `data/objects.ts` are the only place
  the UI asks about buying. Every component reads through them.
- The status line on an object preview becomes a price, and the "view object"
  action becomes "add object", from data alone.
- `/objects/[slug]` already has an `availability` block sized for a price, an
  edition count and a buy control.

Connecting Shopify (or anything else) means filling `commerce` and adding a
cart route. It is not a redesign.

## Known limitations in V1

- **No entry dates.** `year` is unknown for all ten archive photographs and is
  omitted rather than guessed, so the register shows a holding count instead
  of a date range. Fill `year` in `data/archive.ts` and the date column
  returns on its own.
- **No material or dimensions for the chairs.** Only the supplied facts
  (price, made to order, 6–8 weeks) are stated. Do not fill these in from
  what the photograph appears to show.
- No video — the motion section holds its place as a dark field.
- T-shirts are not modelled at all, pending photography.
- Contact addresses are **placeholders**. The imprint carries only the
  company details supplied by the operator; nothing was invented.
- The two chair files carry double extensions (`chair-blue.jpg.PNG`,
  `chair-yellow.jpg.JPG`). They work, and the paths match exactly, but they
  are worth renaming before deployment on a case-sensitive host.
- The Instagram link points at instagram.com, not at a handle.
- No CMS, no accounts, no newsletter, no checkout.
- `metadataBase` is a stand-in; set it to the real domain before deploying.
