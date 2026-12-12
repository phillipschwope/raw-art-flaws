import type { Metadata } from "next";
import PageHead from "@/components/ui/PageHead";
import { site } from "@/data/site";
import styles from "./impressum.module.css";

export const metadata: Metadata = {
  title: "impressum",
  description: `${site.imprint.legalName} — impressum.`,
  robots: { index: true, follow: false },
};

/**
 * Imprint, set as a register rather than as a legal template: lowercase
 * labels in mono, values in the body face, hairlines between.
 *
 * Everything rendered here comes from `site.imprint`. Entries the operator
 * has not supplied are listed by name and marked open — they are deliberately
 * visible rather than silently omitted, so what is still missing is obvious
 * both to the reader and to whoever completes the page.
 */
export default function ImpressumPage() {
  const { imprint } = site;

  return (
    <div className={styles.page}>
      <PageHead title={imprint.label} meta={`${site.city} / ${site.country}`} />

      <div className={styles.layout}>
        <section className={styles.block} aria-labelledby="raf-imprint-provider">
          <h2 id="raf-imprint-provider" className={`rafMeta rafMetaWide ${styles.blockLabel}`}>
            diensteanbieter
          </h2>

          <address className={styles.address}>
            <span className={styles.legalName}>{imprint.legalName}</span>
            {imprint.address.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>

          <dl className={styles.rows}>
            {imprint.confirmed.map((row) => (
              <div key={row.label} className={styles.row}>
                <dt className={`rafMeta rafMetaWide ${styles.label}`}>{row.label}</dt>
                <dd className={styles.value}>{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.block} aria-labelledby="raf-imprint-open">
          <h2 id="raf-imprint-open" className={`rafMeta rafMetaWide ${styles.blockLabel}`}>
            {imprint.pendingLabel}
          </h2>

          <dl className={styles.rows}>
            {imprint.pending.map((row) => (
              <div key={row.label} className={`${styles.row} ${styles.rowOpen}`}>
                <dt className={`rafMeta rafMetaWide ${styles.label}`}>{row.label}</dt>
                <dd className={`rafMeta ${styles.valueOpen}`}>
                  <span aria-hidden="true">—</span>
                  {row.note ? <span className={styles.note}>{row.note}</span> : null}
                </dd>
              </div>
            ))}
          </dl>

          <p className={`rafMeta ${styles.note} ${styles.noteBlock}`}>{imprint.note}</p>
        </section>
      </div>

      <p className={`rafMeta rafMetaWide ${styles.copyright}`}>{imprint.copyright}</p>
    </div>
  );
}
