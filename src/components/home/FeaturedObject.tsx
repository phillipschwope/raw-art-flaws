import Link from "next/link";
import Media from "@/components/media/Media";
import ObjectMetadata from "@/components/objects/ObjectMetadata";
import Rail from "@/components/ui/Rail";
import { formatPrice, getFeaturedObject, objectLine } from "@/data/objects";
import styles from "./FeaturedObject.module.css";

/**
 * Screen 09. The object treated as a work: one large plate pushed to the
 * right, its specification set as a narrow column of data on the left.
 */
export default function FeaturedObject() {
  const object = getFeaturedObject();
  const price = formatPrice(object);

  /* Price first, then the production terms — the specification a buyer reads. */
  const rows = [...(price ? [{ label: "price", value: price }] : []), ...object.spec];

  return (
    <section className={styles.section} aria-labelledby="raf-featured">
      <Rail label="object" meta={`${object.status} / ${object.place}`} />

      <div className={styles.layout}>
        <div className={styles.plate}>
          <Media
            seed={object.hero.seed}
            src={object.hero.src}
            width={object.hero.width}
            height={object.hero.height}
            alt={object.hero.alt ?? `${object.ref} — ${objectLine(object)}`}
            orientation={object.hero.orientation}
            sizes="(max-width: 900px) 94vw, 68vw"
            quality={85}
          />
        </div>

        <div className={styles.info}>
          <h2 id="raf-featured" className={styles.ref} data-reveal="up">
            {object.ref}
          </h2>
          <p className={styles.type}>{objectLine(object)}</p>

          <ObjectMetadata rows={rows} className={styles.spec} />

          <Link href={`/objects/${object.slug}`} className={`rafMeta rafMetaWide ${styles.action}`} data-cursor="object">
            view
            <span aria-hidden="true" className={styles.arrow}>
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
