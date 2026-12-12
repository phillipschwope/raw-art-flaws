"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * One observer for every reveal on the site.
 *
 * Server components opt in by writing `data-reveal="up" | "fade" | "image"`.
 * No client boundary is created at the section level, and no per-element
 * observer is allocated. New nodes (filter changes, route transitions) are
 * picked up by a MutationObserver.
 *
 * Because every piece of content on this site starts hidden, the observer is
 * load-bearing: if it never runs, the page is blank. IntersectionObserver
 * always delivers a first callback shortly after `observe`, so a missing
 * callback means the mechanism is not working — a frozen or non-rendering
 * document, for instance — and everything is shown unconditionally.
 */

const SELECTOR = "[data-reveal]:not([data-revealed])";
const HEARTBEAT_MS = 1200;

declare global {
  interface Window {
    /** Installed by the inline script in the root layout. */
    __rafRevealOk?: () => void;
  }
}

export default function RevealRoot() {
  const pathname = usePathname();

  useEffect(() => {
    const reveal = (element: Element) => {
      (element as HTMLElement).dataset.revealed = "true";
    };
    const revealAll = () => document.querySelectorAll(SELECTOR).forEach(reveal);

    if (typeof IntersectionObserver === "undefined") {
      revealAll();
      return;
    }

    let alive = false;

    const observer = new IntersectionObserver(
      (entries) => {
        alive = true;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal(entry.target);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" },
    );

    const scan = () => {
      document.querySelectorAll(SELECTOR).forEach((element) => observer.observe(element));
    };

    scan();

    // The observer is in place, so the layout's failsafe can stand down and
    // leave the start-states armed. Reaching this line is itself the proof
    // that the bundle loaded and hydration succeeded.
    window.__rafRevealOk?.();

    // If nothing has been reported back by now, the observer is not running.
    const heartbeat = window.setTimeout(() => {
      if (alive) return;
      observer.disconnect();
      revealAll();
    }, HEARTBEAT_MS);

    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        if (record.addedNodes.length) {
          scan();
          return;
        }
      }
    });

    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.clearTimeout(heartbeat);
      mutations.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
