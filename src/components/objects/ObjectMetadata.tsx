import styles from "./ObjectMetadata.module.css";

export interface MetaRow {
  label: string;
  value: string;
}

/**
 * Specification block. Label left, value right, hairline between.
 * Reads as an inventory card, never as a product feature list.
 */
export default function ObjectMetadata({
  rows,
  variant = "stack",
  className,
}: {
  rows: MetaRow[];
  /** `stack` = one column of rows. `columns` = a wide two-across spread. */
  variant?: "stack" | "columns";
  className?: string;
}) {
  return (
    <dl className={[styles.meta, styles[variant], className].filter(Boolean).join(" ")}>
      {rows.map((row) => (
        <div key={row.label} className={styles.row}>
          <dt className={`rafMeta rafMetaWide ${styles.label}`}>{row.label}</dt>
          <dd className={`rafMeta ${styles.value}`}>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
