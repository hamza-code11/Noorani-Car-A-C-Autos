// src/components/services/contact/ServicesContact.tsx
import Link from "next/link";
import { BRAND } from "@/config/brand";
import { PhoneIcon, WhatsappIcon } from "@/config/serviceIcons";
import styles from "./ServicesContact.module.css";

export default function ServicesContact() {
  const telHref = `tel:${BRAND.phone.replace(/[^\d+]/g, "")}`;

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Not sure what your car needs?</h2>
        <p className={styles.desc}>
          Tell us the issue or car model — our team will guide you with the
          right service and honest pricing. Call or WhatsApp us today.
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
          <Link href="/book-service" className={styles.secondaryBtn}>
            Book a Service
          </Link>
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
