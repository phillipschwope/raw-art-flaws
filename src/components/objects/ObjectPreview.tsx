import Link from "next/link";
import Media from "@/components/media/Media";
import { formatPrice, isPurchasable, objectLine, type RafObject } from "@/data/objects";
import styles from "./ObjectPreview.module.css";

/**
 * An object shown as a catalogue entry, not a product tile.
 *
 * No badge, no rating, no cart. The commerce seam is already here: when
 * `commerce` is filled in later, the price line appears and the call to
 * action changes — nothing else about the layout moves.
 */
export default function ObjectPreview({
  object,
  variant = "lead",
  sizes,
  revealDelay = 0,
}: {
  object: RafObject;
  variant?: "lead" | "minor";
  sizes: string;
  revealDelay?: number;
}) {
  const price = formatPrice(object);
  const purchasable = isPurchasable(object);

  return (
    <article className={[styles.object, styles[variant]].filter(Boolean).join(" ")}>
      <Link href={`/objects/${object.slug}`} className={styles.link} data-cursor="object">
        <Media
          seed={object.hero.seed}
          src={object.hero.src}
          width={object.hero.width}
          height={object.hero.height}
          alt={object.hero.alt ?? `${object.ref} — ${objectLine(object)}`}
          orientation={object.hero.orientation}
          sizes={sizes}
          quality={85}
          hoverScale
          revealDelay={revealDelay}
        />

        <div className={styles.body}>
          <h3 className={styles.ref}>{object.ref}</h3>

          <div className={`rafMeta ${styles.facts}`}>
            <span className={styles.type}>{objectLine(object)}</span>
            {price ? <span className={styles.price}>{price}</span> : null}
            <span className={styles.status}>{object.status}</span>
          </div>

          <span className={`rafMeta rafMetaWide ${styles.action}`}>
            {purchasable ? "add object" : "view object"}
            <span aria-hidden="true" className={styles.arrow}>
              →
            </span>
          </span>
        </div>
      </Link>
    </article>
  );
}
