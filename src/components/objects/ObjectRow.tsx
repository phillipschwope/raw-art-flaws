import Link from "next/link";
import Media from "@/components/media/Media";
import ObjectMetadata from "./ObjectMetadata";
import { formatPrice, isPurchasable, objectLine, type RafObject } from "@/data/objects";
import styles from "./ObjectRow.module.css";

/**
 * An entry on the objects sheet: register line, plate, specification.
 * Closer to a gallery checklist than to a product listing.
 */
export default function ObjectRow({ object, position }: { object: RafObject; position: number }) {
  const price = formatPrice(object);

  return (
    <article className={styles.row}>
      <div className={styles.rule}>
        <span className="rafMeta rafMetaWide">{String(position).padStart(3, "0")}</span>
        <span className={`rafMeta rafMetaWide ${styles.state}`}>{object.status}</span>
      </div>

      <div className={styles.layout}>
        <Link href={`/objects/${object.slug}`} className={styles.plate} data-cursor="object">
          <Media
            seed={object.hero.seed}
            src={object.hero.src}
            width={object.hero.width}
            height={object.hero.height}
            alt={object.hero.alt ?? `${object.ref} — ${objectLine(object)}`}
            orientation={object.hero.orientation}
            sizes="(max-width: 900px) 92vw, 54vw"
            quality={85}
            hoverScale
          />
        </Link>

        <div className={styles.info}>
          <h2 className={styles.ref}>
            <Link href={`/objects/${object.slug}`} data-cursor="object">
              {object.ref}
            </Link>
          </h2>
          <p className={styles.type}>{objectLine(object)}</p>
          {price ? <p className={styles.price}>{price}</p> : null}

          {object.text?.map((line) => (
            <p key={line} className={styles.text}>
              {line}
            </p>
          ))}

          <ObjectMetadata rows={object.spec} className={styles.spec} />

          <Link href={`/objects/${object.slug}`} className={`rafMeta rafMetaWide ${styles.action}`} data-cursor="object">
            {isPurchasable(object) ? "add object" : "view object"}
            <span aria-hidden="true" className={styles.arrow}>
              →
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
