import section from "@/site/section.module.css";
import { ButtonLink } from "@/site/ui/Button";
import { Reveal } from "@/site/ui/Reveal";
import { headline, label } from "@/site/ui/text";
import type { ServicesBlock } from "./schema";
import styles from "./Services.module.css";

/** Two-digit marker: 01, 02 … */
const numeral = (i: number) => String(i + 1).padStart(2, "0");

/**
 * The disciplines: a display headline on the gray band, then a numbered list
 * set like a table of contents, hairlines between.
 */
export function Services({ block }: { block: ServicesBlock }) {
  return (
    <section
      id={block.anchor}
      className={`${section.section} ${section.chapter} ${styles.services}`}
    >
      <div className={`${section.wrap} ${styles.inner}`}>
        <Reveal className={styles.head}>
          {block.eyebrow && <p className={section.eyebrow}>{label(block.eyebrow)}</p>}
          <h2 className={`${section.display} ${styles.title}`}>{headline(block.title)}</h2>
        </Reveal>
        <Reveal as="ul" className={styles.list}>
          {block.items.map((item, i) => (
            <li key={item} className={styles.item}>
              <span className={`${section.numeral} ${styles.numeral}`} aria-hidden>
                {numeral(i)}
              </span>
              <span className={styles.name}>{item}</span>
            </li>
          ))}
        </Reveal>
        {block.button && (
          <ButtonLink href={block.button.href} variant="ghost" className={styles.button}>
            {label(block.button.label)}
          </ButtonLink>
        )}
      </div>
    </section>
  );
}
