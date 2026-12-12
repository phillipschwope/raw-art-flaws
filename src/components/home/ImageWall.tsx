import ArchiveCollection from "@/components/archive/ArchiveCollection";
import { pickArchive, selections } from "@/data/archive";
import styles from "./ImageWall.module.css";

/**
 * Screen 07. Denser, and without a heading — the page simply gets busier.
 * Placement is fixed per position in ArchiveCollection.module.css, so the
 * spread is composed rather than generated.
 */
export default function ImageWall() {
  const items = pickArchive(selections.wall);

  return (
    <section className={styles.section} aria-label="image wall">
      <ArchiveCollection items={items} layout="wall" />
    </section>
  );
}
