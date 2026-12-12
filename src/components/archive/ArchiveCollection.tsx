"use client";

import { useState } from "react";
import Media from "@/components/media/Media";
import MediaViewer from "@/components/media/MediaViewer";
import type { ArchiveItem } from "@/data/archive";
import styles from "./ArchiveCollection.module.css";

export type CollectionLayout = "curated" | "wall" | "register";

const SIZES: Record<CollectionLayout, string> = {
  curated: "(max-width: 720px) 92vw, (max-width: 1200px) 48vw, 46vw",
  wall: "(max-width: 720px) 88vw, (max-width: 1200px) 42vw, 32vw",
  register: "(max-width: 720px) 46vw, (max-width: 1200px) 30vw, 24vw",
};

/**
 * One component, three compositions.
 *
 * `curated` is the deliberate three-picture arrangement on the homepage,
 * `wall` the denser editorial spread further down, `register` the open-ended
 * system on /archive that has to stay composed at any item count. All three
 * share the same tile, the same hover data and the same viewer.
 */
export default function ArchiveCollection({
  items,
  layout,
  className,
}: {
  items: ArchiveItem[];
  layout: CollectionLayout;
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <ul className={[styles.collection, styles[layout], className].filter(Boolean).join(" ")}>
        {items.map((item, i) => (
          <li key={item.id} className={styles.item} data-orientation={item.orientation}>
            <button
              type="button"
              className={styles.tile}
              onClick={() => setOpen(i)}
              data-cursor="view"
              aria-label={`open ${item.id}, ${item.title ?? item.category}`}
            >
              <Media
                seed={item.id}
                src={item.src}
                width={item.width}
                height={item.height}
                alt={item.alt}
                orientation={item.orientation}
                sizes={SIZES[layout]}
                crop={item.crop}
                hoverScale
                revealDelay={(i % 3) * 90}
              />

              <span className={`rafMeta ${styles.meta}`} aria-hidden="true">
                <span className={styles.metaId}>{item.id}</span>
                <span className={styles.metaFacts}>
                  {item.year ? `${item.category} / ${item.year}` : item.category}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <MediaViewer items={items} index={open} onClose={() => setOpen(null)} onNavigate={setOpen} />
    </>
  );
}
