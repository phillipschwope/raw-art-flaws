import type { CSSProperties } from "react";

/**
 * Procedural material placeholders.
 *
 * Until real photography exists, every image slot renders a deterministic
 * material study derived from its seed: two cold tones, a composition, a
 * grain layer. Same seed → same surface, on every render and every machine,
 * so the page never reflows or flickers between server and client.
 *
 * These are CSS layers, not files: no asset weight, no licensing question,
 * and they disappear the moment an item gets a real `src`.
 */

/** FNV-1a. Small, stable, no dependencies. */
export function hash(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

type Material = {
  name: string;
  a: string;
  b: string;
  /** true when the surface is dark enough that overlaid text must go light. */
  dark: boolean;
};

/**
 * Cold, industrial, mostly neutral — with two warm exceptions so a wall of
 * placeholders does not read as a single grey wash.
 */
const MATERIALS: Material[] = [
  { name: "concrete", a: "hsl(220 4% 80%)", b: "hsl(220 6% 61%)", dark: false },
  { name: "steel", a: "hsl(208 7% 84%)", b: "hsl(210 9% 57%)", dark: false },
  { name: "paper", a: "hsl(40 7% 90%)", b: "hsl(34 8% 74%)", dark: false },
  { name: "aluminium", a: "hsl(200 6% 88%)", b: "hsl(205 8% 65%)", dark: false },
  { name: "plastic", a: "hsl(48 9% 82%)", b: "hsl(44 11% 63%)", dark: false },
  { name: "graphite", a: "hsl(230 5% 36%)", b: "hsl(232 7% 17%)", dark: true },
  { name: "rubber", a: "hsl(240 4% 27%)", b: "hsl(240 6% 12%)", dark: true },
  { name: "leather", a: "hsl(24 11% 45%)", b: "hsl(20 14% 26%)", dark: true },
];

export interface PlaceholderSurface {
  style: CSSProperties;
  /** 0–5, selects the composition drawn on top of the gradient. */
  variant: number;
  material: string;
  dark: boolean;
}

export function surfaceFor(seed: string): PlaceholderSurface {
  const h = hash(seed);

  const material = MATERIALS[h % MATERIALS.length] as Material;
  const variant = (h >>> 3) % 6;
  const angle = 90 + (((h >>> 6) % 13) - 6) * 7;
  const x = 18 + ((h >>> 10) % 62);
  const y = 16 + ((h >>> 14) % 64);
  const size = 26 + ((h >>> 18) % 46);
  const rotate = (((h >>> 22) % 9) - 4) * 3;
  const grain = 0.16 + ((h >>> 26) % 12) / 100;

  return {
    variant,
    material: material.name,
    dark: material.dark,
    style: {
      "--ph-a": material.a,
      "--ph-b": material.b,
      "--ph-angle": `${angle}deg`,
      "--ph-x": `${x}%`,
      "--ph-y": `${y}%`,
      "--ph-size": `${size}%`,
      "--ph-rotate": `${rotate}deg`,
      "--ph-grain": `${grain}`,
    } as CSSProperties,
  };
}

/**
 * A 1×1 transparent GIF used as the blur placeholder when a real image is
 * present but no blurDataURL was generated. Keeps layout stable without
 * shipping a second encode of every photograph.
 */
export const TRANSPARENT_PIXEL =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export const ASPECT: Record<"portrait" | "landscape" | "square", string> = {
  portrait: "4 / 5",
  landscape: "3 / 2",
  square: "1 / 1",
};
