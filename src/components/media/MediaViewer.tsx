"use client";

import { useCallback, useEffect, useRef } from "react";
import Media from "./Media";
import type { ArchiveItem } from "@/data/archive";
import styles from "./MediaViewer.module.css";

/** Fallback width-to-height factor, matching ASPECT in lib/placeholder. */
const NOMINAL_RATIO: Record<ArchiveItem["orientation"], number> = {
  portrait: 0.8,
  landscape: 1.5,
  square: 1,
};

/** Real photographs are sized by their own proportions. */
function ratioOf(item: ArchiveItem): number {
  if (item.width && item.height) return item.width / item.height;
  return NOMINAL_RATIO[item.orientation];
}

interface MediaViewerProps {
  items: ArchiveItem[];
  /** Index of the open item, or null when closed. */
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

/**
 * Full-bleed viewer. Black ground, one picture, one line of register data.
 * No chrome beyond what is needed to leave or move along the shelf.
 */
export default function MediaViewer({ items, index, onClose, onNavigate }: MediaViewerProps) {
  const open = index !== null;
  const item = open ? items[index] : undefined;
  const dialog = useRef<HTMLDivElement>(null);
  const restoreTo = useRef<HTMLElement | null>(null);

  const step = useCallback(
    (delta: number) => {
      if (index === null || items.length === 0) return;
      onNavigate((index + delta + items.length) % items.length);
    },
    [index, items.length, onNavigate],
  );

  useEffect(() => {
    if (!open) return;
    restoreTo.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowRight") step(1);
      else if (event.key === "ArrowLeft") step(-1);
      else if (event.key === "Tab") {
        // Two controls only — keep the ring circling inside them.
        const nodes = dialog.current?.querySelectorAll<HTMLElement>("button");
        if (!nodes || nodes.length === 0) return;
        const first = nodes[0]!;
        const last = nodes[nodes.length - 1]!;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const frame = requestAnimationFrame(() => {
      dialog.current?.querySelector<HTMLElement>("button")?.focus();
    });

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      restoreTo.current?.focus?.();
    };
  }, [open, onClose, step]);

  if (!open || !item) return null;

  return (
    <div
      ref={dialog}
      className={styles.viewer}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.id} — ${item.title ?? item.category}`}
      data-tone="dark"
    >
      <button type="button" className={styles.backdrop} onClick={onClose} aria-label="close viewer" data-cursor="close" />

      <figure className={styles.stage}>
        <div
          className={styles.frame}
          key={item.id}
          style={{ "--ratio": ratioOf(item) } as React.CSSProperties}
        >
          <Media
            seed={item.id}
            src={item.src}
            width={item.width}
            height={item.height}
            alt={item.alt ?? item.title ?? item.category}
            orientation={item.orientation}
            sizes="(max-width: 900px) 92vw, 74vw"
            crop={item.crop}
            quality={85}
            reveal={false}
            priority
          />
        </div>

        <figcaption className={`rafMeta rafMetaWide ${styles.caption}`}>
          <span>{item.id}</span>
          <span>{item.year ? `${item.category} / ${item.year}` : item.category}</span>
          {item.title ? <span>{item.title}</span> : null}
          {item.note ? <span className={styles.note}>{item.note}</span> : null}
          <span className={styles.count}>
            {String((index ?? 0) + 1).padStart(2, "0")}—{String(items.length).padStart(2, "0")}
          </span>
        </figcaption>
      </figure>

      {items.length > 1 ? (
        <div className={styles.controls}>
          <button type="button" onClick={() => step(-1)} className={`rafMeta rafMetaWide ${styles.step}`}>
            ← prev
          </button>
          <button type="button" onClick={() => step(1)} className={`rafMeta rafMetaWide ${styles.step}`}>
            next →
          </button>
        </div>
      ) : null}

      <button type="button" onClick={onClose} className={`rafMeta rafMetaWide ${styles.close}`}>
        close
      </button>
    </div>
  );
}
