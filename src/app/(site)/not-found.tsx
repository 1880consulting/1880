import { headline } from "@/site/ui/text";
import styles from "../placeholder.module.css";

/** Not found inside the public site: the site layout already provides the page's main region. */
export default function NotFound() {
  return (
    <div className={styles.main}>
      <p className={styles.label}>404</p>
      <h1 className={styles.title}>{headline("Not found")}</h1>
      <hr className={styles.rule} />
      <p className={styles.body}>This page doesn&apos;t exist.</p>
    </div>
  );
}
