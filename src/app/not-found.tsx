import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <div className={styles.page}>
      <p className={`rafMeta rafMetaWide ${styles.code}`}>404</p>
      <h1 className={styles.line}>no entry under that number.</h1>
      <Link href="/" className={`rafMeta rafMetaWide ${styles.link}`} data-cursor="open">
        index
        <span aria-hidden="true" className={styles.arrow}>
          →
        </span>
      </Link>
    </div>
  );
}
