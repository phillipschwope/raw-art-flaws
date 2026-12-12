import Link from "next/link";
import Rail from "@/components/ui/Rail";
import { site } from "@/data/site";
import styles from "./About.module.css";

/** Screen 12. One sentence, one place. Nothing about a founder. */
export default function About() {
  return (
    <section className={styles.section} aria-label="about">
      <Rail label="about" link={{ label: "more", href: "/about" }} />

      <p className={`rafLead ${styles.line}`} data-reveal="up">
        {site.about.line}
      </p>

      <p className={`rafMeta rafMetaWide ${styles.place}`}>
        <Link href="/contact" data-cursor="open">
          {site.about.location}
        </Link>
      </p>
    </section>
  );
}
