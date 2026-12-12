"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMenu } from "@/components/system/MenuProvider";
import { primaryNav, secondaryNav, site } from "@/data/site";
import styles from "./MenuOverlay.module.css";

const FOCUSABLE = 'a[href], button:not([disabled])';

/**
 * The trigger lives in the header, outside this panel, but while the menu is
 * open it *is* the close control — so the tab ring has to include it.
 */
function focusRing(panel: HTMLElement | null): HTMLElement[] {
  const trigger = document.querySelector<HTMLElement>('[aria-controls="raf-menu"]');
  const inside = panel ? Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)) : [];
  return trigger ? [trigger, ...inside] : inside;
}

export default function MenuOverlay() {
  const { open, close } = useMenu();
  const pathname = usePathname();
  const panel = useRef<HTMLDivElement>(null);
  const restoreTo = useRef<HTMLElement | null>(null);

  // Focus moves into the overlay on open and back to the trigger on close.
  useEffect(() => {
    if (open) {
      restoreTo.current = document.activeElement as HTMLElement | null;
      const first = panel.current?.querySelector<HTMLElement>(FOCUSABLE);
      // Wait a frame so the panel is painted before focus lands on it.
      const id = requestAnimationFrame(() => first?.focus());
      return () => cancelAnimationFrame(id);
    }
    restoreTo.current?.focus?.();
  }, [open]);

  // Keep tabbing inside the overlay while it is up.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const nodes = focusRing(panel.current);
      if (nodes.length === 0) return;
      const first = nodes[0]!;
      const last = nodes[nodes.length - 1]!;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div
      id="raf-menu"
      ref={panel}
      className={styles.overlay}
      data-open={open || undefined}
      aria-hidden={!open}
      inert={!open}
    >
      <nav className={styles.nav} aria-label="primary">
        <ul className={styles.primary}>
          {primaryNav.map((item, i) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href} className={styles.primaryItem} style={{ "--i": i } as React.CSSProperties}>
                <Link
                  href={item.href}
                  className={styles.primaryLink}
                  onClick={close}
                  aria-current={active ? "page" : undefined}
                  data-cursor="open"
                >
                  <span className={`rafMeta rafMetaWide ${styles.number}`}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={styles.label}>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <ul className={styles.secondary}>
          {secondaryNav.map((item, i) => (
            <li key={item.href} style={{ "--i": primaryNav.length + i } as React.CSSProperties}>
              <a
                href={item.href}
                className={styles.secondaryLink}
                target="_blank"
                rel="noreferrer noopener"
                onClick={close}
              >
                {item.label}
                <span className={styles.arrow} aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className={`rafMeta rafMetaWide ${styles.foot}`} style={{ "--i": 5 } as React.CSSProperties}>
        <span>{site.city}</span>
        <span>{site.founded}—{site.year}</span>
      </div>
    </div>
  );
}
