import ObjectPreview from "@/components/objects/ObjectPreview";
import Rail from "@/components/ui/Rail";
import { objects } from "@/data/objects";
import styles from "./Objects.module.css";

/**
 * Screen 06.
 *
 * The heading is the single word. Object 001 leads at full size with its
 * data; the two development pieces behind it sit smaller and offset, so the
 * section already reads as a programme rather than one lonely placeholder.
 */
export default function Objects() {
  const [lead, ...rest] = objects;
  if (!lead) return null;

  return (
    <section className={styles.section} aria-labelledby="raf-objects">
      <Rail
        label="made to order"
        meta={`${String(objects.length).padStart(3, "0")} pieces`}
        link={{ label: "objects", href: "/objects" }}
      />

      <h2 id="raf-objects" className={styles.heading} data-reveal="up">
        objects
      </h2>

      <div className={styles.layout}>
        <div className={styles.lead}>
          <ObjectPreview object={lead} sizes="(max-width: 900px) 92vw, 56vw" />
        </div>

        <div className={styles.minors}>
          {rest.map((object, i) => (
            <div key={object.slug} className={styles.minor}>
              <ObjectPreview object={object} variant="minor" sizes="(max-width: 900px) 44vw, 22vw" revealDelay={120 + i * 90} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
