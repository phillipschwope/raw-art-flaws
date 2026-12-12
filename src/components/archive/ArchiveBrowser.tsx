"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import ArchiveCollection from "./ArchiveCollection";
import { archive, presentCategories, type ArchiveCategory } from "@/data/archive";
import styles from "./ArchiveBrowser.module.css";

type Filter = ArchiveCategory | "all";

/** Only classes that hold entries — a filter here always returns something. */
const FILTERS: Filter[] = ["all", ...presentCategories];

/** Fired after we rewrite the URL ourselves, since replaceState is silent. */
const FILTER_EVENT = "raf:archive-filter";

function normalise(value: string | null): Filter {
  return FILTERS.includes(value as Filter) ? (value as Filter) : "all";
}

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(FILTER_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(FILTER_EVENT, onChange);
  };
}

const getSnapshot = () => window.location.search;

/**
 * On the server there is no query string, so the page always prerenders the
 * complete, unfiltered register. That is what lands in the static HTML.
 */
const getServerSnapshot = () => "";

/**
 * The filters are real: they narrow the register and they are addressable.
 *
 * The URL is the single source of truth — read through useSyncExternalStore
 * rather than useSearchParams. Two reasons: the whole archive ends up in the
 * prerendered HTML instead of behind a Suspense boundary that renders nothing
 * on the server, and switching stays instant because it never goes back to
 * the router. Back/forward is picked up through popstate.
 *
 * Deliberately unstyled beyond weight and a rule — a filter bar is not the
 * subject of this page.
 */
export default function ArchiveBrowser() {
  const search = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const active = normalise(new URLSearchParams(search).get("c"));

  const items = useMemo(
    () => (active === "all" ? archive : archive.filter((item) => item.category === active)),
    [active],
  );

  const select = useCallback((filter: Filter) => {
    window.history.replaceState(null, "", filter === "all" ? "/archive" : `/archive?c=${filter}`);
    window.dispatchEvent(new Event(FILTER_EVENT));
  }, []);

  return (
    <>
      <div className={styles.bar} role="group" aria-label="filter archive by class">
        <ul className={styles.filters}>
          {FILTERS.map((filter) => (
            <li key={filter}>
              <button
                type="button"
                className={`rafMeta rafMetaWide ${styles.filter}`}
                data-active={filter === active || undefined}
                aria-pressed={filter === active}
                onClick={() => select(filter)}
              >
                {filter}
              </button>
            </li>
          ))}
        </ul>

        <span className={`rafMeta rafMetaWide ${styles.count}`} aria-live="polite">
          {String(items.length).padStart(3, "0")} entries
        </span>
      </div>

      {items.length > 0 ? (
        <ArchiveCollection key={active} items={items} layout="register" />
      ) : (
        <p className={`rafMeta rafMetaWide ${styles.empty}`}>no entries in this class</p>
      )}
    </>
  );
}
