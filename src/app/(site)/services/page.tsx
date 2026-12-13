import type { Metadata } from "next";
import { ListingHeader } from "@/site/entries/ListingHeader";
import { ServiceList } from "@/site/entries/ServiceList";
import s from "@/site/entries/entries.module.css";
import { getPublishedList } from "@/site/pages";
import section from "@/site/section.module.css";

export const metadata: Metadata = {
  title: "Services",
  description: "Strategic marketing and communications for growth-stage government contractors.",
  alternates: { canonical: "/services" },
};

/** Every published service, in the order set in Studio, numbered like a table of contents. */
export default async function ServicesPage() {
  const { entries } = await getPublishedList("service");
  return (
    <>
      <ListingHeader
        eyebrow="What we do"
        title="Services"
        summary="Strategic marketing and communications for growth-stage government contractors."
      />
      <section className={`${section.section} ${s.band} ${entries.length === 0 ? s.fill : ""}`}>
        <div className={section.wrap}>
          {entries.length === 0 ? (
            <p className={s.empty}>Service pages are on their way.</p>
          ) : (
            <ServiceList entries={entries} />
          )}
        </div>
      </section>
    </>
  );
}
