import styles from "./ComingSoon.module.css";

/**
 * Site-wide placeholder screen, switched on via COMING_SOON_MODE in
 * src/lib/comingSoon.ts. Deliberately the only two lines of copy: the mark,
 * and the note underneath. No navigation, no imagery, no motion.
 */
export default function ComingSoon() {
  return (
    <div className={styles.page}>
      <h1 className={styles.mark}>
        raw_art_flaws
        <span className={styles.registered}>®</span>
      </h1>
      <p className={`rafMeta rafMetaWide ${styles.note}`}>more coming soon</p>
    </div>
  );
}
