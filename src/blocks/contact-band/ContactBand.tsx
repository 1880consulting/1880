import { ContactForm } from "@/site/contact/ContactForm";
import { sendInquiry } from "@/site/contact/actions";
import section from "@/site/section.module.css";
import { Reveal } from "@/site/ui/Reveal";
import { headline } from "@/site/ui/text";
import type { ContactBandBlock } from "./schema";
import styles from "./ContactBand.module.css";

/** The closing dark plate: a display headline, a line of copy, and the contact form. */
export function ContactBand({ block, email }: { block: ContactBandBlock; email: string }) {
  return (
    <section id={block.anchor} data-tone="ink" className={`${section.section} ${styles.band}`}>
      <div className={`${section.wrap} ${styles.inner}`}>
        <Reveal className={styles.head}>
          <h2 className={section.display}>{headline(block.title)}</h2>
          <hr className={section.rule} />
          {block.body && <p className={`${section.body} ${section.muted}`}>{block.body}</p>}
        </Reveal>
        <Reveal delay={1}>
          <ContactForm action={sendInquiry} email={email} />
        </Reveal>
      </div>
    </section>
  );
}
