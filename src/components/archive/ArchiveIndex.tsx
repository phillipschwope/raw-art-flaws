"use client";

import { useState } from "react";
import Media from "@/components/media/Media";
import MediaViewer from "@/components/media/MediaViewer";
import IndexRow from "./IndexRow";
import type { ArchiveItem } from "@/data/archive";
import styles from "./ArchiveIndex.module.css";

/**
 * Screen 08 — the register.
 *
 * Not a <table>: an ordered list of rows on a shared column rhythm, so it
 * reads as an inventory system and stays sane on a phone. On wide screens a
 * single preview plate is held at one fixed position; hovering or focusing a
 * row swaps what it shows, which is the only motion in the section.
 */
export default function ArchiveIndex({
  items,
  range,
}: {
  items: ArchiveItem[];
  range: string;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState<number | null>(null);

  const preview = items.find((item) => item.id === hovered) ?? items[0];

  return (
    <section className={styles.section} aria-labelledby="raf-index">
      <div className={styles.head}>
        <h2 id="raf-index" className={styles.heading} data-reveal="up">
          index
        </h2>
        <span className={`rafMeta rafMetaWide ${styles.range}`}>{range}</span>
      </div>

      <div className={styles.layout}>
        <ol className={styles.rows} onMouseLeave={() => setHovered(null)}>
          {items.map((item, i) => (
            <IndexRow key={item.id} item={item} onHover={setHovered} onSelect={() => setOpen(i)} />
          ))}
        </ol>

        <div className={styles.previewColumn} aria-hidden="true">
          <div className={styles.preview} data-active={hovered ? "true" : undefined}>
            {preview ? (
              <Media
                key={preview.id}
                seed={preview.id}
                src={preview.src}
                width={preview.width}
                height={preview.height}
                alt=""
                orientation={preview.orientation}
                sizes="26vw"
                reveal={false}
              />
            ) : null}
          </div>
        </div>
      </div>

      <MediaViewer items={items} index={open} onClose={() => setOpen(null)} onNavigate={setOpen} />
    </section>
  );
}
