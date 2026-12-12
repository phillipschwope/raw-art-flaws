import Link from "next/link";
import styles from "./Rail.module.css";

/**
 * A hairline with a label at each end.
 *
 * The recurring structural device of the site: it opens a section without
 * ever becoming a heading block. Kept deliberately thin so it reads as a
 * register rule, not a card header.
 */
export default function Rail({
  label,
  meta,
  link,
  className,
}: {
  label: string;
  meta?: string;
  link?: { label: string; href: string };
  className?: string;
}) {
  return (
    <div className={[styles.rail, className].filter(Boolean).join(" ")} data-reveal="fade">
      <span className={`rafMeta rafMetaWide ${styles.label}`}>{label}</span>

      {meta ? <span className={`rafMeta rafMetaWide ${styles.meta}`}>{meta}</span> : null}

      {link ? (
        <Link href={link.href} className={`rafMeta rafMetaWide ${styles.link}`} data-cursor="open">
          {link.label}
          <span aria-hidden="true" className={styles.arrow}>
            →
          </span>
        </Link>
      ) : null}
    </div>
  );
}
