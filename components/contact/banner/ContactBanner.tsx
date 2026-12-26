// src/components/contact/banner/ContactBanner.tsx
import { PhoneIcon, WhatsappIcon } from "@/config/serviceIcons";
import { BRAND } from "@/config/brand";
import styles from "./ContactBanner.module.css";

export default function ContactBanner() {
  const telHref = `tel:${BRAND.phone.replace(/[^\d+]/g, "")}`;

  return (
    <section className={styles.hero}>
      <div className={styles.bgImage} aria-hidden="true" />
      <div className={styles.bgOverlay} aria-hidden="true" />

      <div className={styles.heroInner}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>GET IN TOUCH</span>
          <h1 className={styles.title}>
            Let&apos;s Talk About <span>Your Car</span>
          </h1>
          <p className={styles.subtitle}>
            Questions about a service, a part, or our home service? Reach out
            on WhatsApp, give us a call, or send a message — our team will
            respond quickly.
          </p>

          <div className={styles.heroActions}>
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
      </div>
    </section>
  );
}
