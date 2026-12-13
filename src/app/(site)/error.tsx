"use client";

import { Button } from "@/site/ui/Button";
import { headline } from "@/site/ui/text";
import styles from "../placeholder.module.css";

/**
 * A public page failed to render (say, the database was unreachable while it
 * was being built). The site's footer stays; this replaces the page itself.
 */
export default function SiteError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div className={styles.main}>
      <p className={styles.label}>Error</p>
      <h1 className={styles.title}>{headline("Something went wrong")}</h1>
      <hr className={styles.rule} />
      <p className={styles.body}>This page didn&apos;t load. Please try again in a moment.</p>
      <p className={styles.actions}>
        <Button onClick={() => retry()}>Try again</Button>
      </p>
    </div>
  );
}
