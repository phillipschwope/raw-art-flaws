"use client";

import { usePathname } from "next/navigation";
import styles from "./PageTransition.module.css";

/**
 * Route changes settle rather than cut.
 *
 * Keying on the pathname replays a short rise-and-clear on the new document.
 * Children are passed through untouched, so pages stay server components.
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className={styles.page}>
      {children}
    </div>
  );
}
