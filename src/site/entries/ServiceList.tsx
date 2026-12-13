import Link from "next/link";
import type { ListedEntry } from "../pages";
import section from "../section.module.css";
import s from "./entries.module.css";

/** Services set like a table of contents: an oversized numeral, the name and its summary. */
export function ServiceList({ entries }: { entries: Pick<ListedEntry, "id" | "path" | "doc">[] }) {
  return (
    <ul className={s.serviceList}>
      {entries.map((e, i) => (
        <li key={e.id}>
          <Link href={e.path} className={s.serviceRow}>
            <span className={`${section.numeral} ${s.numeral}`} aria-hidden>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className={s.serviceName}>{e.doc.title}</span>
            <span className={s.cardSummary}>{(e.doc.fields as { summary?: string })?.summary}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
