import Media from "@/components/media/Media";
import Parallax from "@/components/system/Parallax";
import { getArchiveItem, selections } from "@/data/archive";
import styles from "./Hero.module.css";

/**
 * Screen 02. One picture, most of the page, pushed off centre — with the
 * register data set as a narrow column in the space it leaves behind.
 */
export default function Hero() {
  const item = getArchiveItem(selections.hero);
  if (!item) return null;

  return (
    <section className={styles.hero} aria-label="hero image">
      <Parallax amount={30} className={styles.plate}>
        <Media
          seed={item.id}
          src={item.src}
          width={item.width}
          height={item.height}
          alt={item.alt ?? item.title ?? item.category}
          orientation={item.orientation}
          sizes="(max-width: 900px) 96vw, 74vw"
          quality={85}
          priority
        />
      </Parallax>

      <div className={`rafMeta ${styles.meta}`}>
        <span className={styles.metaId}>{item.id}</span>
        <span>archive</span>
        <span>{item.year ?? item.category}</span>
        {item.note ? <span className={styles.metaNote}>{item.note}</span> : null}
      </div>
    </section>
  );
}
