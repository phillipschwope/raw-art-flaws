/**
 * The archive register.
 *
 * Every entry below points at a real photograph in `public/media/archive/`.
 * Intrinsic pixel dimensions are recorded so the layout can reserve the exact
 * box each picture needs — no forced crop, no distortion, no layout shift.
 *
 * To add a photograph: drop the file into `public/media/archive/`, add an
 * entry here with `src`, `width`, `height` and a short `alt`. The category is
 * taken from the filename prefix (object_, art_, wear_, machine_, watch_).
 *
 * TODO — `year` is unknown for every entry and therefore omitted rather than
 * guessed. The UI already handles its absence; fill it in and the register
 * regains its date column automatically.
 */

export const ARCHIVE_CATEGORIES = ["object", "wear", "art", "machine", "watch", "image"] as const;
export type ArchiveCategory = (typeof ARCHIVE_CATEGORIES)[number];

export type Orientation = "portrait" | "landscape" | "square";

export interface ArchiveItem {
  /** Stable public reference, e.g. a_0041. Shown on hover and in the viewer. */
  id: string;
  /** Register number, e.g. 0041. Used by the index. */
  index: string;
  category: ArchiveCategory;
  /** Coarse shape, derived from the real dimensions. Drives layout spans. */
  orientation: Orientation;
  /** Optional — not yet supplied for these entries. */
  year?: number;
  /** Short name used by the index. */
  title?: string;
  /** Optional technical note — material, process, place. */
  note?: string;
  /** Path under /public. */
  src?: string;
  /** Intrinsic pixel size. Required alongside `src`. */
  width?: number;
  height?: number;
  alt?: string;
  /** Percentage trimmed off each edge, for files that carry a hairline border. */
  crop?: number;
}

function orientationOf(width: number, height: number): Orientation {
  const ratio = width / height;
  if (ratio > 1.15) return "landscape";
  if (ratio < 0.87) return "portrait";
  return "square";
}

type Entry = {
  index: string;
  category: ArchiveCategory;
  file: string;
  width: number;
  height: number;
  title: string;
  note: string;
  alt: string;
  crop?: number;
};

/**
 * Ten photographs, in register order. Notes describe what is visible in the
 * frame; nothing about date, edition or provenance is asserted.
 */
const entries: Entry[] = [
  {
    index: "0001",
    category: "object",
    file: "object_bench_01.jpg",
    width: 1206,
    height: 1169,
    title: "bench",
    note: "steel, stone",
    alt: "bench of five steel tubes resting on two rough stones",
  },
  {
    index: "0002",
    category: "object",
    file: "object_bench_detail_01.jpg",
    width: 1206,
    height: 1166,
    title: "bench, detail",
    note: "tube ends, stone",
    alt: "close view of the bench tube ends where they meet the stone",
    // The export carries a 1px dark line down the left and right edges.
    // 0.6% takes it off with room for rounding and costs nothing of the motif.
    crop: 0.6,
  },
  {
    index: "0003",
    category: "art",
    file: "art_light_01.jpg",
    width: 1206,
    height: 1200,
    title: "light",
    note: "glass, bulb",
    alt: "a bare bulb seen through heavily distorted clear glass",
  },
  {
    index: "0004",
    category: "watch",
    file: "watch_caseback_01.jpg",
    width: 1206,
    height: 1121,
    title: "caseback",
    note: "engraved steel",
    alt: "engraved steel caseback of a wristwatch",
  },
  {
    index: "0005",
    category: "art",
    file: "art_headlines_01.jpg",
    width: 1206,
    height: 1187,
    title: "headlines",
    note: "ink on paper",
    alt: "ink drawing of a figure with further heads stacked above it",
  },
  {
    index: "0006",
    category: "art",
    file: "art_porsche_01.jpg",
    width: 1206,
    height: 1188,
    title: "gruppe b",
    note: "white on white",
    alt: "a white gruppe b prototype car in a white exhibition hall",
  },
  {
    index: "0007",
    category: "watch",
    file: "watch_donald_01.jpg",
    width: 1206,
    height: 1187,
    title: "donald",
    note: "steel, printed dial",
    alt: "steel wristwatch with a cartoon character printed on the dial",
  },
  {
    index: "0008",
    category: "object",
    file: "object_lovelines_01.jpg",
    width: 1206,
    height: 1191,
    title: "lovelines",
    note: "ink, ball chain",
    alt: "pendant drawn in tangled line, laid out with a steel ball chain",
  },
  {
    index: "0009",
    category: "art",
    file: "art_AT-AT_01.jpg",
    width: 1206,
    height: 1185,
    title: "at-at",
    note: "cut crystal",
    alt: "cut crystal figure of a four-legged walker on a reflective surface",
  },
  {
    index: "0010",
    category: "art",
    file: "art_shirt_01.jpg",
    width: 1206,
    height: 1178,
    title: "shirt",
    note: "print, worn",
    alt: "a worn white t-shirt with a large slogan printed across the chest",
  },
];

export const archive: ArchiveItem[] = entries.map((entry) => ({
  id: `a_${entry.index}`,
  index: entry.index,
  category: entry.category,
  orientation: orientationOf(entry.width, entry.height),
  title: entry.title,
  note: entry.note,
  src: `/media/archive/${entry.file}`,
  width: entry.width,
  height: entry.height,
  alt: entry.alt,
  ...(entry.crop ? { crop: entry.crop } : {}),
}));

/**
 * The second plate on screen 01.
 *
 * Held outside the `archive` array on purpose: it is used by the entry and
 * nowhere else, so the register on /archive and the index keep exactly the
 * contents they had. Same shape as an ArchiveItem, so it drops straight into
 * the Media component.
 */
export const entrySecondaryPlate = {
  id: "entry_silver",
  src: "/media/archive/art_silver_01.jpg",
  width: 1206,
  height: 1182,
  orientation: "square" as Orientation,
  alt: "brushed steel cantilever desk and matching chair on a concrete floor",
} satisfies Pick<ArchiveItem, "id" | "src" | "width" | "height" | "orientation" | "alt">;

const byId = new Map(archive.map((item) => [item.id, item]));

export function getArchiveItem(id: string): ArchiveItem | undefined {
  return byId.get(id);
}

/** Throws in development if a curated list points at a missing entry. */
export function pickArchive(ids: readonly string[]): ArchiveItem[] {
  return ids.map((id) => {
    const item = byId.get(id);
    if (!item) throw new Error(`archive: unknown id "${id}"`);
    return item;
  });
}

export function filterArchive(category: ArchiveCategory | "all"): ArchiveItem[] {
  return category === "all" ? archive : archive.filter((item) => item.category === category);
}

/** Only the classes that actually hold entries — never an empty filter. */
export const presentCategories: ArchiveCategory[] = ARCHIVE_CATEGORIES.filter((category) =>
  archive.some((item) => item.category === category),
);

export function firstOfCategory(category: ArchiveCategory): ArchiveItem | undefined {
  return archive.find((item) => item.category === category);
}

/** Undefined until years are supplied. */
export const archiveYears: { from: number; to: number } | null = (() => {
  const years = archive.map((item) => item.year).filter((year): year is number => typeof year === "number");
  return years.length ? { from: Math.min(...years), to: Math.max(...years) } : null;
})();

export const indexRange = {
  from: archive[0]?.index ?? "0001",
  to: archive[archive.length - 1]?.index ?? "0001",
};

/**
 * Curated selections for the homepage.
 *
 * Entry, hero, curated block and image wall together use each photograph
 * exactly once, so the homepage shows the whole archive without repeating a
 * frame. Editing these arrays re-composes the page — no component is touched.
 */
export const selections = {
  /**
   * Screen 01 — two plates, deliberately unequal: a larger one held off to
   * the right, a smaller one set low and to the left. The pair reads as a
   * diagonal across an otherwise empty page, not as a two-column grid.
   * The second plate is `entrySecondaryPlate` above, not an archive entry.
   */
  entry: "a_0009",
  /** Screen 02 — the single hero image. */
  hero: "a_0003",
  /** Screen 04 — one large plate left, two smaller right. Order matters. */
  curated: ["a_0001", "a_0004", "a_0005"],
  /** Screen 07 — the image wall, placed position by position. */
  wall: ["a_0006", "a_0007", "a_0008", "a_0010", "a_0002"],
  /** Screen 08 — the register lists everything. */
  index: archive.map((item) => item.id),
  /** Screen 11 — the plate shown behind each large category word. */
  categories: {
    object: "a_0001",
    art: "a_0003",
    watch: "a_0007",
  } as Partial<Record<ArchiveCategory, string>>,
} as const;
