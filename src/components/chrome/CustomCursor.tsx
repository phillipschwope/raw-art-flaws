"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./CustomCursor.module.css";

/**
 * A dot, and occasionally a word.
 *
 * Rules it obeys: never on touch, never with a lag trail, never covering what
 * is under it, and never the only signal that something is interactive —
 * every target it labels is a real link or button with its own focus state.
 * If this component fails to mount, the native cursor is untouched.
 */
export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const root = document.documentElement;
    root.classList.add("raf-cursor-active");

    let frame = 0;
    let x = 0;
    let y = 0;

    const paint = () => {
      frame = 0;
      const element = dot.current;
      if (element) element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
      setVisible(true);

      const target = event.target as Element | null;
      const owner = target?.closest?.("[data-cursor]");
      setLabel(owner?.getAttribute("data-cursor") ?? null);
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      root.classList.remove("raf-cursor-active");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return (
    <div
      ref={dot}
      className={styles.cursor}
      data-visible={visible || undefined}
      data-labelled={label ? "true" : undefined}
      data-pressed={pressed || undefined}
      aria-hidden="true"
    >
      <span className={styles.dot} />
      <span className={styles.label}>{label}</span>
    </div>
  );
}
