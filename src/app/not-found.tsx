import { headline } from "@/site/ui/text";
import styles from "./placeholder.module.css";

/** Shown for any unknown page, and for a client you don't belong to (same page on purpose). */
export default function NotFound() {
  return (
    <main className={styles.main}>
      <p className={styles.label}>404</p>
      <h1 className={styles.title}>{headline("Not found")}</h1>
      <hr className={styles.rule} />
      <p className={styles.body}>This page doesn&apos;t exist.</p>
    </main>
  );
}
