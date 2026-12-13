"use client";

import "./globals.css";
import styles from "./placeholder.module.css";

/**
 * Last resort, when even the root layout fails: a plain page in the house
 * style instead of a blank screen. It replaces the whole document, so it
 * brings its own <html> and <body>.
 */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body>
        <title>Something went wrong · 1880</title>
        <main className={styles.main}>
          <p className={styles.label}>Error</p>
          <h1 className={styles.title}>Something went wrong.</h1>
          <hr className={styles.rule} />
          <p className={styles.body}>This page didn&apos;t load. Please try again in a moment.</p>
          <p className={styles.actions}>
            <button type="button" onClick={() => retry()}>
              Try again
            </button>
          </p>
        </main>
      </body>
    </html>
  );
}
