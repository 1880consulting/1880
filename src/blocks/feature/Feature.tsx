import section from "@/site/section.module.css";
import { Reveal } from "@/site/ui/Reveal";
import type { FeatureBlock } from "./schema";
import styles from "./Feature.module.css";

/** A display sentence, a hairline, and the supporting copy set in the right-hand column. */
export function Feature({ block }: { block: FeatureBlock }) {
  return (
    <section className={`${section.section} ${section.chapter}`}>
      <div className={`${section.wrap} ${styles.inner}`}>
        <Reveal as="h2" className={styles.heading}>
          {block.heading}
        </Reveal>
        {block.detail && (
          <Reveal delay={1} className={styles.detail}>
            <hr className={section.rule} />
            <p className={section.body}>{block.detail}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
