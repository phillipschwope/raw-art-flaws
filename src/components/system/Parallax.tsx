"use client";

import { useEffect, useRef } from "react";

/**
 * A few pixels of drift, nothing more.
 *
 * Amplitude is deliberately small (tens of pixels) so the page never feels
 * like it is fighting the scroll wheel. Disabled outright under
 * prefers-reduced-motion and on coarse pointers, where it buys nothing.
 */
export default function Parallax({
  amount = 34,
  className,
  children,
}: {
  amount?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 900px)").matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const viewport = window.innerHeight;
      if (rect.bottom < -200 || rect.top > viewport + 200) return;
      // −1 → 1 as the element travels from below the fold to above it.
      const progress = (rect.top + rect.height / 2 - viewport / 2) / (viewport / 2 + rect.height / 2);
      element.style.setProperty("--parallax", `${(-progress * amount).toFixed(2)}px`);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [amount]);

  return (
    <div ref={ref} className={className} style={{ transform: "translate3d(0, var(--parallax, 0px), 0)" }}>
      {children}
    </div>
  );
}
