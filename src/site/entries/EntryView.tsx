import Link from "next/link";
import { RenderBlocks, visibleBlocks } from "@/blocks";
import type { EntryDoc } from "@/cms/content/types";
import type { MediaInfo } from "@/cms/media/types";
import type { ServiceFields, WorkFields } from "../collections";
import type { ListedEntry } from "../pages";
import section from "../section.module.css";
import { ButtonLink } from "../ui/Button";
import { Picture } from "../ui/Picture";
import { Reveal } from "../ui/Reveal";
import { headline, label } from "../ui/text";
import s from "./entries.module.css";
import { WorkCard } from "./WorkCard";

/**
 * A case study's or service's page: a header from its fields, its cover and
 * results, its sections, and links to related entries. Used by the public
 * pages and by Studio's live preview, so both always match.
 */
export function EntryView({
  type,
  doc,
  media,
  services,
  relatedWork,
  email,
}: {
  type: "work" | "service";
  doc: EntryDoc;
  media: Record<string, MediaInfo>;
  /** Published services (to name a case study's services). */
  services: Pick<ListedEntry, "id" | "path" | "doc">[];
  /** Published case studies that use this service (service pages only). */
  relatedWork?: Pick<ListedEntry, "id" | "path" | "doc">[];
  email: string;
}) {
  const f = (doc.fields ?? {}) as Partial<WorkFields & ServiceFields>;
  const cover = f.cover ? media[f.cover] : undefined;
  const tags = type === "work" ? services.filter((sv) => f.services?.includes(sv.id)) : [];
  const blocks = visibleBlocks(doc);

  return (
    <>
      <header className={`${section.section} ${s.header}`}>
        <div className={`${section.wrap} ${s.headerInner}`}>
          <p className={section.eyebrow}>
            {label(type === "work" ? f.client || "Case study" : "Service")}
          </p>
          <h1 className={s.title}>{doc.title || "Untitled"}</h1>
          {f.summary && <p className={s.summary}>{f.summary}</p>}
          {tags.length > 0 && (
            <ul className={s.tags} aria-label="Services">
              {tags.map((t) => (
                <li key={t.id}>
                  <Link className={s.tag} href={t.path}>
                    {label(t.doc.title)}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {!cover && <hr className={`${section.rule} ${s.headerRule}`} />}
        </div>
      </header>

      {cover && (
        <div className={s.coverFrame}>
          <Picture media={cover} className={s.cover} sizes="100vw" priority />
        </div>
      )}

      {type === "work" && f.results && f.results.length > 0 && (
        <section className={`${section.section} ${s.band}`} aria-labelledby="results">
          <div className={`${section.wrap} ${s.bandInner}`}>
            <h2 id="results" className={section.display}>
              {headline("Results")}
            </h2>
            <Reveal as="ol" className={s.results}>
              {f.results.map((r, i) => (
                <li key={i} className={s.result}>
                  <span className={`${section.numeral} ${s.numeral}`} aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={s.resultText}>{r}</span>
                </li>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {blocks.length > 0 && <RenderBlocks blocks={blocks} context={{ email, media }} />}

      {relatedWork && relatedWork.length > 0 && (
        <section className={`${section.section} ${s.band}`} aria-labelledby="related-work">
          <div className={`${section.wrap} ${s.bandInner}`}>
            <hr className={section.rule} />
            <h2 id="related-work" className={section.display}>
              {headline("Related work")}
            </h2>
            <ul className={s.grid}>
              {relatedWork.slice(0, 4).map((w, i) => (
                <li key={w.id}>
                  <WorkCard entry={w} media={media} priority={!cover && i === 0} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className={`${section.section} ${s.back}`}>
        <div className={section.wrap}>
          <ButtonLink href={type === "work" ? "/work" : "/services"} variant="ghost">
            {type === "work" ? "All case studies" : "All services"}
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
