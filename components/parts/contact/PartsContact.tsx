// src/components/parts/contact/PartsContact.tsx
import { BRAND } from "@/config/brand";
import { PhoneIcon, WhatsappIcon } from "@/config/serviceIcons";
import styles from "./PartsContact.module.css";

export default function PartsContact() {
  const telHref = `tel:${BRAND.phone.replace(/[^\d+]/g, "")}`;

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Need a part not listed here?</h2>
        <p className={styles.desc}>
          We can arrange most parts for all car makes. Call us or WhatsApp us
          with your car model and part name — we&apos;ll get back to you with
          price and availability.
        </p>
        <div className={styles.actions}>
          <a
            href={telHref}
            className={styles.primaryBtn}
            aria-label={`Call ${BRAND.phone}`}
          >
            <PhoneIcon size={16} />
            Call {BRAND.phone}
          </a>

          <a
            href={BRAND.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondaryBtn}
          >
            <WhatsappIcon size={16} />
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}