# public/media

Where the real material goes. Nothing in here is required for the site to
run — every empty slot renders a procedural material placeholder instead —
but every placeholder is waiting for a file in one of these folders.

```
public/media/
  archive/   photographs for the archive register  → src/data/archive.ts
  objects/   object photography and drawings        → src/data/objects.ts
  motion/    a single silent loop for screen 10     → src/data/site.ts
```

## Adding an archive image

1. Drop the file in `public/media/archive/`, e.g. `a_0041.jpg`.
2. Open `src/data/archive.ts` and give that entry a `src` and an `alt`:

```ts
{ id: "a_0041", index: "0041", year: 2021, category: "image",
  orientation: "landscape", src: "/media/archive/a_0041.jpg",
  alt: "interior, munich" }
```

The `orientation` field controls how the entry is laid out, so set it to
match the file. Everything else — sizing, lazy loading, format conversion,
the reveal — is already handled by the `Media` component.

## Adding object photography

Object images live in `src/data/objects.ts` under `hero` and `images`. Same
shape:

```ts
hero: { seed: "o_001_hero", orientation: "landscape",
        src: "/media/objects/object-001-hero.jpg", alt: "chair 001" }
```

Keep the `seed` even after adding a `src` — it stays useful as a stable key.

## Adding the motion loop

Put an `.mp4` in `public/media/motion/` and point `site.motion.src` at it in
`src/data/site.ts`. Add a `poster` frame if you have one. The section plays
muted and looping; the `sound +` control only appears once a real file is
present.

## Formats and sizes

- JPEG or WebP for photography. 2000–2600 px on the long edge is plenty —
  `next/image` generates every smaller size and serves AVIF/WebP.
- Do not commit files larger than a few MB; the layout gains nothing from it.
- Only use images you own or are licensed to publish.
