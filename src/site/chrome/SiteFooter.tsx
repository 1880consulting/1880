import Link from "next/link";
import { isExternal, type MenuLink } from "@/cms/menus/links";
import section from "../section.module.css";
import { Logo } from "../ui/Logo";
import { label } from "../ui/text";
import styles from "./SiteFooter.module.css";

/**
 * The folio (Design Guide, section V): a hairline, a bold "1880." lead-in with
 * a small caption, the links set in Studio, and the logotype signing the page
 * bottom right, black on white, with clear space around it.
 */
export function SiteFooter({ links, email }: { links: MenuLink[]; email: string | null }) {
  return (
    <footer className={`${section.section} ${styles.footer}`}>
      <div className={section.wrap}>
        <div className={styles.folio}>
          <div className={styles.text}>
            <p className={styles.lead}>
              <strong>1880.</strong>{" "}
              <span className={styles.caption}>Strategic marketing &amp; communications.</span>
            </p>
            {(links.length > 0 || email) && (
              <div className={styles.meta}>
                {links.length > 0 && (
                  <nav aria-label="Footer">
                    <ul className={styles.links}>
                      {links.map((l, i) => (
                        <li key={i}>
                          {isExternal(l.href) ? (
                            <a href={l.href} target="_blank" rel="noopener">
                              {label(l.label)}
                            </a>
                          ) : (
                            <a href={l.href}>{label(l.label)}</a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}
                {email && <p className={styles.mail}>{email}</p>}
              </div>
            )}
          </div>
          <Link className={styles.logo} href="/" aria-label="1880 Consulting, home">
            <Logo />
          </Link>
        </div>
      </div>
    </footer>
  );
}
