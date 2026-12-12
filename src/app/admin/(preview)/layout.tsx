import { Suspense } from "react";
import { SiteFooter } from "@/site/chrome/SiteFooter";
import { site } from "@/site/content";
import { getMenus } from "@/site/menus";
import { FontKit } from "@/site/FontKit";
import { libreBodoni, libreBodoniExt } from "@/site/fonts";

/** Studio's live preview: the public site's look, inside the editor's frame. */
export default async function PreviewLayout({ children }: { children: React.ReactNode }) {
  const menus = await getMenus();
  return (
    <div data-site className={`${libreBodoni.variable} ${libreBodoniExt.variable}`}>
      <FontKit />
      <Suspense></Suspense>
      <main id="main">{children}</main>
      <SiteFooter links={menus.footer} email={menus.showEmail ? site.email : null} />
    </div>
  );
}
