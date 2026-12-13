import section from "@/site/section.module.css";
import { LitWords } from "./LitWords";
import type { StatementBlock } from "./schema";
import styles from "./Statement.module.css";

export function Statement({ block }: { block: StatementBlock }) {
  return (
    <section className={`${section.section} ${section.chapter}`}>
      <div className={section.wrap}>
        <h2 className={styles.text}>
          <LitWords text={block.text} />
        </h2>
      </div>
    </section>
  );
}
