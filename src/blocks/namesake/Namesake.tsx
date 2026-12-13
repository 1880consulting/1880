import section from "@/site/section.module.css";
import { Logo } from "@/site/ui/Logo";
import { Reveal } from "@/site/ui/Reveal";
import type { NamesakeBlock } from "./schema";
import styles from "./Namesake.module.css";

/**
 * The story spread: the "1880." logotype, black on white and static, with
 * clear space around it; the story in the right-hand column under it.
 */
export function Namesake({ block }: { block: NamesakeBlock }) {
  return (
    <section className={`${section.section} ${section.chapter}`}>
      <div className={`${section.wrap} ${styles.inner}`}>
        {/* Decorative: the story beneath says the name. Never animated (Design Guide II). */}
        <div className={styles.mark} aria-hidden>
          <Logo label="" />
        </div>
        <div className={styles.story}>
          <Reveal as="h2" className={styles.lead}>
            {block.lead}
          </Reveal>
          {(block.detail || block.close) && (
            <Reveal delay={1} className={styles.close}>
              <hr className={section.rule} />
              {block.detail && <p className={`${section.body} ${section.muted}`}>{block.detail}</p>}
              {block.close && <p className={styles.closeLine}>{block.close}</p>}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
