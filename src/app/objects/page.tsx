import type { Metadata } from "next";
import ObjectRow from "@/components/objects/ObjectRow";
import PageHead from "@/components/ui/PageHead";
import { objects } from "@/data/objects";
import { site } from "@/data/site";
import styles from "./objects.module.css";

export const metadata: Metadata = {
  title: "objects",
  description: "raw_art_flaws® objects — chairs, made to order. munich.",
};

/**
 * The objects sheet. Inventory, not storefront: no tiles, no badges, no cart.
 * When a commerce backend is connected, the status line on each entry becomes
 * a price and the action becomes an add — the page does not change shape.
 */
export default function ObjectsPage() {
  return (
    <div className={styles.page}>
      <PageHead title="objects" meta={`${String(objects.length).padStart(3, "0")} / ${site.city}`} />

      <p className={`rafMeta rafMetaWide ${styles.note}`}>
        each piece is made to order in small numbers. production time 6–8 weeks. orders and enquiries via contact.
      </p>

      <div className={styles.list}>
        {objects.map((object, i) => (
          <ObjectRow key={object.slug} object={object} position={i + 1} />
        ))}
      </div>
    </div>
  );
}
