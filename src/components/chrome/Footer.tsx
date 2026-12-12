import Link from "next/link";
import Wordmark from "./Wordmark";
import { footerNav, site } from "@/data/site";
import styles from "./Footer.module.css";

/** Reduced to a register line. No newsletter box in V1. */
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Wordmark size="footer" className={styles.mark} />

      <nav className={styles.nav} aria-label="footer">
        <ul className={styles.links}>
          {footerNav.map((item) =>
            item.external ? (
              <li key={item.href}>
                <a
                  className={`rafMeta rafMetaWide ${styles.link}`}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {item.label}
                </a>
              </li>
            ) : (
              <li key={item.href}>
                <Link className={`rafMeta rafMetaWide ${styles.link}`} href={item.href} data-cursor="open">
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>
      </nav>

      <div className={`rafMeta rafMetaWide ${styles.register}`}>
        <span>{site.city}</span>
        <span>© {site.year}</span>
      </div>
    </footer>
  );
}
