// src/components/about/contact/AboutContact.tsx
import Link from "next/link";
import { BRAND } from "@/config/brand";
import { PhoneIcon, WhatsappIcon } from "@/config/serviceIcons";
import styles from "./AboutContact.module.css";

export default function AboutContact() {
  const telHref = `tel:${BRAND.phone.replace(/[^\d+]/g, "")}`;

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Ready to experience the difference?</h2>
        <p className={styles.desc}>
          Whether you need home service or want to visit our shop — our team is
          ready to help. Call us, WhatsApp us, or book online in a few taps.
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
          <Link href="/book-service" className={styles.secondaryBtn}>
            Book a Service
          </Link>
        </div>
      </div>
    </section>
  );
}
