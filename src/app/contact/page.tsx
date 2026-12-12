import type { Metadata } from "next";
import PageHead from "@/components/ui/PageHead";
import { site } from "@/data/site";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "contact",
  description: `contact raw_art_flaws® — ${site.city}, ${site.country}.`,
};

/**
 * Only what is needed to get in touch.
 *
 * The addresses below are placeholders and are marked as such — no real
 * contact details have been supplied, and none are invented here.
 */
export default function ContactPage() {
  return (
    <div className={styles.page}>
      <PageHead title={site.contact.heading} meta={`${site.city} / ${site.country}`} />

      <dl className={styles.list}>
        {site.contact.entries.map((entry) => (
          <div key={entry.label} className={styles.row}>
            <dt className={`rafMeta rafMetaWide ${styles.label}`}>{entry.label}</dt>
            <dd className={styles.value}>
              <a href={entry.href} className={styles.link} data-cursor="open">
                {entry.value}
              </a>
            </dd>
          </div>
        ))}

        <div className={styles.row}>
          <dt className={`rafMeta rafMetaWide ${styles.label}`}>{site.instagram.label}</dt>
          <dd className={styles.value}>
            <a
              href={site.instagram.href}
              className={styles.link}
              target="_blank"
              rel="noreferrer noopener"
            >
              {site.instagram.handle}
              <span aria-hidden="true" className={styles.arrow}>
                ↗
              </span>
            </a>
          </dd>
        </div>
      </dl>

      <p className={`rafMeta rafMetaWide ${styles.note}`}>{site.contact.note}</p>
    </div>
  );
}
