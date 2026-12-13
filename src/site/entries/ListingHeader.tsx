import section from "../section.module.css";
import { headline, label } from "../ui/text";
import s from "./entries.module.css";

/**
 * The top of a listing page (/work, /services): an eyebrow, the page title as
 * a display headline ("CASE STUDIES."), a short summary and an ink hairline.
 */
export function ListingHeader({
  eyebrow,
  title,
  summary,
}: {
  eyebrow: string;
  title: string;
  summary: string;
}) {
  return (
    <header className={`${section.section} ${s.header}`}>
      <div className={`${section.wrap} ${s.headerInner}`}>
        <p className={section.eyebrow}>{label(eyebrow)}</p>
        <h1 className={`${section.display} ${s.pageTitle}`}>{headline(title)}</h1>
        <p className={s.summary}>{summary}</p>
        <hr className={`${section.rule} ${s.headerRule}`} />
      </div>
    </header>
  );
}
