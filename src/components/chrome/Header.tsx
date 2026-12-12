"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Wordmark from "./Wordmark";
import { useMenu } from "@/components/system/MenuProvider";
import styles from "./Header.module.css";

/**
 * Permanent, transparent, two elements wide.
 *
 * The only intelligence here is contrast: sections that paint themselves dark
 * carry `data-tone="dark"`, and the header inverts while one of them sits
 * under its baseline. That keeps the wordmark legible over a black
 * interruption without a solid bar ever appearing.
 */
export default function Header() {
  const { open, toggle } = useMenu();
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    let frame = 0;
    let sections: HTMLElement[] = [];

    const collect = () => {
      // Only in-flow sections, never the fixed overlays. The menu and the
      // media viewer are dark too, but they sit above the header rather than
      // under it, and would otherwise pin it to inverted permanently.
      sections = Array.from(document.querySelectorAll<HTMLElement>("[data-tone-watch]"));
      measure();
    };

    const measure = () => {
      frame = 0;
      const header = ref.current;
      if (!header) return;
      // Probe just below the wordmark's baseline rather than at the very top,
      // so the flip happens as the type crosses the edge, not before it.
      const probe = header.getBoundingClientRect().bottom - 14;
      const hit = sections.some((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= probe && rect.bottom >= probe;
      });
      setOnDark(hit);
    };

    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(measure);
    };

    collect();
    // Late-mounting content (fonts, images settling) can shift section bounds.
    const settle = window.setTimeout(collect, 400);

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", collect);

    return () => {
      window.clearTimeout(settle);
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", collect);
    };
  }, [pathname]);

  return (
    <header ref={ref} className={styles.header} data-invert={onDark && !open ? "true" : undefined}>
      <Wordmark size="header" />

      {/* The mark swaps by sliding a two-slot track behind a one-slot mask.
          The mask (.window) is static and the track (.track) is what moves —
          separating those two jobs is what keeps the second slot completely
          out of sight when the menu is closed.

          Closed it reads "menu"; open it becomes three rules, which is the
          close control. Neither state carries a data-cursor: the word "menu"
          under a cursor also reading "menu" was saying it twice, so the
          pointer keeps its plain dot here. The name is carried by aria-label,
          because the visible mark changes with state and is not a word. */}
      <button
        type="button"
        className={styles.trigger}
        onClick={toggle}
        data-open={open || undefined}
        aria-expanded={open}
        aria-controls="raf-menu"
        aria-label={open ? "close menu" : "open menu"}
      >
        <span className={styles.window}>
          <span className={styles.track} data-open={open || undefined} aria-hidden="true">
            <span className={styles.label}>menu</span>
            <span className={styles.label}>
              <span className={styles.rules}>
                <i />
                <i />
                <i />
              </span>
            </span>
          </span>
        </span>
      </button>
    </header>
  );
}
