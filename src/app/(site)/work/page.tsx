import type { Metadata } from "next";
import { ListingHeader } from "@/site/entries/ListingHeader";
import { WorkFilter } from "@/site/entries/WorkFilter";
import s from "@/site/entries/entries.module.css";
import { getPublishedList } from "@/site/pages";
import section from "@/site/section.module.css";

export const metadata: Metadata = {
  title: "Case studies",
  description: "How 1880 helps growth-stage government contractors tell their stories and grow.",
  alternates: { canonical: "/work" },
};

/** Every published case study, newest first, filterable by service. */
export default async function WorkPage() {
  const [work, services] = await Promise.all([
    getPublishedList("work"),
    getPublishedList("service"),
  ]);
  return (
    <>
      <ListingHeader
        eyebrow="Our work"
        title="Case studies"
        summary="How 1880 helps growth-stage government contractors tell their stories and grow."
      />
      <section
        className={`${section.section} ${s.band} ${work.entries.length === 0 ? s.fill : ""}`}
      >
        <div className={`${section.wrap} ${s.bandInner}`}>
          {work.entries.length === 0 ? (
            <p className={s.empty}>Case studies are on their way.</p>
          ) : (
            <WorkFilter
              work={work.entries}
              services={services.entries.map((sv) => ({ id: sv.id, title: sv.doc.title }))}
              media={work.media}
            />
          )}
        </div>
      </section>
    </>
  );
}
