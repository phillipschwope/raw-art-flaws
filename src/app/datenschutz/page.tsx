import type { Metadata } from "next";
import PageHead from "@/components/ui/PageHead";
import { site } from "@/data/site";
import styles from "./datenschutz.module.css";

export const metadata: Metadata = {
  title: "datenschutz",
  description: "datenschutzerklärung — raw_art_flaws®. keine cookies, kein tracking.",
  robots: { index: true, follow: false },
};

/**
 * Privacy notice, set as a numbered register rather than as a wall of legal
 * text: mono section numbers in a narrow left column, the prose in a column
 * held to a readable measure, hairlines between. Same vocabulary as the
 * imprint page — nothing new was invented for it.
 *
 * All content comes from `site.privacy`. The controller's email renders only
 * once a real address exists there; until then the postal address carries the
 * contact route and no placeholder is shown to visitors.
 */
export default function DatenschutzPage() {
  const { privacy } = site;
  const { controller } = privacy;

  return (
    <div className={styles.page}>
      <PageHead title={privacy.label} meta={`stand ${privacy.updated}`} />

      <p className={`rafLead ${styles.intro}`}>{privacy.intro}</p>

      <section className={styles.controller} aria-labelledby="raf-controller">
        <h2 id="raf-controller" className={`rafMeta rafMetaWide ${styles.blockLabel}`}>
          kontakt
        </h2>

        <address className={styles.address}>
          <span className={styles.controllerName}>{controller.name}</span>
          {controller.address.map((line) => (
            <span key={line}>{line}</span>
          ))}
          {controller.email ? (
            <a className={styles.email} href={`mailto:${controller.email}`} data-cursor="open">
              {controller.email}
            </a>
          ) : null}
        </address>
      </section>

      <div className={styles.sections}>
        {privacy.sections.map((section, i) => (
          <section key={section.title} className={styles.section}>
            <div className={styles.marker}>
              <span className={`rafMeta ${styles.number}`}>{String(i + 1).padStart(2, "0")}</span>
              <h2 className={`rafMeta rafMetaWide ${styles.title}`}>{section.title}</h2>
            </div>

            <div className={styles.body}>
              {section.body.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
