import { site, WORDMARK } from "@/data/site";
import { entrySecondaryPlate, getArchiveItem, selections } from "@/data/archive";
import Media from "@/components/media/Media";
import styles from "./Entry.module.css";

/**
 * Screen 01.
 *
 * Almost nothing: paper, two plates of deliberately unequal size set on a
 * diagonal, and two lines of register data at the foot. The brand is stated
 * by the proportion of empty to occupied, not by a sentence about itself.
 */
export default function Entry() {
  const plate = getArchiveItem(selections.entry);
  const counter = entrySecondaryPlate;

  return (
    <section className={styles.entry} aria-label="entry">
      <h1 className="rafVisuallyHidden">{WORDMARK}</h1>

      <div className={styles.plate}>
        {plate ? (
          <Media
            seed={plate.id}
            src={plate.src}
            width={plate.width}
            height={plate.height}
            alt={plate.alt ?? "raw_art_flaws®"}
            orientation={plate.orientation}
            sizes="(max-width: 720px) 62vw, 34vw"
            crop={plate.crop}
            quality={85}
            priority
            reveal={false}
          />
        ) : null}
      </div>

      <div className={styles.counterPlate}>
        <Media
          seed={counter.id}
          src={counter.src}
          width={counter.width}
          height={counter.height}
          alt={counter.alt}
          orientation={counter.orientation}
          sizes="(max-width: 720px) 44vw, 24vw"
          quality={85}
          priority
          reveal={false}
        />
      </div>

      <div className={`rafMeta rafMetaWide ${styles.foot}`}>
        <span>{site.entryMeta.left}</span>
        <span className={styles.footRight}>{site.entryMeta.right}</span>
      </div>
    </section>
  );
}
