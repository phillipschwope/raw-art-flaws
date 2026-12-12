import Link from "next/link";
import { WORDMARK } from "@/data/site";
import styles from "./Wordmark.module.css";

type Size = "header" | "footer" | "statement";

/** "raw_art_flaws" and "®", split so the mark can be set as a superior. */
const NAME = WORDMARK.replace("®", "");
const REGISTERED = "®";

/**
 * The wordmark is the logo. It is never abbreviated, never capitalised,
 * never animated and never given a mark of its own. This component is the
 * only place the string is rendered, so that rule holds by construction —
 * including the way the ® is set, which is therefore identical everywhere.
 */
export default function Wordmark({
  size = "header",
  asLink = true,
  className,
}: {
  size?: Size;
  asLink?: boolean;
  className?: string;
}) {
  const classes = [styles.wordmark, styles[size], className].filter(Boolean).join(" ");

  /* The ® stays in the text — screen readers should still announce it — but
     is set as a superior: smaller, raised, nudged right. It is an
     inline-block carrying a transform, so raising it cannot move the name
     next to it or change the line box. */
  const content = (
    <>
      {NAME}
      <span className={styles.registered}>{REGISTERED}</span>
    </>
  );

  if (!asLink) {
    return <span className={classes}>{content}</span>;
  }

  return (
    <Link href="/" className={classes} aria-label={`${WORDMARK} — home`}>
      {content}
    </Link>
  );
}
