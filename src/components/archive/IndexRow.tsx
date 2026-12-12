import type { ArchiveItem } from "@/data/archive";
import styles from "./ArchiveIndex.module.css";

/** One line of the register. Number, class, year — nothing else fits. */
export default function IndexRow({
  item,
  onHover,
  onSelect,
}: {
  item: ArchiveItem;
  onHover: (id: string | null) => void;
  onSelect: () => void;
}) {
  return (
    <li className={styles.row}>
      <button
        type="button"
        className={styles.rowButton}
        onMouseEnter={() => onHover(item.id)}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover(item.id)}
        onBlur={() => onHover(null)}
        onClick={onSelect}
        data-cursor="view"
      >
        <span className={`rafMeta ${styles.cellIndex}`}>{item.index}</span>
        <span className={styles.cellName}>{item.title ?? item.category}</span>
        <span className={`rafMeta ${styles.cellNote}`}>{item.note ?? item.category}</span>
        {/* The year column falls back to the class while dates are unknown. */}
        <span className={`rafMeta ${styles.cellYear}`}>{item.year ?? item.category}</span>
      </button>
    </li>
  );
}
