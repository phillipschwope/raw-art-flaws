import type { Metadata } from "next";
import ArchiveBrowser from "@/components/archive/ArchiveBrowser";
import PageHead from "@/components/ui/PageHead";
import { archive, archiveYears } from "@/data/archive";
import styles from "./archive.module.css";

export const metadata: Metadata = {
  title: "archive",
  description: "raw_art_flaws® archive — objects, wear, art, machine, image.",
};

/**
 * The archive has its own system: an open-ended register whose spans come
 * from orientation and position, so it stays composed at any item count
 * rather than repeating the homepage arrangement.
 */
export default function ArchivePage() {
  return (
    <div className={styles.page}>
      {/* Falls back to the holding count while entry dates are unknown. */}
      <PageHead
        title="archive"
        meta={archiveYears ? `${archiveYears.from}—${archiveYears.to}` : `${String(archive.length).padStart(3, "0")} entries`}
      />

      <ArchiveBrowser />
    </div>
  );
}
