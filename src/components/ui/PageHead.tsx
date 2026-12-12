import styles from "./PageHead.module.css";

/**
 * The masthead of an interior page: one lowercase word and its register
 * range. Sized so the word is unmistakably the largest thing on the screen
 * and the data beside it is unmistakably the smallest.
 */
export default function PageHead({
  title,
  meta,
  className,
}: {
  title: string;
  meta?: string;
  className?: string;
}) {
  return (
    <header className={[styles.head, className].filter(Boolean).join(" ")}>
      <h1 className={styles.title}>{title}</h1>
      {meta ? <span className={`rafMeta rafMetaWide ${styles.meta}`}>{meta}</span> : null}
    </header>
  );
}
