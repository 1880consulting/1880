import type { Metadata } from "next";
import { EntryPage, entryPageMetadata, staticParams } from "@/site/entries/detail";

// The first visit waits for the whole page, so missing ones get a real 404.
export const ensureStatic = "navigation";
// That wait is the plan for an address not built yet, so tell the dev server's
// instant-navigation check not to flag it.
export const instant = false;

export function generateStaticParams() {
  return staticParams("service");
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  return entryPageMetadata("service", (await params).slug);
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  return <EntryPage type="service" slug={(await params).slug} />;
}
