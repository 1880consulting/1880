import { ContactForm } from "@/site/contact/ContactForm";
import { sendInquiry } from "@/site/contact/actions";
import section from "@/site/section.module.css";
import { Reveal } from "@/site/ui/Reveal";
import type { ContactBandBlock } from "./schema";
import styles from "./ContactBand.module.css";

export function ContactBand({ block, email }: { block: ContactBandBlock; email: string }) {
  return (
    <section id={block.anchor} data-tone="ink" className={`${section.section} ${styles.band}`}>
      <div className={`${section.wrap} ${styles.inner}`}>
        <Reveal as="h2" className={`${section.serif} ${styles.title}`}>
          {block.title}
        </Reveal>
        {block.body && (
          <Reveal as="p" delay={1} className={styles.body}>
            {block.body}
          </Reveal>
        )}
        <Reveal delay={2}>
          <ContactForm action={sendInquiry} email={email} />
        </Reveal>
      </div>
    </section>
  );
}
