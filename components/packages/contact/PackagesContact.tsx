// src/components/packages/contact/PackagesContact.tsx
import Link from "next/link";
import { BRAND } from "@/config/brand";
import { PhoneIcon, WhatsappIcon } from "@/config/serviceIcons";
import styles from "./PackagesContact.module.css";

export default function PackagesContact() {
  const telHref = `tel:${BRAND.phone.replace(/[^\d+]/g, "")}`;

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Need a custom package?</h2>
        <p className={styles.desc}>
          Don&apos;t see a package that fits your car&apos;s needs? Tell us
          what you want — we&apos;ll create a custom bundle for you with honest
          pricing and genuine parts.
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
