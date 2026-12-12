import ArchiveCollection from "@/components/archive/ArchiveCollection";
import Rail from "@/components/ui/Rail";
import { pickArchive, selections } from "@/data/archive";
import styles from "./Curated.module.css";

/** Screen 04 — three plates, held apart. Not a grid of nine. */
export default function Curated() {
  const items = pickArchive(selections.curated);

  return (
    <section className={styles.section} aria-label="selected archive">
      <Rail
        label="selected"
        meta={`${String(items.length).padStart(3, "0")} entries`}
        link={{ label: "archive", href: "/archive" }}
      />
      <ArchiveCollection items={items} layout="curated" />
    </section>
  );
}
