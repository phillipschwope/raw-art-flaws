import Link from "next/link";
import Media from "@/components/media/Media";
import {
  firstOfCategory,
  getArchiveItem,
  presentCategories,
  selections,
  type ArchiveCategory,
} from "@/data/archive";
import styles from "./Categories.module.css";

/**
 * Screen 11.
 *
 * Large words, one plate. On a precise pointer the plate changes with the
 * word under the cursor; on touch the same markup simply sets each plate
 * under its own word. The swap is pure CSS — no state, no client bundle, and
 * it works from the keyboard through :focus-within.
 *
 * The list is built from the classes that actually hold entries, so a word
 * can never link to an empty archive. Add wear_ or machine_ photographs and
 * those words appear here on their own.
 */

/** The plural shown for a class, where it differs from the class name. */
const WORD: Partial<Record<ArchiveCategory, string>> = {
  object: "objects",
};

/** `object` leads to the product register, everything else to the archive. */
function hrefFor(category: ArchiveCategory): string {
  return category === "object" ? "/objects" : `/archive?c=${category}`;
}

export default function Categories() {
  const entries = presentCategories.map((category) => {
    const curated = selections.categories[category];
    const item = (curated ? getArchiveItem(curated) : undefined) ?? firstOfCategory(category);
    return { category, word: WORD[category] ?? category, href: hrefFor(category), item };
  });

  return (
    <section className={styles.section} aria-label="categories">
      <ul className={styles.list}>
        {entries.map(({ category, word, href, item }) => (
          <li key={category} className={styles.item}>
            <Link href={href} className={styles.word} data-cursor="open">
              <span className={styles.wordInner}>{word}</span>
            </Link>

            <div className={styles.plate} aria-hidden="true">
              {item ? (
                <Media
                  seed={item.id}
                  src={item.src}
                  width={item.width}
                  height={item.height}
                  alt=""
                  orientation={item.orientation}
                  sizes="(max-width: 900px) 60vw, 24vw"
                  reveal={false}
                />
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
