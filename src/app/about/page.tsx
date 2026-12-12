import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Wordmark from "@/components/chrome/Wordmark";
import { site } from "@/data/site";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "about",
  description: site.about.line,
};

/**
 * Large type, almost no text, no founder's story and no portraits.
 * The one sentence is the same string the homepage uses.
 */
export default function AboutPage() {
  return (
    <div className={styles.page}>
      {/* Each word gets its own mask so the line can rise in stages, but the
          spaces between them stay real text nodes — the sentence must remain
          selectable, copyable and readable to a screen reader. */}
      <h1 className={styles.line}>
        {site.about.line.split(/\s+/).map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            {i > 0 ? " " : null}
            <span className={styles.mask}>
              <span
                className={styles.word}
                data-reveal="line"
                style={{ "--reveal-delay": `${Math.min(i, 12) * 55}ms` } as React.CSSProperties}
              >
                {word}
              </span>
            </span>
          </Fragment>
        ))}
      </h1>

      <div className={styles.foot}>
        <div className={styles.notes}>
          {site.about.extended.map((paragraph) => (
            <p key={paragraph} className={styles.note} data-reveal="up">
              {paragraph}
            </p>
          ))}
        </div>

        <div className={styles.register}>
          <Wordmark size="statement" asLink={false} />
          <p className={`rafMeta rafMetaWide ${styles.place}`}>{site.about.location}</p>
          <p className={`rafMeta rafMetaWide ${styles.since}`}>
            {site.founded}—{site.year}
          </p>
          <Link href="/contact" className={`rafMeta rafMetaWide ${styles.link}`} data-cursor="open">
            contact
            <span aria-hidden="true" className={styles.arrow}>
              →
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
