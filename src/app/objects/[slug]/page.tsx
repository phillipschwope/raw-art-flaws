import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import Media from "@/components/media/Media";
import ObjectMetadata from "@/components/objects/ObjectMetadata";
import { formatPrice, getObject, isPurchasable, objectLine, objects } from "@/data/objects";
import { site } from "@/data/site";
import styles from "./object.module.css";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return objects.map((object) => ({ slug: object.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const object = getObject(slug);
  if (!object) return { title: "not found" };

  return {
    title: `${object.ref} — ${objectLine(object)}`,
    description: `${object.ref}, ${objectLine(object)}. ${object.spec.map((s) => s.value).join(", ")}.`,
  };
}

/**
 * Object detail. Image first and image most: the specification is a narrow
 * column of data, not a sales panel. The availability block at the foot is
 * where a price, an edition and an add-to-cart belong; V1 states the price
 * and points at contact, because there is no checkout yet.
 */
export default async function ObjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const object = getObject(slug);
  if (!object) notFound();

  const position = objects.findIndex((o) => o.slug === object.slug);
  const next = objects[(position + 1) % objects.length];
  const price = formatPrice(object);
  const rows = [...(price ? [{ label: "price", value: price }] : []), ...object.spec];

  return (
    <article className={styles.page}>
      <div className={`rafMeta rafMetaWide ${styles.rule}`}>
        <Link href="/objects" className={styles.back} data-cursor="open">
          ← objects
        </Link>
        <span>{object.ref}</span>
        <span className={styles.state}>{object.status}</span>
      </div>

      <div className={styles.hero}>
        <Media
          seed={object.hero.seed}
          src={object.hero.src}
          width={object.hero.width}
          height={object.hero.height}
          alt={object.hero.alt ?? `${object.ref} — ${objectLine(object)}`}
          orientation={object.hero.orientation}
          sizes="(max-width: 900px) 100vw, 92vw"
          quality={85}
          priority
          reveal={false}
        />
      </div>

      <header className={styles.head}>
        <div className={styles.identity}>
          <h1 className={styles.ref}>{object.ref}</h1>
          <p className={styles.type}>{objectLine(object)}</p>
        </div>

        <div className={styles.detail}>
          {object.text?.map((line) => (
            <p key={line} className={styles.text}>
              {line}
            </p>
          ))}
          <ObjectMetadata rows={rows} variant="columns" className={styles.spec} />
        </div>
      </header>

      {/* Further views appear here as soon as more photography exists. */}
      {object.images.length > 0 ? (
        <section className={styles.plates} aria-label="detail images">
          {object.images.map((image, i) => (
            <figure key={image.seed} className={styles.plate} data-orientation={image.orientation}>
              <Media
                seed={image.seed}
                src={image.src}
                width={image.width}
                height={image.height}
                alt={image.alt ?? image.caption ?? `${object.ref} detail`}
                orientation={image.orientation}
                sizes="(max-width: 900px) 92vw, 56vw"
                quality={85}
                revealDelay={(i % 2) * 90}
              />
              {image.caption ? (
                <figcaption className={`rafMeta rafMetaWide ${styles.caption}`}>{image.caption}</figcaption>
              ) : null}
            </figure>
          ))}
        </section>
      ) : null}

      {/* Commerce seam. Everything a checkout needs a home for is already
          laid out here; V1 simply has nothing to put in it. */}
      <section className={styles.acquire} aria-label="availability">
        <div className={styles.acquireInner}>
          <span className={`rafMeta rafMetaWide ${styles.acquireLabel}`}>availability</span>
          <p className={styles.acquireState}>{price ?? object.status}</p>
          <p className={`rafMeta ${styles.acquireNote}`}>
            {isPurchasable(object)
              ? "available now"
              : `${object.status} in ${object.place} — orders and enquiries via contact`}
          </p>
          <Link href="/contact" className={`rafMeta rafMetaWide ${styles.acquireLink}`} data-cursor="open">
            contact
            <span aria-hidden="true" className={styles.arrow}>
              →
            </span>
          </Link>
        </div>
      </section>

      {next && next.slug !== object.slug ? (
        <nav className={styles.next} aria-label="next object">
          <Link href={`/objects/${next.slug}`} className={styles.nextLink} data-cursor="object">
            <span className={`rafMeta rafMetaWide ${styles.nextLabel}`}>next</span>
            <span className={styles.nextRef}>{next.ref}</span>
            <span className={`rafMeta ${styles.nextType}`}>{objectLine(next)}</span>
          </Link>
        </nav>
      ) : null}

      <p className={`rafMeta rafMetaWide ${styles.origin}`}>
        {site.city} / {object.status}
      </p>
    </article>
  );
}
