import { Fragment } from "react";
import Wordmark from "@/components/chrome/Wordmark";
import { advanceUnits } from "@/lib/typeset";
import styles from "./Statement.module.css";

/**
 * Screen 03.
 *
 * The line is split on spaces and set one word per line, each word sized to a
 * fraction of the measure rather than to a fixed scale — so "art" and
 * "imperfection." arrive at the same optical weight and the block reads as
 * set type instead of a large paragraph.
 *
 * The rhythm below is a cycle, so any statement dropped into data/site.ts
 * typesets itself: full measure, a short right-aligned line, then a line that
 * overshoots and leaves the page on the right.
 */

const FILL = [1, 0.72, 1.1, 0.86];
const ALIGN = ["left", "right", "left", "right"] as const;

export default function Statement({ text, className }: { text: string; className?: string }) {
  const words = text.trim().split(/\s+/);

  return (
    <section className={[styles.statement, className].filter(Boolean).join(" ")}>
      <p className={styles.lines}>
        {words.map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            {/* A real space between the lines: the masks are blocks, so it
                costs nothing visually and keeps the sentence intact for
                selection and assistive technology. */}
            {i > 0 ? " " : null}
            <span
              className={styles.mask}
              data-align={ALIGN[i % ALIGN.length]}
              style={
                {
                  "--fill": FILL[i % FILL.length],
                  "--units": advanceUnits(word).toFixed(3),
                } as React.CSSProperties
              }
            >
              <span
                className={styles.word}
                data-reveal="line"
                style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
              >
                {word}
              </span>
            </span>
          </Fragment>
        ))}
      </p>

      <Wordmark size="statement" asLink={false} className={styles.sign} />
    </section>
  );
}
