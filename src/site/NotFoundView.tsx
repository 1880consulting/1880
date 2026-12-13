import { notFound } from "next/navigation";
import { Suspense } from "react";
import styles from "@/app/placeholder.module.css";
import { headline } from "./ui/text";

/** The public site's Not found page (inside the site layout, which provides the main region). */
export function NotFoundView() {
  return (
    <div className={styles.main}>
      <p className={styles.label}>404</p>
      <h1 className={styles.title}>{headline("Not found")}</h1>
      <hr className={styles.rule} />
      <p className={styles.body}>This page doesn&apos;t exist.</p>
    </div>
  );
}

function Missing(): never {
  notFound();
}

/**
 * Returned by a page for an address with nothing at it. Calling notFound()
 * straight from a page makes Next.js send an empty 404 document that only
 * fills in once JavaScript runs (blank without it, and late on a slow phone).
 * Thrown inside Suspense instead, the server sends this page's HTML with the
 * same 404 status, and in the browser the site's not-found boundary takes
 * over with the same page.
 */
export function NotFoundPage() {
  return (
    <Suspense fallback={<NotFoundView />}>
      <Missing />
    </Suspense>
  );
}
