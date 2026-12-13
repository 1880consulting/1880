import section from "@/site/section.module.css";
import { ButtonLink } from "@/site/ui/Button";
import { label } from "@/site/ui/text";
import type { HeroBlock } from "./schema";
import styles from "./Hero.module.css";

/**
 * The Home cover: a dark plate set like a magazine cover. The headline is the
 * page's largest paint, so it shows at once; only the subhead and button
 * follow, with one quiet fade.
 */
export function Hero({ block }: { block: HeroBlock }) {
  const hasFoot = Boolean(block.subtitle || block.button);
  return (
    <section id="top" data-tone="ink" className={`${section.section} ${styles.hero}`}>
      <div className={`${section.wrap} ${styles.inner}`}>
        <div className={styles.head}>
          {block.eyebrow && <p className={section.eyebrow}>{label(block.eyebrow)}</p>}
          <h1 className={styles.title}>{block.title}</h1>
        </div>
        {hasFoot && (
          <div className={styles.foot}>
            {block.subtitle && (
              <p className={`${section.body} ${section.muted} ${styles.sub}`}>{block.subtitle}</p>
            )}
            {block.button && (
              <ButtonLink href={block.button.href} className={styles.cta}>
                {label(block.button.label)}
              </ButtonLink>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
